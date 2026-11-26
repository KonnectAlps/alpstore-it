import { ambito, contenuti, immagineProdotto, prodottiInOrdine, serviziCompatibili } from '@/lib/contenuti';
import { type Scheda, PER_PAGINA } from './tipi';

/** Le card del catalogo: tutte, oppure quelle di un ambito principale. */
export function schedeCatalogo(soloAmbito?: string): Scheda[] {
  return prodottiInOrdine().filter((p) => !soloAmbito || p.ambito === soloAmbito).map((p) => {
    const a = ambito(p.ambito);
    return {
      id: p.id, slug: p.slug, nome: p.nome, marca: p.marca, tipo: p.tipo,
      ambito: { id: a.id, nome: a.nome, colore: a.colore },
      prezzo: p.prezzo, varianti: p.varianti.map((v) => ({ prezzo: v.prezzo })),
      servizi: serviziCompatibili(p).map((s) => s.id), immagine: immagineProdotto(p),
    };
  });
}
export const numeroPagine = (soloAmbito?: string) =>
  Math.max(1, Math.ceil(contenuti().prodotti.filter((p) => !soloAmbito || p.ambito === soloAmbito).length / PER_PAGINA));
