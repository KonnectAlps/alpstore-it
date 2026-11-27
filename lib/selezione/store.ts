'use client';
// Selezione conservata nel browser. Se la memoria del browser non è disponibile, resta in pagina.
import { useSyncExternalStore } from 'react';
import { type Selezione, type Voce, vuota, interpreta, rimuovi, rimuoviMolte, ripristina, stessoContenuto } from './logica';

const CHIAVE = 'alpstore.selezione.v1';
/** Selezione arrivata da un link e non ancora scelta: dura quanto la scheda del browser. */
const CHIAVE_ARRIVO = 'alpstore.selezione.arrivo';

export interface Rimozione { chiave: string; origine: 'pannello' | 'pagina' | 'servizi'; tolte: { posizione: number; voce: Voce }[] }
export interface OpzioniModifica {
  /** Da fare solo quando la modifica è avvenuta davvero. */
  dopo?: () => void;
  /** Testo del pulsante di conferma, se la selezione è già inviata. */
  conferma?: string;
}
/** Aggiunta chiesta quando la selezione è già inviata: aspetta una conferma. */
export interface Pendente extends OpzioniModifica { applica: (s: Selezione) => Selezione; annuncio?: (s: Selezione) => string }
interface Stato {
  selezione: Selezione;
  rimozione: Rimozione | null;
  pendente: Pendente | null;
  /** Selezione arrivata da un link, quando nel browser ce n'è già un'altra. */
  arrivo: Selezione | null;
  /** Selezione di prima di «Sostituisci», per poterla ripristinare. */
  precedente: Selezione | null;
  /** Cresce quando il pannello deve aprirsi da solo. */
  apertura: number;
  annuncio: string;
  pronta: boolean;
}

const SERVER: Stato = { selezione: vuota(), rimozione: null, pendente: null, arrivo: null, precedente: null, apertura: 0, annuncio: '', pronta: false };
let stato: Stato = SERVER;
const ascoltatori = new Set<() => void>();

function leggi(): Selezione {
  try {
    const testo = window.localStorage.getItem(CHIAVE);
    if (testo === null) return vuota();
    const s = interpreta(testo);
    if (!s) window.localStorage.removeItem(CHIAVE); // scaduta o rovinata
    return s ?? vuota();
  } catch { return stato.selezione; }
}
function leggiArrivo(): Selezione | null {
  try {
    const testo = window.sessionStorage.getItem(CHIAVE_ARRIVO);
    return testo ? interpreta(testo) : null;
  } catch { return null; }
}
function scrivi(s: Selezione) {
  try {
    if (!s.voci.length && !s.inviata) window.localStorage.removeItem(CHIAVE);
    else window.localStorage.setItem(CHIAVE, JSON.stringify(s));
  } catch { /* memoria del browser piena o disattivata */ }
}
function scriviArrivo(s: Selezione | null) {
  try {
    if (s) window.sessionStorage.setItem(CHIAVE_ARRIVO, JSON.stringify(s));
    else window.sessionStorage.removeItem(CHIAVE_ARRIVO);
  } catch { /* memoria del browser disattivata */ }
}
function pubblica(nuovo: Partial<Stato>) {
  stato = { ...stato, ...nuovo };
  ascoltatori.forEach((a) => a());
}
function carica() {
  if (stato.pronta) return;
  const arrivo = leggiArrivo();
  pubblica({ selezione: leggi(), arrivo, pronta: true });
}

function iscrivi(a: () => void) {
  ascoltatori.add(a);
  carica();
  const daAltraScheda = (e: StorageEvent) => {
    if (e.key === CHIAVE || e.key === null) pubblica({ selezione: leggi(), rimozione: null, precedente: null, pendente: null });
  };
  window.addEventListener('storage', daAltraScheda);
  return () => { ascoltatori.delete(a); window.removeEventListener('storage', daAltraScheda); };
}

export function useSelezione(): Stato {
  return useSyncExternalStore(iscrivi, () => stato, () => SERVER);
}

function salva(s: Selezione, extra: Partial<Stato> = {}) {
  const selezione = { ...s, aggiornata: new Date().toISOString() };
  scrivi(selezione);
  pubblica({ selezione, rimozione: null, pendente: null, precedente: null, annuncio: '', ...extra });
  return selezione;
}

/** Cambia la selezione. Se è già stata inviata non la tocca: chiede se iniziarne una nuova. */
export function modifica(applica: (s: Selezione) => Selezione, annuncio?: (s: Selezione) => string, opzioni: OpzioniModifica = {}) {
  if (stato.selezione.inviata) {
    pubblica({ pendente: { applica, annuncio, ...opzioni }, apertura: stato.apertura + 1, annuncio: 'Selezione già inviata. Iniziarne una nuova?' });
    return;
  }
  const nuova = applica(stato.selezione);
  salva(nuova, { annuncio: annuncio?.(nuova) ?? '' });
  opzioni.dopo?.();
}

export function iniziaNuovaConPendente() {
  const p = stato.pendente;
  if (!p) return;
  const nuova = p.applica(vuota());
  salva(nuova, { annuncio: p.annuncio?.(nuova) ?? '' });
  p.dopo?.();
}
export function annullaPendente() { pubblica({ pendente: null, annuncio: '' }); }

export function togli(chiave: string, origine: Rimozione['origine'], annuncio: string) {
  if (stato.selezione.inviata) return;
  const { selezione: senza, tolte } = rimuovi(stato.selezione, chiave);
  if (!tolte.length) return;
  salva(senza, { rimozione: { chiave, origine, tolte }, annuncio });
}

export function togliMolte(chiavi: string[], origine: Rimozione['origine'], annuncio: string) {
  if (stato.selezione.inviata) return;
  const { selezione: senza, tolte } = rimuoviMolte(stato.selezione, chiavi);
  if (!tolte.length) return;
  salva(senza, { rimozione: { chiave: chiavi[0], origine, tolte }, annuncio });
}

export function annullaRimozione() {
  const r = stato.rimozione;
  if (!r) return;
  modifica((s) => ripristina(s, r.tolte));
}

export function chiudiRimozione() {
  if (stato.rimozione) pubblica({ rimozione: null });
}

export function nuovaSelezione() { salva(vuota()); }

export function segnaInviata() {
  if (!stato.selezione.voci.length || stato.selezione.inviata) return;
  salva({ ...stato.selezione, inviata: new Date().toISOString() });
}

/** Un link ha portato una selezione. 'aperta': ora è quella in corso. 'conflitto': va scelta. */
export function riceviDaLink(arrivo: Selezione): 'aperta' | 'conflitto' {
  carica();
  const attuale = stato.selezione;
  if (!attuale.voci.length || stessoContenuto(attuale, arrivo)) {
    if (!attuale.voci.length) salva(arrivo);
    scriviArrivo(null);
    pubblica({ arrivo: null });
    return 'aperta';
  }
  scriviArrivo(arrivo);
  pubblica({ arrivo, apertura: stato.apertura + 1, pendente: null });
  return 'conflitto';
}

export function sostituisciConArrivo() {
  const { arrivo, selezione } = stato;
  if (!arrivo) return;
  scriviArrivo(null);
  salva(arrivo, { arrivo: null, precedente: selezione, annuncio: 'Selezione sostituita.' });
}
export function tieniAttuale() {
  scriviArrivo(null);
  pubblica({ arrivo: null, annuncio: '' });
}
export function annullaSostituzione() {
  if (stato.precedente) salva(stato.precedente);
}
