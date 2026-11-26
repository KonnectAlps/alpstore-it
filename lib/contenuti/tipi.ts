export type Esito = 'confermato' | 'documentato' | 'dedotto' | 'da-verificare';
export type Colore = 'iot' | 'conn' | 'wireless' | 'cyber' | 'neutro';

export interface Ambito {
  id: string; nome: string; colore: Colore; testoHome: string | null;
  /** Vista del catalogo per ambito: testo sotto il titolo, titolo e descrizione per i motori di ricerca. «{n}» = numero di prodotti. */
  testoVista: string | null; titoloPagina: string | null; descrizionePagina: string | null;
}
export interface Servizio { id: string; nome: string; ambito: string; descrizione: string; canoneMensile: number | null }
export interface Variante { id: string; etichetta: string; prezzo: number }
export interface RigaSpecifica { voce: string; valore: string; nascosta?: boolean; motivoNascosta?: string }
export interface Prodotto {
  slug: string;
  id: string;
  nome: string;
  marca: string;
  ambito: string;
  ambitiSecondari: string[];
  descrizione: string;
  prezzo: number | null;
  varianti: Variante[];
  primaDellaConsegna: string[];
  compatibilita: { servizio: string; esito: Esito; motivo?: string }[];
  specifiche: { gruppo: string; righe: RigaSpecifica[] }[];
  immagine: string | null;
  testoAlternativo?: string;
  /** Poche parole usate nel titolo della pagina: «Nome: ruolo · AlpStore». */
  ruolo?: string;
  tipo: string;
}
export interface Avviso { testo: string; link: { testo: string; indirizzo: string } | null; riepilogo?: string }
/** Voce della Selezione senza prodotto a catalogo (satellitare, voci del configuratore). */
export interface VoceSpeciale { id: string; nome: string; nota: string; ambito: string }
export interface Recapiti {
  ragioneSociale: string; via: string; citta: string; partitaIva: string;
  telefono: string; email: string; emailAssistenza: string; accediUrl: string;
}
export interface Esempio {
  slug: string; ordine: number; inHome: boolean; stato: 'Concluso' | 'In corso';
  ambito: string; titoloScheda: string; testoScheda: string;
}
export interface Contenuti {
  prodotti: Prodotto[];
  ambiti: Ambito[];
  tipi: string[];
  servizi: Servizio[];
  avvisi: Record<string, Avviso>;
  recapiti: Recapiti;
  impostazioni: { compatibilitaDedotteAttive: boolean };
  esempi: Esempio[];
  vociSpeciali: VoceSpeciale[];
}
