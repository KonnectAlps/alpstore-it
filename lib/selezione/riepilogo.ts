// Collega le voci salvate ai dati attuali del catalogo (prezzi sempre aggiornati).
import { type Selezione, type VoceDaValutare, type VoceProdotto, type VoceServizio, chiaveProdotto, chiaveVoce } from './logica';
import type { CatalogoBrowser, ProdottoBrowser, ServizioBrowser, VoceSpecialeBrowser } from '../catalogo-browser';
import { euro } from '../formato';

export type Riga =
  | { genere: 'prodotto'; chiave: string; voce: VoceProdotto; prodotto: ProdottoBrowser; variante: string | null; importo: number | null }
  | { genere: 'servizio'; chiave: string; voce: VoceServizio; servizio: ServizioBrowser; madre: ProdottoBrowser; pezzi: number; importo: number | null }
  | { genere: 'speciale'; chiave: string; voce: VoceDaValutare; speciale: VoceSpecialeBrowser; importo: null };

export interface Riepilogo {
  righe: Riga[];
  quanteVoci: number;
  unaTantum: number | null;
  alMese: number | null;
  allAnno: number | null;
  /** Prodotti e servizi senza prezzo. */
  suRichiesta: number;
  /** Voci senza un prodotto a catalogo. */
  daValutare: number;
  primaDellaConsegna: number;
  /** Zone della pianta segnate nel configuratore, raggruppate per caso. */
  zone: { caso: string; nome: string; righe: { nome: string; pezzi: number }[] }[];
  /** Per ogni avviso, i nomi dei prodotti che lo richiedono. */
  consegna: { id: string; testo: string; prodotti: string[] }[];
}

export function riepiloga(s: Selezione, catalogo: CatalogoBrowser): Riepilogo {
  const righe: Riga[] = [];
  for (const voce of s.voci) {
    if (voce.tipo === 'prodotto') {
      const prodotto = catalogo.prodotti[voce.id];
      if (!prodotto) continue; // prodotto tolto dal catalogo
      const v = voce.variante ? prodotto.varianti.find((x) => x.id === voce.variante) : undefined;
      if (voce.variante ? !v : prodotto.varianti.length) continue;
      const unitario = v ? v.prezzo : prodotto.prezzo;
      righe.push({ genere: 'prodotto', chiave: chiaveVoce(voce), voce, prodotto, variante: v?.etichetta ?? null,
        importo: unitario === null ? null : unitario * voce.pezzi });
    } else if (voce.tipo === 'servizio') {
      const servizio = catalogo.servizi[voce.id];
      const madre = righe.find((r) => r.genere === 'prodotto' && r.chiave === chiaveProdotto(voce.prodotto, voce.variante));
      if (!servizio || !madre || madre.genere !== 'prodotto' || !madre.prodotto.servizi.includes(voce.id)) continue;
      const pezzi = madre.voce.pezzi;
      const fattore = voce.periodo === 'anno' ? 12 : 1;
      righe.push({ genere: 'servizio', chiave: chiaveVoce(voce), voce, servizio, madre: madre.prodotto, pezzi,
        importo: servizio.canoneMensile === null ? null : servizio.canoneMensile * fattore * pezzi });
    } else {
      const speciale = catalogo.speciali[voce.id];
      if (speciale) righe.push({ genere: 'speciale', chiave: chiaveVoce(voce), voce, speciale, importo: null });
    }
  }
  const somma = (filtro: (r: Riga) => boolean) => {
    const scelte = righe.filter((r) => filtro(r) && r.importo !== null);
    return scelte.length ? Math.round(scelte.reduce((t, r) => t + (r.importo as number), 0) * 100) / 100 : null;
  };
  const prodotti = righe.flatMap((r) => (r.genere === 'prodotto' ? [r] : []));
  return {
    righe,
    quanteVoci: righe.length,
    unaTantum: somma((r) => r.genere === 'prodotto'),
    alMese: somma((r) => r.genere === 'servizio' && r.voce.periodo === 'mese'),
    allAnno: somma((r) => r.genere === 'servizio' && r.voce.periodo === 'anno'),
    suRichiesta: righe.filter((r) => r.genere !== 'speciale' && r.importo === null).length,
    daValutare: righe.filter((r) => r.genere === 'speciale').length,
    primaDellaConsegna: prodotti.filter((r) => r.prodotto.avvisi.length > 0).length,
    zone: righe.length ? Object.entries(catalogo.zone)
      .map(([caso, c]) => ({
        caso, nome: c.nome,
        righe: s.zone.filter((z) => z.caso === caso && c.zone[z.zona]).map((z) => ({ nome: c.zone[z.zona], pezzi: z.pezzi })),
      }))
      .filter((g) => g.righe.length > 0) : [],
    consegna: Object.entries(catalogo.avvisi)
      .map(([id, testo]) => ({ id, testo, prodotti: [...new Set(prodotti.filter((r) => r.prodotto.avvisi.includes(id)).map((r) => r.prodotto.nome))] }))
      .filter((g) => g.prodotti.length > 0),
  };
}

export const nomeRiga = (r: Riga) => (r.genere === 'prodotto' ? r.prodotto.nome : r.genere === 'servizio' ? r.servizio.nome : r.speciale.nome);
export const idAmbitoRiga = (r: Riga) => (r.genere === 'prodotto' ? r.prodotto.ambito : r.genere === 'servizio' ? r.servizio.ambito : r.speciale.ambito);

/** Prezzo di una riga com'è scritto ovunque. I canoni sono minimi: «da». */
export function prezzoRiga(r: Riga): string {
  if (r.importo === null) return 'Su richiesta';
  return r.genere === 'servizio' ? `da ${euro(r.importo)}/${r.voce.periodo}` : euro(r.importo);
}

/** I due subtotali (i canoni su due righe se ci sono mensili e annuali). Mai un totale unico. */
export function righeSubtotali(r: Riepilogo): { nome: string; valore: string }[] {
  return ([['Prodotti, una tantum', r.unaTantum, ''], ['Canoni al mese', r.alMese, 'da '], ["Canoni all'anno", r.allAnno, 'da ']] as const)
    .filter(([, v]) => v !== null)
    .map(([nome, v, prima]) => ({ nome, valore: `${prima}${euro(v as number)}` }));
}

export function notaEscluse(r: Riepilogo): string {
  const n = r.suRichiesta + r.daValutare;
  if (!n) return '';
  const motivo = r.suRichiesta && r.daValutare ? 'su richiesta o da valutare' : r.suRichiesta ? 'su richiesta' : 'da valutare';
  return `${n === 1 ? 'Esclusa 1 voce' : `Escluse ${n} voci`} ${motivo}.`;
}
