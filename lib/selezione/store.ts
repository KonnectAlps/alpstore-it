'use client';
// Selezione conservata nel browser. Se la memoria del browser non è disponibile, resta in pagina.
import { useSyncExternalStore } from 'react';
import { type Selezione, type Voce, vuota, interpreta, rimuovi, ripristina } from './logica';

const CHIAVE = 'alpstore.selezione.v1';

export interface Rimozione { chiave: string; origine: 'pannello' | 'pagina'; tolte: { posizione: number; voce: Voce }[] }
interface Stato { selezione: Selezione; rimozione: Rimozione | null; annuncio: string; pronta: boolean }

const SERVER: Stato = { selezione: vuota(), rimozione: null, annuncio: '', pronta: false };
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
function scrivi(s: Selezione) {
  try {
    if (!s.voci.length && !s.inviata) window.localStorage.removeItem(CHIAVE);
    else window.localStorage.setItem(CHIAVE, JSON.stringify(s));
  } catch { /* memoria del browser piena o disattivata */ }
}
function pubblica(nuovo: Partial<Stato>) {
  stato = { ...stato, ...nuovo };
  ascoltatori.forEach((a) => a());
}

function iscrivi(a: () => void) {
  ascoltatori.add(a);
  if (!stato.pronta) pubblica({ selezione: leggi(), pronta: true });
  const daAltraScheda = (e: StorageEvent) => { if (e.key === CHIAVE || e.key === null) pubblica({ selezione: leggi(), rimozione: null }); };
  window.addEventListener('storage', daAltraScheda);
  return () => { ascoltatori.delete(a); window.removeEventListener('storage', daAltraScheda); };
}

export function useSelezione(): Stato {
  return useSyncExternalStore(iscrivi, () => stato, () => SERVER);
}

export function modifica(f: (s: Selezione) => Selezione, annuncio?: (s: Selezione) => string) {
  const selezione = { ...f(stato.selezione), aggiornata: new Date().toISOString() };
  scrivi(selezione);
  pubblica({ selezione, rimozione: null, annuncio: annuncio?.(selezione) ?? '' });
}

export function togli(chiave: string, origine: Rimozione['origine'], annuncio: string) {
  const { selezione: senza, tolte } = rimuovi(stato.selezione, chiave);
  if (!tolte.length) return;
  const selezione = { ...senza, aggiornata: new Date().toISOString() };
  scrivi(selezione);
  pubblica({ selezione, rimozione: { chiave, origine, tolte }, annuncio });
}

export function annullaRimozione() {
  const r = stato.rimozione;
  if (!r) return;
  modifica((s) => ripristina(s, r.tolte));
}

export function chiudiRimozione() {
  if (stato.rimozione) pubblica({ rimozione: null });
}
