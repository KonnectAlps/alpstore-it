import { ambito, contenuti, immagineProdotto, prodottiInOrdine, serviziCompatibili } from '@/lib/contenuti';
import { type Scheda, PER_PAGINA } from './tipi';

export function schedeCatalogo(): Scheda[] {
  return prodottiInOrdine().map((p) => {
    const a = ambito(p.ambito);
    return {
      id: p.id, slug: p.slug, nome: p.nome, marca: p.marca, tipo: p.tipo,
      ambito: { id: a.id, nome: a.nome, colore: a.colore },
      prezzo: p.prezzo, varianti: p.varianti.map((v) => ({ prezzo: v.prezzo })),
      servizi: serviziCompatibili(p).map((s) => s.id), immagine: immagineProdotto(p),
    };
  });
}
export const numeroPagine = () => Math.max(1, Math.ceil(contenuti().prodotti.length / PER_PAGINA));
