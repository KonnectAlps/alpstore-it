// Collega le voci salvate ai dati attuali del catalogo (prezzi sempre aggiornati).
import { type Selezione, type VoceProdotto, type VoceServizio, chiaveProdotto, chiaveVoce } from './logica';
import type { CatalogoBrowser, ProdottoBrowser, ServizioBrowser } from '../catalogo-browser';

export type Riga =
  | { genere: 'prodotto'; chiave: string; voce: VoceProdotto; prodotto: ProdottoBrowser; variante: string | null; importo: number | null }
  | { genere: 'servizio'; chiave: string; voce: VoceServizio; servizio: ServizioBrowser; pezzi: number; importo: number | null };

export interface Riepilogo {
  righe: Riga[];
  quanteVoci: number;
  unaTantum: number | null;
  alMese: number | null;
  allAnno: number | null;
  suRichiesta: number;
  primaDellaConsegna: number;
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
      righe.push({ genere: 'servizio', chiave: chiaveVoce(voce), voce, servizio, pezzi,
        importo: servizio.canoneMensile === null ? null : servizio.canoneMensile * fattore * pezzi });
    }
  }
  const somma = (filtro: (r: Riga) => boolean) => {
    const scelte = righe.filter((r) => filtro(r) && r.importo !== null);
    return scelte.length ? Math.round(scelte.reduce((t, r) => t + (r.importo as number), 0) * 100) / 100 : null;
  };
  return {
    righe,
    quanteVoci: righe.length,
    unaTantum: somma((r) => r.genere === 'prodotto'),
    alMese: somma((r) => r.genere === 'servizio' && r.voce.periodo === 'mese'),
    allAnno: somma((r) => r.genere === 'servizio' && r.voce.periodo === 'anno'),
    suRichiesta: righe.filter((r) => r.importo === null).length,
    primaDellaConsegna: righe.filter((r) => r.genere === 'prodotto' && r.prodotto.avvisi.length > 0).length,
  };
}
