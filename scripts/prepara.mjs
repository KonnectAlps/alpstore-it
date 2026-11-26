// Prima di ogni build e anteprima: controlla i contenuti e ottimizza le immagini.
// Le immagini originali in immagini/ non vengono mai modificate.
import fs from 'node:fs';
import path from 'node:path';
import { leggiContenuti, descriviErrori, testoAlternativoDaNome } from '../lib/contenuti/leggi.mjs';

const radice = process.cwd();
const LARGHEZZE = [640, 1280];
const QUALITA = 78;

export async function prepara() {
  const { errori, dati } = leggiContenuti(radice);
  if (errori.length) {
    console.error('\n' + descriviErrori(errori));
    return false;
  }

  const manifesto = {};
  const attese = new Set();
  const conImmagine = dati.prodotti.filter((p) => p.immagine);
  if (conImmagine.length) {
    const { default: sharp } = await import('sharp');
    const uscita = path.join(radice, 'public', 'media', 'prodotti');
    fs.mkdirSync(uscita, { recursive: true });
    for (const p of conImmagine) {
      const origine = path.join(radice, 'immagini', 'prodotti', p.immagine);
      const baseNome = p.immagine.replace(/\.[^.]+$/, '');
      try {
        const meta = await sharp(origine).metadata();
        // Le foto da telefono possono essere ruotate solo nei metadati (orientamento 5-8).
        const ruotata = (meta.orientation ?? 1) >= 5;
        const larghezza = ruotata ? meta.height : meta.width;
        const altezza = ruotata ? meta.width : meta.height;
        const misure = [...new Set(LARGHEZZE.map((w) => Math.min(w, larghezza)))];
        const versioni = [];
        for (const w of misure) {
          // Il nome dell'originale (estensione compresa) evita che a.jpg e a.png si sovrascrivano.
          const nome = `${baseNome}-${path.extname(p.immagine).slice(1).toLowerCase()}-${w}.webp`;
          const destinazione = path.join(uscita, nome);
          attese.add(nome);
          if (!fs.existsSync(destinazione) || fs.statSync(destinazione).mtimeMs < fs.statSync(origine).mtimeMs) {
            await sharp(origine).rotate().resize({ width: w }).webp({ quality: QUALITA }).toFile(destinazione);
          }
          versioni.push({ w, url: `/media/prodotti/${encodeURIComponent(nome)}` });
        }
        manifesto[`prodotti/${p.immagine}`] = {
          alt: testoAlternativoDaNome(p.immagine),
          larghezza, altezza, versioni,
        };
      } catch (e) {
        console.error('\n' + descriviErrori([{
          file: `immagini/prodotti/${p.immagine}`, campo: '—',
          problema: `l'immagine non si riesce a leggere (${e.message})`,
          rimedio: 'esportala di nuovo in jpg, png o webp e ricaricala',
        }]));
        return false;
      }
    }
    for (const n of fs.readdirSync(uscita)) if (!attese.has(n)) fs.rmSync(path.join(uscita, n));
  }

  // Immagini caricate ma non usate: solo un avviso.
  const cartella = path.join(radice, 'immagini', 'prodotti');
  if (fs.existsSync(cartella)) {
    const usate = new Set(conImmagine.map((p) => p.immagine));
    const inutili = fs.readdirSync(cartella).filter((n) => /\.(jpe?g|png|webp)$/i.test(n) && !usate.has(n));
    if (inutili.length) console.warn(`Avviso: immagini non usate da nessun prodotto: ${inutili.join(', ')}`);
  }

  fs.mkdirSync(path.join(radice, '.generato'), { recursive: true });
  fs.writeFileSync(path.join(radice, '.generato', 'immagini.json'), JSON.stringify(manifesto, null, 2));
  console.log(`Contenuti controllati: ${dati.prodotti.length} prodotti, ${Object.keys(manifesto).length} immagini.`);
  return true;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  if (!(await prepara())) process.exit(1);
}
