'use client';
// Stato del configuratore. Resta in memoria: ogni passo è anche una voce della cronologia del browser,
// così «Indietro» del browser torna al passo di prima. Non si salva niente nel browser.
import { useCallback, useEffect, useRef, useState } from 'react';
import type { DatiConfiguratore } from '@/lib/configuratore/tipi';
import type { Stima } from '@/lib/configuratore/calcolatore';
import type { Selezione } from '@/lib/selezione/logica';

export type Passo = 'ingresso' | 'casi' | 'quantita' | 'famiglie' | 'soluzione' | 'calcolatore' | 'aggiunta';
export type Fascia = '1-5' | '6-20' | '21-50' | 'oltre' | 'non-so';

export const LIMITI: Record<'1-5' | '6-20' | '21-50', [number, number]> = { '1-5': [1, 5], '6-20': [6, 20], '21-50': [21, 50] };
export const fasciaDi = (n: number): Fascia => (n <= 5 ? '1-5' : n <= 20 ? '6-20' : n <= 50 ? '21-50' : 'oltre');

export interface Stato {
  passo: Passo;
  percorso: 'caso' | 'zero';
  caso: string | null;
  fascia: Fascia | null;
  numero: string;
  /** Percorso «da zero»: famiglie spuntate e pezzi come scritti nel campo. */
  famiglie: Record<string, { scelta: boolean; pezzi: string }>;
  /** Pezzi cambiati a mano nella soluzione. */
  pezzi: Record<string, number>;
  /** Caselle dei servizi toccate a mano. */
  servizi: Record<string, boolean>;
  calcolo: Record<string, string>;
  stima: Stima | null;
  zone: Record<string, number>;
  piantaAperta: boolean;
  /** Esempio di soluzione da cui si è partiti. */
  esempio: string | null;
  /** Quello che è appena entrato nella selezione. */
  aggiunta: Selezione | null;
}

export const iniziale = (): Stato => ({
  passo: 'ingresso', percorso: 'caso', caso: null, fascia: null, numero: '', famiglie: {},
  pezzi: {}, servizi: {}, calcolo: {}, stima: null, zone: {}, piantaAperta: false, esempio: null, aggiunta: null,
});

/** La quantità indicata al passo 2, oppure null se non è ancora valida. */
export function quantitaDi(s: Stato): number | 'oltre' | null {
  if (s.fascia === 'oltre') return 'oltre';
  if (!s.fascia || s.fascia === 'non-so') return null;
  const [minimo, massimo] = LIMITI[s.fascia];
  const n = Number(s.numero);
  return s.numero.trim() && Number.isInteger(n) && n >= minimo && n <= massimo ? n : null;
}

/** Da dove si parte guardando l'indirizzo: «?esempio=» dagli esempi, «?caso=» dalle guide. */
function daIndirizzo(dati: DatiConfiguratore, ricerca: string): Stato {
  const q = new URLSearchParams(ricerca);
  const slug = q.get('esempio');
  const esempio = slug && Object.hasOwn(dati.esempi, slug) ? dati.esempi[slug] : null;
  const caso = dati.casi.find((c) => c.id === (esempio ? esempio.caso : q.get('caso')));
  if (!caso) return iniziale();
  const base: Stato = { ...iniziale(), caso: caso.id, esempio: esempio ? slug : null, passo: 'quantita' };
  return esempio?.quantita ? { ...base, fascia: fasciaDi(esempio.quantita), numero: String(esempio.quantita), passo: 'soluzione' } : base;
}

/** Una voce di cronologia scritta prima di una ricompilazione potrebbe non valere più. */
function valido(s: unknown, dati: DatiConfiguratore): s is Stato {
  const x = s as Stato | undefined;
  return Boolean(x && typeof x.passo === 'string' && typeof x.famiglie === 'object'
    && (x.caso === null || dati.casi.some((c) => c.id === x.caso)));
}

const scriviCronologia = (s: Stato, nuovaVoce: boolean) => {
  try {
    // Si tengono i dati che il sito usa già per la navigazione.
    window.history[nuovaVoce ? 'pushState' : 'replaceState']({ ...window.history.state, configuratore: s }, '');
  } catch { /* cronologia non disponibile: il percorso funziona lo stesso */ }
};

export function useStatoConfiguratore(dati: DatiConfiguratore) {
  const [stato, setStato] = useState<Stato>(iniziale);
  const [pronto, setPronto] = useState(false);
  /** Cresce a ogni cambio di passo fatto dall'utente: serve a spostare il focus sul titolo nuovo. */
  const [cambi, setCambi] = useState(0);
  const attuale = useRef(stato);
  attuale.current = stato;

  useEffect(() => {
    const salvato = window.history.state?.configuratore;
    setStato(valido(salvato, dati) ? salvato : daIndirizzo(dati, window.location.search));
    setPronto(true);
    const indietro = (e: PopStateEvent) => {
      if (!window.location.pathname.startsWith('/configuratore')) return;
      const s = e.state?.configuratore;
      setStato(valido(s, dati) ? s : iniziale());
      setCambi((n) => n + 1);
    };
    window.addEventListener('popstate', indietro);
    return () => window.removeEventListener('popstate', indietro);
  }, [dati]);

  useEffect(() => { if (pronto) scriviCronologia(stato, false); }, [stato, pronto]);

  /** Cambia qualcosa restando nello stesso passo. */
  const aggiorna = useCallback((modifiche: Partial<Stato> | ((s: Stato) => Partial<Stato>)) => {
    setStato((s) => ({ ...s, ...(typeof modifiche === 'function' ? modifiche(s) : modifiche) }));
  }, []);

  /** Cambia passo. `sostituisci`: «Indietro» del browser non deve tornare al passo che si lascia. */
  const vai = useCallback((modifiche: Partial<Stato> & { passo: Passo }, sostituisci = false) => {
    const nuovo = { ...attuale.current, ...modifiche };
    attuale.current = nuovo;
    scriviCronologia(nuovo, !sostituisci);
    setStato(nuovo);
    setCambi((n) => n + 1);
  }, []);

  return { stato, pronto, cambi, aggiorna, vai };
}
