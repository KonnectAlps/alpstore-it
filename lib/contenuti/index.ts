// Accesso ai contenuti dal sito. Gira solo in fase di build (e in anteprima locale).
import fs from 'node:fs';
import path from 'node:path';
import { leggiContenuti, descriviErrori } from './leggi.mjs';
import type { Ambito, Contenuti, Prodotto, Servizio } from './tipi';

let memoria: Contenuti | null = null;

export function contenuti(): Contenuti {
  // In anteprima locale si rilegge ogni volta, così basta ricaricare la pagina.
  if (memoria && process.env.NODE_ENV === 'production') return memoria;
  const { errori, dati } = leggiContenuti(process.cwd());
  if (errori.length) throw new Error(descriviErrori(errori));
  memoria = dati;
  return dati;
}

export interface Immagine { alt: string; larghezza: number; altezza: number; versioni: { w: number; url: string }[] }

function dalManifesto(chiave: string): Immagine | null {
  try {
    const manifesto: Record<string, Immagine> = JSON.parse(fs.readFileSync(path.join(process.cwd(), '.generato', 'immagini.json'), 'utf8'));
    return manifesto[chiave] ?? null;
  } catch { return null; }
}

export function immagineProdotto(p: Prodotto): Immagine | null {
  const voce = p.immagine ? dalManifesto(`prodotti/${p.immagine}`)
    : p.immagineProvvisoria ? dalManifesto(`prodotti-provvisorie/${p.immagineProvvisoria}`) : null;
  return voce && { ...voce, alt: p.testoAlternativo ?? voce.alt };
}

export const immagineArticolo = (copertina: string | null) => (copertina ? dalManifesto(`articoli/${copertina}`) : null);

const confronta = new Intl.Collator('it', { numeric: true, sensitivity: 'base' }).compare;

const registroPrincipale = /^P\d+$/;

/** Ordine predefinito del catalogo: prima il registro principale (P01, P02 …), poi gli altri id. */
export function prodottiInOrdine(): Prodotto[] {
  return [...contenuti().prodotti].sort(
    (a, b) => Number(!registroPrincipale.test(a.id)) - Number(!registroPrincipale.test(b.id))
      || confronta(a.id, b.id) || confronta(a.nome, b.nome),
  );
}

export function ambito(id: string): Ambito {
  const a = contenuti().ambiti.find((x) => x.id === id);
  if (!a) throw new Error(`Ambito sconosciuto: ${id}`);
  return a;
}

/** Ambiti che hanno almeno un prodotto (come principale), nell'ordine di ambiti.json. */
export function ambitiDelCatalogo(): (Ambito & { quanti: number })[] {
  const { ambiti, prodotti } = contenuti();
  return ambiti
    .map((a) => ({ ...a, quanti: prodotti.filter((p) => p.ambito === a.id).length }))
    .filter((a) => a.quanti > 0);
}

/** Servizi con una compatibilità confermata o documentata: gli unici che il configuratore può preselezionare. */
export function serviziCerti(p: Prodotto): string[] {
  return p.compatibilita.filter((c) => c.esito === 'confermato' || c.esito === 'documentato').map((c) => c.servizio);
}

export function serviziCompatibili(p: Prodotto): Servizio[] {
  const { servizi, impostazioni } = contenuti();
  const attivi = new Set(
    p.compatibilita
      .filter((c) => c.esito === 'confermato' || c.esito === 'documentato'
        || (c.esito === 'dedotto' && impostazioni.compatibilitaDedotteAttive))
      .map((c) => c.servizio),
  );
  return servizi.filter((s) => attivi.has(s.id));
}
