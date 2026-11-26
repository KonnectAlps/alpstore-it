import type { Metadata } from 'next';
import { contenuti } from '@/lib/contenuti';

export function metaCatalogo(pagina: number): Metadata {
  return {
    title: `Catalogo prodotti: router 5G, IoT, telecamere · AlpStore${pagina > 1 ? ` · pagina ${pagina}` : ''}`,
    description: `${contenuti().prodotti.length} prodotti per imprese ed enti: router 5G, gateway IoT, Wi-Fi 7, telecamere e controllo accessi. Prezzo di listino IVA esclusa o su richiesta.`,
  };
}
