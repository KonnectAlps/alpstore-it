import type { Contenuti } from './tipi';
export interface ErroreContenuto { file: string; campo: string; problema: string; rimedio: string }
export function leggiContenuti(radice?: string): { errori: ErroreContenuto[]; dati: Contenuti };
export function descriviErrori(errori: ErroreContenuto[]): string;
export function nomeGenerico(nomeFile: string): boolean;
export function testoAlternativoDaNome(nomeFile: string): string;
