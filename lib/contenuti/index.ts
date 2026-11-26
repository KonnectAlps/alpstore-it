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

export function immagineProdotto(p: Prodotto): Immagine | null {
  if (!p.immagine) return null;
  let manifesto: Record<string, Immagine>;
  try { manifesto = JSON.parse(fs.readFileSync(path.join(process.cwd(), '.generato', 'immagini.json'), 'utf8')); }
  catch { return null; }
  const voce = manifesto[`prodotti/${p.immagine}`];
  if (!voce) return null;
  return { ...voce, alt: p.testoAlternativo ?? voce.alt };
}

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
