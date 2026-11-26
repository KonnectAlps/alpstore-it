import type { Metadata } from 'next';
import { PaginaInPreparazione } from '@/components/PaginaInPreparazione';

export const metadata: Metadata = { title: 'Selezione e richiesta · AlpStore' };
export default function Pagina() {
  return <PaginaInPreparazione titolo="Selezione e richiesta" ancore={['prima-della-consegna']} />;
}
