import type { Colore } from '@/lib/contenuti/tipi';
import type { Immagine } from '@/lib/contenuti';

export interface Scheda {
  id: string; slug: string; nome: string; marca: string; tipo: string;
  ambito: { id: string; nome: string; colore: Colore };
  prezzo: number | null; varianti: { prezzo: number }[]; servizi: string[];
  immagine: Immagine | null;
}
export const PER_PAGINA = 12;
