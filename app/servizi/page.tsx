import type { Metadata } from 'next';
import { PaginaInPreparazione } from '@/components/PaginaInPreparazione';

export const metadata: Metadata = { title: 'Servizi · AlpStore' };
export default function Pagina() {
  return <PaginaInPreparazione titolo="Servizi" ancore={['prima-della-consegna']} />;
}
