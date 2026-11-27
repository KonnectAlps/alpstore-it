// Quello che la pagina del configuratore riceve già pronto da content/configuratore.json.
import type { Colore, RigaCalcolatore } from '../contenuti/tipi';

/** Riga di soluzione: `id` è quello di un prodotto o di una funzione. */
export interface RigaDati { id: string; nome: string; sotto: string }
export interface CasoDati {
  id: string; chip: string; colore: Colore; titolo: string; nome: string; testo: string; domanda: string; unita: [string, string];
  righe: (RigaDati & { perUnita: boolean })[];
  servizi: { preselezionati: string[]; facoltativi: string[]; alternativi?: string[][] };
  daValutare: string[];
  calcolatore: { precompila: string | null } | null;
  zone: { id: string; nome: string }[];
}
export interface FamigliaDati { id: string; nome: string; testo: string; riga: RigaDati }
export interface DatiConfiguratore {
  casi: CasoDati[];
  casoDiverso: { chip: string; titolo: string; testo: string };
  famiglie: FamigliaDati[];
  calcolatore: RigaCalcolatore[];
  testiServizi: Record<string, { testo: string; linea: boolean }>;
  /** Voci da valutare mostrate con etichetta e «Su richiesta» (il satellitare). */
  inEvidenza: string[];
  esempi: Record<string, { titolo: string; caso: string; quantita: number | null }>;
}
