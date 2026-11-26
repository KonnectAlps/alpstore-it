import { contenuti, serviziCompatibili } from './index';
import type { CatalogoBrowser } from '../catalogo-browser';

export function catalogoPerIlBrowser(): CatalogoBrowser {
  const c = contenuti();
  return {
    prodotti: Object.fromEntries(c.prodotti.map((p) => [p.id, {
      id: p.id, slug: p.slug, nome: p.nome, ambito: p.ambito, prezzo: p.prezzo,
      varianti: p.varianti, avvisi: p.primaDellaConsegna, servizi: serviziCompatibili(p).map((s) => s.id),
    }])),
    servizi: Object.fromEntries(c.servizi.map((s) => [s.id, { id: s.id, nome: s.nome, canoneMensile: s.canoneMensile }])),
    ambiti: Object.fromEntries(c.ambiti.map((a) => [a.id, { nome: a.nome, colore: a.colore }])),
  };
}
