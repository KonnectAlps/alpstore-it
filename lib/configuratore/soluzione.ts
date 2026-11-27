// Compone la soluzione a partire dal caso o dalle famiglie scelte. Funzioni pure, senza browser.
// Non contiene regole di dimensionamento: le quantità sono «una per unità» oppure «una», modificabili.
import type { CatalogoBrowser } from '../catalogo-browser';
import { type Selezione, aggiungiDaValutare, aggiungiProdotto, aggiungiServizio, segnaZone } from '../selezione/logica';
import { PREFISSO_OLTRE } from '../contenuti/leggi-configuratore.mjs';
import type { CasoDati, FamigliaDati, RigaDati } from './tipi';

/** Oltre questo numero di unità non si compone una soluzione. */
export const MASSIMO_COMPONIBILE = 50;

export interface RigaSoluzione extends RigaDati { pezzi: number }
export interface ServizioSoluzione {
  id: string;
  /** La riga a cui il servizio si aggancia. */
  riga: string;
  scelto: boolean;
}
export interface Soluzione {
  righe: RigaSoluzione[];
  servizi: ServizioSoluzione[];
  daValutare: string[];
}

interface Scelte {
  /** Pezzi cambiati a mano, per riga. */
  pezzi: Record<string, number>;
  /** Caselle dei servizi toccate a mano. */
  servizi: Record<string, boolean>;
}

/**
 * Un servizio si offre solo se è compatibile con una riga della soluzione (per le funzioni: con tutti i modelli).
 * È già spuntato solo se il caso lo preseleziona e la compatibilità è confermata o documentata.
 */
function servizi(righe: RigaSoluzione[], ammessi: string[], preselezionati: string[], scelte: Scelte, catalogo: CatalogoBrowser): ServizioSoluzione[] {
  return Object.keys(catalogo.servizi).filter((id) => ammessi.includes(id)).flatMap((id) => {
    const compatibili = righe.filter((r) => catalogo.prodotti[r.id]?.servizi.includes(id));
    if (!compatibili.length) return [];
    const sicura = compatibili.find((r) => catalogo.prodotti[r.id].certi.includes(id));
    return [{ id, riga: (sicura ?? compatibili[0]).id, scelto: scelte.servizi[id] ?? (preselezionati.includes(id) && Boolean(sicura)) }];
  });
}

export function soluzioneDaCaso(caso: CasoDati, quantita: number | 'oltre', scelte: Scelte, catalogo: CatalogoBrowser): Soluzione {
  if (quantita === 'oltre') return { righe: [], servizi: [], daValutare: [PREFISSO_OLTRE + caso.id] };
  const righe = caso.righe.map((r) => ({ id: r.id, nome: r.nome, sotto: r.sotto, pezzi: scelte.pezzi[r.id] ?? (r.perUnita ? quantita : 1) }));
  const ammessi = [...caso.servizi.preselezionati, ...caso.servizi.facoltativi];
  return { righe, servizi: servizi(righe, ammessi, caso.servizi.preselezionati, scelte, catalogo), daValutare: caso.daValutare };
}

export function soluzioneDaFamiglie(famiglie: FamigliaDati[], quante: Record<string, number>, scelte: Scelte, catalogo: CatalogoBrowser): Soluzione {
  const scelteFamiglie = famiglie.filter((f) => quante[f.id]);
  const righe = scelteFamiglie.filter((f) => quante[f.id] <= MASSIMO_COMPONIBILE)
    .map((f) => ({ ...f.riga, pezzi: scelte.pezzi[f.riga.id] ?? quante[f.id] }));
  return {
    righe,
    servizi: servizi(righe, Object.keys(catalogo.servizi), [], scelte, catalogo),
    daValutare: scelteFamiglie.filter((f) => quante[f.id] > MASSIMO_COMPONIBILE).map((f) => PREFISSO_OLTRE + f.id),
  };
}

/** Spuntando un servizio, quelli alternativi si tolgono. */
export function cambiaServizio(attuali: Record<string, boolean>, id: string, scelto: boolean, alternativi: string[][] = []): Record<string, boolean> {
  const nuovo = { ...attuali, [id]: scelto };
  if (scelto) for (const gruppo of alternativi) if (gruppo.includes(id)) for (const altro of gruppo) if (altro !== id) nuovo[altro] = false;
  return nuovo;
}

/** La soluzione entra voce per voce: quantità sommate a quelle già presenti, servizi agganciati al loro prodotto. */
export function aggiungiSoluzione(selezione: Selezione, soluzione: Soluzione, zone?: { caso: string; segni: { zona: string; pezzi: number }[] }): Selezione {
  let s = selezione;
  for (const r of soluzione.righe) s = aggiungiProdotto(s, r.id, r.pezzi);
  for (const x of soluzione.servizi) if (x.scelto) s = aggiungiServizio(s, x.id, x.riga);
  for (const id of soluzione.daValutare) s = aggiungiDaValutare(s, id);
  return zone?.segni.some((z) => z.pezzi > 0) ? segnaZone(s, zone.caso, zone.segni) : s;
}
