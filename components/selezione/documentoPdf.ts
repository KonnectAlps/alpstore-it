// Il PDF della selezione, creato nel browser: nessun dato lascia il computer e non contiene contatti.
// Nel wireframe il documento non è disegnato: impaginazione e frasi sono una proposta (vedi DECISIONI-DA-RIVEDERE.md).
// jsPDF e i font si caricano solo quando si preme «Scarica documento».
import type { jsPDF } from 'jspdf';
import qrcode from '@/lib/vendor/qrcode.min.js';
import { riepiloga, nomeRiga, prezzoRiga, righeSubtotali, notaEscluse } from '@/lib/selezione/riepilogo';
import { codifica } from '@/lib/selezione/collegamento';
import type { Selezione } from '@/lib/selezione/logica';
import type { CatalogoBrowser } from '@/lib/catalogo-browser';
import { dettaglioRiga } from './RigheSolaLettura';
import { dataCompleta, giornoMese, pezziTesto } from '@/lib/formato';

const FONT = [
  { file: 'roboto-400.ttf', famiglia: 'Roboto', stile: 'normal' },
  { file: 'roboto-600.ttf', famiglia: 'Roboto', stile: 'bold' },
  { file: 'big-shoulders-700.ttf', famiglia: 'BigShoulders', stile: 'bold' },
] as const;

// Misure in millimetri su un foglio A4.
const MARGINE = 16;
const LARGHEZZA = 210 - 2 * MARGINE;
const FONDO = 297 - MARGINE;
const INCHIOSTRO = '#111311';
const FILETTO = '#c8c9c8';
const ARIA_RIGA = 1.4;

async function leggiFont(file: string): Promise<string> {
  const risposta = await fetch(`/pdf/${file}`);
  if (!risposta.ok) throw new Error(`Font non trovato: ${file}`);
  const byte = new Uint8Array(await risposta.arrayBuffer());
  let binario = '';
  for (let i = 0; i < byte.length; i += 0x8000) binario += String.fromCharCode(...byte.subarray(i, i + 0x8000));
  return btoa(binario);
}

/** I font ridotti non hanno le cifre in pedice (CO₂): senza questo resterebbe un vuoto. */
const leggibile = (testo: string) => testo.replace(/[₀-₉]/g, (c) => String(c.charCodeAt(0) - 0x2080));

type Stile = { corpo?: number; grassetto?: boolean; rientro?: number; larghezza?: number };

function pagina(doc: jsPDF) {
  let y = MARGINE;
  const imposta = ({ corpo = 10.5, grassetto = false }: Stile) => {
    doc.setFont('Roboto', grassetto ? 'bold' : 'normal').setFontSize(corpo).setTextColor(INCHIOSTRO);
  };
  const interlinea = (corpo = 10.5) => corpo * 0.3528 * 1.4;
  /** Spezza il testo sulla larghezza data e dice quanto sarà alto. */
  const misura = (testo: string, s: Stile = {}) => {
    imposta(s);
    const righe: string[] = doc.splitTextToSize(leggibile(testo), s.larghezza ?? LARGHEZZA - (s.rientro ?? 0));
    return { righe, alta: righe.length * interlinea(s.corpo) };
  };
  return {
    get y() { return y; },
    misura,
    interlinea,
    spazio(mm: number) { y += mm; },
    /** Se il blocco non entra, comincia una pagina nuova: i blocchi non si spezzano. */
    serve(mm: number) { if (y + mm > FONDO && y > MARGINE) { doc.addPage(); y = MARGINE; } },
    testo(testo: string, s: Stile = {}) {
      for (const riga of misura(testo, s).righe) {
        if (y + interlinea(s.corpo) > FONDO) { doc.addPage(); y = MARGINE; }
        imposta(s);
        doc.text(riga, MARGINE + (s.rientro ?? 0), y, { baseline: 'top' });
        y += interlinea(s.corpo);
      }
    },
    destra(testo: string, alto: number, s: Stile = {}) {
      imposta(s);
      doc.text(leggibile(testo), MARGINE + LARGHEZZA, alto, { baseline: 'top', align: 'right' });
    },
    linea(spessore = 0.15, colore = FILETTO) {
      doc.setDrawColor(colore).setLineWidth(spessore).line(MARGINE, y, MARGINE + LARGHEZZA, y);
    },
  };
}

/** Il codice QR disegnato a quadratini. Niente se il collegamento è troppo lungo per un QR. */
function moduliQr(testo: string) {
  try {
    const qr = qrcode(0, 'M');
    qr.addData(testo);
    qr.make();
    return qr;
  } catch { return null; }
}

export async function creaDocumentoPdf(selezione: Selezione, catalogo: CatalogoBrowser, origine: string, oggi = new Date()): Promise<Blob> {
  const [{ jsPDF }, ...dati] = await Promise.all([import('jspdf'), ...FONT.map((f) => leggiFont(f.file))]);
  const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
  FONT.forEach((f, i) => { doc.addFileToVFS(f.file, dati[i]); doc.addFont(f.file, f.famiglia, f.stile); });
  doc.setProperties({ title: 'AlpStore · Selezione e richiesta', author: catalogo.recapiti.ragioneSociale });
  doc.setLanguage('it');

  const r = riepiloga(selezione, catalogo);
  const p = pagina(doc);

  doc.setFont('BigShoulders', 'bold').setFontSize(24).setTextColor(INCHIOSTRO).text('AlpStore', MARGINE, p.y, { baseline: 'top' });
  p.spazio(12);
  p.testo('Selezione e richiesta', { corpo: 15, grassetto: true });
  p.spazio(2);
  p.testo(`Prezzi aggiornati al ${dataCompleta(oggi)}.${selezione.inviata ? ` Richiesta inviata il ${giornoMese(selezione.inviata)}.` : ''}`);
  p.testo('Versione di prova: nessuna richiesta viene inviata.');

  // Voci
  const COLONNA_PREZZO = 38;
  const intestazione = () => {
    p.destra('Prezzo', p.y, { grassetto: true });
    p.testo('Voce', { grassetto: true });
    p.spazio(1);
    p.linea(0.35, INCHIOSTRO);
  };
  p.spazio(7);
  p.serve(24);
  intestazione();
  for (const x of r.righe) {
    const rientro = x.genere === 'servizio' ? 5 : 0;
    const larghezza = LARGHEZZA - COLONNA_PREZZO - rientro;
    const nome = { grassetto: true, rientro, larghezza };
    const dettaglio = { corpo: 9, rientro, larghezza };
    const prima = doc.getNumberOfPages();
    p.serve(p.misura(nomeRiga(x), nome).alta + p.misura(dettaglioRiga(x), dettaglio).alta + 2 * ARIA_RIGA);
    if (doc.getNumberOfPages() > prima) intestazione();
    p.spazio(ARIA_RIGA);
    p.destra(prezzoRiga(x), p.y);
    p.testo(nomeRiga(x), nome);
    p.testo(dettaglioRiga(x), dettaglio);
    p.spazio(ARIA_RIGA);
    p.linea();
  }

  // Subtotali separati: mai un totale unico
  const subtotali = righeSubtotali(r);
  p.spazio(3);
  p.serve(subtotali.length * 7 + 8);
  for (const x of subtotali) {
    p.spazio(1);
    p.destra(x.valore, p.y, { grassetto: true });
    p.testo(x.nome, { grassetto: true });
    p.spazio(1);
    p.linea();
  }
  p.spazio(2);
  p.testo(`IVA esclusa.${notaEscluse(r) ? ` ${notaEscluse(r)}` : ''}`);

  const sezione = (titolo: string, alta: number) => {
    p.spazio(6);
    p.serve(alta + 9);
    p.testo(titolo, { corpo: 12, grassetto: true });
    p.spazio(1.5);
  };

  if (r.zone.length) {
    const righe = r.zone.map((g) => `${g.nome}: ${g.righe.map((z) => `${z.nome} ${pezziTesto(z.pezzi)}`).join(', ')}`);
    sezione('Zone segnate', righe.reduce((t, x) => t + p.misura(x).alta, 0));
    for (const x of righe) p.testo(x);
  }

  if (r.consegna.length) {
    const blocco = (g: (typeof r.consegna)[number]) => p.misura(g.testo).alta + p.misura(g.prodotti.join(', '), { corpo: 9 }).alta + 2;
    sezione('Prima della consegna', blocco(r.consegna[0]));
    for (const g of r.consegna) {
      p.serve(blocco(g));
      p.testo(g.testo);
      p.testo(g.prodotti.join(', '), { corpo: 9 });
      p.spazio(2);
    }
  }

  // Collegamento e QR
  const link = `${origine}/${codifica(selezione)}`;
  const qr = moduliQr(link);
  // Il quadratino non scende mai sotto 0,45 mm: un collegamento lungo ottiene un codice più grande.
  const LATO = qr ? Math.min(46, Math.max(36, (qr.getModuleCount() + 8) * 0.45)) : 0;
  const accanto = qr ? LATO + 6 : 0;
  const frase = `${qr ? 'Inquadra il codice o apri' : 'Apri'} il collegamento: i prezzi saranno quelli del giorno in cui lo apri.`;
  const colonna = { larghezza: LARGHEZZA - accanto, rientro: accanto };
  // L'indirizzo non ha spazi: si spezza carattere per carattere.
  doc.setFont('Roboto', 'normal').setFontSize(7.5);
  const pezziLink: string[] = [''];
  for (const c of link) {
    if (doc.getTextWidth(pezziLink[pezziLink.length - 1] + c) > colonna.larghezza) pezziLink.push('');
    pezziLink[pezziLink.length - 1] += c;
  }
  const altaTesto = 8 + p.misura(frase, colonna).alta + 2 + pezziLink.length * p.interlinea(7.5);
  p.spazio(5);
  p.serve(Math.max(LATO, altaTesto));
  const inizio = p.y;
  const paginaQr = doc.getNumberOfPages();
  if (qr) {
    const n = qr.getModuleCount();
    const passo = LATO / (n + 8); // 4 moduli di margine bianco, richiesti dai lettori
    doc.setFillColor('#000000');
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      if (qr.isDark(y, x)) doc.rect(MARGINE + (x + 4) * passo, inizio + (y + 4) * passo, passo + 0.02, passo + 0.02, 'F');
    }
  }
  p.testo('Riapri la selezione', { corpo: 12, grassetto: true, rientro: accanto });
  p.spazio(1.5);
  p.testo(frase, colonna);
  p.spazio(2);
  for (const pezzo of pezziLink) {
    const alto = p.y;
    p.testo(pezzo, { corpo: 7.5, rientro: accanto, larghezza: colonna.larghezza + 1 });
    doc.link(MARGINE + accanto, alto, doc.getTextWidth(pezzo), p.interlinea(7.5), { url: link });
  }
  if (qr && doc.getNumberOfPages() === paginaQr) p.spazio(Math.max(0, inizio + LATO - p.y));

  const { recapiti } = catalogo;
  const firma = `${recapiti.ragioneSociale} · ${recapiti.via}, ${recapiti.citta} · ${recapiti.telefono} · ${recapiti.email}`;
  p.spazio(4);
  p.serve(p.misura(firma, { corpo: 9 }).alta);
  p.testo(firma, { corpo: 9 });

  return doc.output('blob');
}
