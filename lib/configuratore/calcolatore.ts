// Calcolatore dei consumi: stime e suggerimento. Le stime stanno in content/configuratore.json.
import type { RigaCalcolatore } from '../contenuti/tipi';

/** Sotto questa soglia di GB al mese per apparato basta la Connettività IoT. */
const CONSUMO_BASSO_GB = 5;
/** Oltre questo totale di GB al mese serve un progetto dedicato (1 TB). */
const LIMITE_PROGETTO_GB = 1000;
export const QUANTITA_MASSIMA = 9999;

export type Suggerimento = 'iot' | 'pool' | 'progetto' | 'linea';
export interface Stima { apparati: number; gb: number; suggerimento: Suggerimento }

export const TESTI_SUGGERIMENTO: Record<Suggerimento, string> = {
  iot: 'Basta la Connettività IoT: i consumi per apparato sono bassi e le linee restano in rete privata.',
  pool: 'Conviene un pool condiviso: le linee prendono da un unico volume, fino a 1 TB al mese.',
  progetto: "Oltre 1 TB al mese serve un progetto dedicato: l'azienda ricontatta chi invia la richiesta.",
  linea: 'Per questo traffico serve una linea 5G, come principale o di riserva.',
};

/**
 * DA VERIFICARE con il titolare: la regola «più di un apparato → pool condiviso».
 * Per due router di backup (5 GB ciascuno) suggerisce un pool. È l'unico punto del codice che la applica.
 */
const convienePool = (apparati: number) => apparati > 1;

export function stima(righe: RigaCalcolatore[], quantita: Record<string, number>): Stima | null {
  const usate = righe.filter((r) => (quantita[r.id] ?? 0) > 0);
  const apparati = usate.reduce((t, r) => t + quantita[r.id], 0);
  if (!apparati) return null;
  const gb = Math.round(usate.reduce((t, r) => t + r.gbAlMese * quantita[r.id], 0) * 100) / 100;
  const suggerimento: Suggerimento = gb > LIMITE_PROGETTO_GB ? 'progetto'
    : usate.every((r) => r.gbAlMese < CONSUMO_BASSO_GB) ? 'iot'
      : convienePool(apparati) ? 'pool' : 'linea';
  return { apparati, gb, suggerimento };
}

/** 0.25 → «0,25», 1250 → «1.250» */
export function numeroItaliano(n: number): string {
  const [intero, decimali] = String(Math.round(n * 100) / 100).split('.');
  return intero.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (decimali ? `,${decimali}` : '');
}
export const stimaTesto = (apparati: number) => `Stima: ${apparati === 1 ? '1 apparato' : `${numeroItaliano(apparati)} apparati`}`;
