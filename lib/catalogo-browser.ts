// Dati minimi del catalogo che servono nel browser (Selezione, card, documento).
import type { Colore } from './contenuti/tipi';

export interface ProdottoBrowser {
  id: string;
  /** null per le funzioni: non hanno una pagina. */
  slug: string | null;
  nome: string; ambito: string; prezzo: number | null;
  varianti: { id: string; etichetta: string; prezzo: number }[]; avvisi: string[]; servizi: string[];
  /** Servizi con compatibilità confermata o documentata. */
  certi: string[];
  /** Riga del configuratore senza un modello preciso: lo sceglie il tecnico. */
  funzione?: boolean;
}
export interface ServizioBrowser { id: string; nome: string; descrizione: string; ambito: string; canoneMensile: number | null }
export interface VoceSpecialeBrowser { nome: string; nota: string; ambito: string }
export interface CatalogoBrowser {
  prodotti: Record<string, ProdottoBrowser>;
  servizi: Record<string, ServizioBrowser>;
  ambiti: Record<string, { nome: string; colore: Colore }>;
  /** Righe del riepilogo «Prima della consegna», nell'ordine di content/avvisi.json. */
  avvisi: Record<string, string>;
  speciali: Record<string, VoceSpecialeBrowser>;
  /** Nomi delle zone della pianta, per caso. */
  zone: Record<string, { nome: string; zone: Record<string, string> }>;
  recapiti: { ragioneSociale: string; via: string; citta: string; telefono: string; email: string };
}
