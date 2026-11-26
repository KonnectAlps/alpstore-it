import type { Metadata } from 'next';
import { PaginaInPreparazione } from '@/components/PaginaInPreparazione';

export const metadata: Metadata = { title: 'Documenti e condizioni · AlpStore' };
export default function Pagina() {
  return <PaginaInPreparazione titolo="Documenti e condizioni" ancore={['privacy', 'condizioni-connettivita']} />;
}
