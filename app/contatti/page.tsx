import type { Metadata } from 'next';
import { contenuti } from '@/lib/contenuti';
import { PaginaContatti } from '@/components/contatti/PaginaContatti';

export const metadata: Metadata = {
  title: 'Contatti · AlpStore, il catalogo di KonnectAlps',
  description: 'Scrivi al team commerciale di AlpStore: telefono, email e sede di KonnectAlps a Trento. Per imprese ed enti pubblici.',
};
export default function Pagina() {
  const { recapiti: c } = contenuti();
  return <PaginaContatti recapiti={{ telefono: c.telefono, email: c.email, sede: `${c.via}, ${c.citta}`, assistenza: c.emailAssistenza }} />;
}
