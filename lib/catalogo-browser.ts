// Dati minimi del catalogo che servono nel browser (Selezione e card).
import type { Colore } from './contenuti/tipi';

export interface ProdottoBrowser {
  id: string; slug: string; nome: string; ambito: string; prezzo: number | null;
  varianti: { id: string; etichetta: string; prezzo: number }[]; avvisi: string[]; servizi: string[];
}
export interface ServizioBrowser { id: string; nome: string; canoneMensile: number | null }
export interface CatalogoBrowser {
  prodotti: Record<string, ProdottoBrowser>;
  servizi: Record<string, ServizioBrowser>;
  ambiti: Record<string, { nome: string; colore: Colore }>;
}
