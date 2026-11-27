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
  /** Aggiunto in lettura: file in immagini/prodotti-provvisorie/, solo se il prodotto non ha un'immagine sua. */
  immagineProvvisoria: string | null;
  testoAlternativo?: string;
  /** Poche parole usate nel titolo della pagina: «Nome: ruolo · AlpStore». */
  ruolo?: string;
  tipo: string;
}
export interface Avviso { testo: string; link: { testo: string; indirizzo: string } | null; riepilogo?: string }
/** Voce della Selezione senza prodotto a catalogo (satellitare, voci del configuratore). */
export interface VoceSpeciale { id: string; nome: string; nota: string; ambito: string; suRichiesta?: boolean }

/** content/configuratore.json */
export interface FunzioneConfiguratore {
  id: string; nome: string; ambito: string; nomeBreve?: string; requisiti?: string;
  candidati: { prodotti?: string[]; tipi?: string[]; esclusi?: string[] };
}
/** Una riga di soluzione: un modello preciso oppure una funzione, il cui modello lo sceglie il tecnico. */
export type RigaCaso = { perUnita: boolean } & ({ funzione: string } | { prodotto: string; tipo: string });
export interface Caso {
  id: string; chip: string; ambito: string; titolo: string; nome: string; testo: string; domanda: string; unita: [string, string];
  righe: RigaCaso[];
  servizi: { preselezionati: string[]; facoltativi: string[]; alternativi?: string[][] };
  daValutare: string[];
  calcolatore: { precompila: string | null } | null;
  zone: { id: string; nome: string }[];
}
export type Famiglia = { id: string; nome: string; testo: string } & ({ funzione: string } | { prodotto: string; tipo: string });
export interface RigaCalcolatore { id: string; etichetta: string; gbAlMese: number; genere: 'ciascuno' | 'ciascuna' }
export interface Configuratore {
  casi: Caso[];
  casoDiverso: { chip: string; titolo: string; testo: string };
  funzioni: FunzioneConfiguratore[];
  famiglie: Famiglia[];
  calcolatore: RigaCalcolatore[];
  testiServizi: Record<string, { testo: string; linea: boolean }>;
}
export interface Recapiti {
  ragioneSociale: string; via: string; citta: string; partitaIva: string;
  telefono: string; email: string; emailAssistenza: string; accediUrl: string;
}
export interface Esempio {
  slug: string; ordine: number; inHome: boolean; stato: 'Concluso' | 'In corso';
  ambito: string; titoloScheda: string; testoScheda: string;
  /** Testo del riquadro nella pagina «Esempi di soluzione» (più lungo di quello in Home). */
  testoElenco: string; introduzione: string; situazione: string; soluzione: string;
  prodottiUsati: ({ nome: string } | { servizio: string } | { prodotto: string })[];
  titoloPagina: string; descrizionePagina: string;
  /** Caso del configuratore da cui partire e, se nota, la quantità. */
  configuratore?: string; configuratoreQuantita?: number;
}
export interface Documento {
  id: string; voceIndice: string; titolo: string; riassunto: string;
  testoCompleto:
    | { tipo: 'pagina'; file: string; titolo: string; html: string }
    | { tipo: 'pdf'; file: string };
}
export interface Articolo {
  slug: string; titolo: string; categoria: 'guide' | 'approfondimenti'; ambito: string;
  /** null finché la data di pubblicazione non è scritta nel file. */
  data: string | null; dataIso: string | null;
  estratto: string; introduzione: string; copertina: string | null;
  titoloPagina: string; descrizionePagina: string; notaFinale: string | null; configuratore: string | null;
  collegati: { tipo: 'prodotto' | 'servizio'; id: string }[];
  html: string; sezioni: { id: string; testo: string }[];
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
  documenti: Documento[];
  articoli: Articolo[];
  configuratore: Configuratore;
}
