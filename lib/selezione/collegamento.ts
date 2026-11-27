// Collegamento (e QR) che riapre la Selezione. Sta tutto dopo il «#», che il browser non invia al server.
// Contiene solo identificativi, lunghezze, pezzi e periodo del canone: niente prezzi e niente dati di contatto.
import { type Selezione, type Voce, aggiungiServizio, interpreta, vuota } from './logica';

export const PREFISSO = '#selezione=';
const SEPARA_VOCI = ';';
const SEPARA_CAMPI = ',';
const valido = /^[A-Za-z0-9._-]+$/;

export function codifica(s: Selezione): string {
  const parti: string[] = [];
  for (const v of s.voci) {
    if (v.tipo === 'prodotto') parti.push(['p', v.id, v.pezzi, v.variante ?? ''].join(SEPARA_CAMPI));
    else if (v.tipo === 'servizio') parti.push(['s', v.id, v.prodotto, v.variante ?? '', v.periodo === 'anno' ? 'a' : 'm'].join(SEPARA_CAMPI));
    else parti.push(['v', v.id, v.pezzi ?? ''].join(SEPARA_CAMPI));
  }
  for (const z of s.zone) parti.push(['z', z.caso, z.zona, z.pezzi].join(SEPARA_CAMPI));
  // La cifra iniziale è la versione del formato.
  return `${PREFISSO}1${SEPARA_VOCI}${parti.join(SEPARA_VOCI)}`;
}

/** Restituisce null se il testo dopo il «#» non è un collegamento leggibile. */
export function decodifica(hash: string, adesso = new Date()): Selezione | null {
  if (!hash.startsWith(PREFISSO)) return null;
  let testo: string;
  try { testo = decodeURIComponent(hash.slice(PREFISSO.length)); } catch { return null; }
  const [versione, ...parti] = testo.split(SEPARA_VOCI);
  if (versione !== '1' || !parti.length || parti.length > 200) return null;
  const voci: Voce[] = [];
  const zone: { caso: string; zona: string; pezzi: number }[] = [];
  const servizi: { id: string; prodotto: string; variante?: string; periodo: 'mese' | 'anno' }[] = [];
  for (const parte of parti) {
    const [tipo, id, a = '', b = '', c = ''] = parte.split(SEPARA_CAMPI);
    if (!id || !valido.test(id)) return null;
    if (tipo === 'p') voci.push({ tipo: 'prodotto', id, pezzi: Number(a), ...(b && valido.test(b) ? { variante: b } : {}) });
    else if (tipo === 's' && valido.test(a)) servizi.push({ id, prodotto: a, ...(b && valido.test(b) ? { variante: b } : {}), periodo: c === 'a' ? 'anno' : 'mese' });
    else if (tipo === 'v') voci.push({ tipo: 'da-valutare', id, ...(a ? { pezzi: Number(a) } : {}) });
    else if (tipo === 'z' && valido.test(a)) zone.push({ caso: id, zona: a, pezzi: Number(b) });
    else return null;
  }
  // Stesso controllo usato per quello che si legge dal browser.
  let s = interpreta(JSON.stringify({ versione: 1, voci, zone, inviata: null, aggiornata: adesso.toISOString() }), adesso.getTime()) ?? vuota();
  for (const x of servizi) {
    const prima = s;
    s = aggiungiServizio(s, x.id, x.prodotto, x.variante);
    if (s !== prima && x.periodo === 'anno') {
      s = { ...s, voci: s.voci.map((v) => (v.tipo === 'servizio' && v.id === x.id && v.prodotto === x.prodotto && v.variante === x.variante ? { ...v, periodo: 'anno' as const } : v)) };
    }
  }
  return s.voci.length ? s : null;
}
