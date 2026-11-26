import type { Metadata } from 'next';
import { ambito, contenuti } from '@/lib/contenuti';

const coda = (pagina: number) => (pagina > 1 ? ` · pagina ${pagina}` : '');

export function metaCatalogo(pagina: number): Metadata {
  return {
    title: `Catalogo prodotti: router 5G, IoT, telecamere · AlpStore${coda(pagina)}`,
    description: `${contenuti().prodotti.length} prodotti per imprese ed enti: router 5G, gateway IoT, Wi-Fi 7, telecamere e controllo accessi. Prezzo di listino IVA esclusa o su richiesta.`,
  };
}

export function metaAmbito(id: string, pagina: number): Metadata {
  const a = ambito(id);
  const quanti = String(contenuti().prodotti.filter((p) => p.ambito === id).length);
  return {
    title: `${a.titoloPagina ?? `${a.nome} · AlpStore`}${coda(pagina)}`,
    ...(a.descrizionePagina ? { description: a.descrizionePagina.replaceAll('{n}', quanti) } : {}),
  };
}
