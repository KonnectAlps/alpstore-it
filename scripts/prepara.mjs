// Prima di ogni build e anteprima: controlla i contenuti e ottimizza le immagini.
// Le immagini originali in immagini/ non vengono mai modificate.
import fs from 'node:fs';
import path from 'node:path';
import { leggiContenuti, descriviErrori, testoAlternativoDaNome } from '../lib/contenuti/leggi.mjs';

const radice = process.cwd();
const QUALITA = 78;

async function ottimizza({ cartella, larghezze, nomi }, manifesto) {
  const usate = new Set(nomi.filter(Boolean));
  const origini = path.join(radice, 'immagini', cartella);
  const uscita = path.join(radice, 'public', 'media', cartella);
  const attese = new Set();
  if (usate.size) {
    const { default: sharp } = await import('sharp');
    fs.mkdirSync(uscita, { recursive: true });
    for (const immagine of usate) {
      const origine = path.join(origini, immagine);
      const baseNome = immagine.replace(/\.[^.]+$/, '');
      try {
        const meta = await sharp(origine).metadata();
        // Le foto da telefono possono essere ruotate solo nei metadati (orientamento 5-8).
        const ruotata = (meta.orientation ?? 1) >= 5;
        const larghezza = ruotata ? meta.height : meta.width;
        const altezza = ruotata ? meta.width : meta.height;
        const misure = [...new Set(larghezze.map((w) => Math.min(w, larghezza)))];
        const versioni = [];
        for (const w of misure) {
          // Il nome dell'originale (estensione compresa) evita che a.jpg e a.png si sovrascrivano.
          const nome = `${baseNome}-${path.extname(immagine).slice(1).toLowerCase()}-${w}.webp`;
          const destinazione = path.join(uscita, nome);
          attese.add(nome);
          if (!fs.existsSync(destinazione) || fs.statSync(destinazione).mtimeMs < fs.statSync(origine).mtimeMs) {
            await sharp(origine).rotate().resize({ width: w }).webp({ quality: QUALITA }).toFile(destinazione);
          }
          versioni.push({ w, url: `/media/${cartella}/${encodeURIComponent(nome)}` });
        }
        manifesto[`${cartella}/${immagine}`] = { alt: testoAlternativoDaNome(immagine), larghezza, altezza, versioni };
      } catch (e) {
        console.error('\n' + descriviErrori([{
          file: `immagini/${cartella}/${immagine}`, campo: '—',
          problema: `l'immagine non si riesce a leggere (${e.message})`,
          rimedio: 'esportala di nuovo in jpg, png o webp e ricaricala',
        }]));
        return false;
      }
    }
  }
  if (fs.existsSync(uscita)) for (const n of fs.readdirSync(uscita)) if (!attese.has(n)) fs.rmSync(path.join(uscita, n));
  // Immagini caricate ma non usate: solo un avviso.
  if (fs.existsSync(origini)) {
    const inutili = fs.readdirSync(origini).filter((n) => /\.(jpe?g|png|webp)$/i.test(n) && !usate.has(n));
    if (inutili.length) console.warn(`Avviso: immagini non usate in immagini/${cartella}/: ${inutili.join(', ')}`);
  }
  return true;
}

export async function prepara() {
  const { errori, dati } = leggiContenuti(radice);
  if (errori.length) {
    console.error('\n' + descriviErrori(errori));
    return false;
  }

  const manifesto = {};
  const gruppi = [
    { cartella: 'prodotti', larghezze: [640, 1280], nomi: dati.prodotti.map((p) => p.immagine) },
    { cartella: 'prodotti-provvisorie', larghezze: [640, 1280], nomi: dati.prodotti.map((p) => p.immagineProvvisoria) },
    { cartella: 'articoli', larghezze: [640, 1280, 1600], nomi: dati.articoli.map((a) => a.copertina) },
  ];
  for (const gruppo of gruppi) {
    if (!(await ottimizza(gruppo, manifesto))) return false;
  }

  fs.mkdirSync(path.join(radice, '.generato'), { recursive: true });
  fs.writeFileSync(path.join(radice, '.generato', 'immagini.json'), JSON.stringify(manifesto, null, 2));
  console.log(`Contenuti controllati: ${dati.prodotti.length} prodotti, ${dati.articoli.length} articoli, ${Object.keys(manifesto).length} immagini.`);
  return true;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  if (!(await prepara())) process.exit(1);
}
