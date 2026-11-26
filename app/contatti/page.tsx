import type { Metadata } from 'next';
import { PaginaInPreparazione } from '@/components/PaginaInPreparazione';

export const metadata: Metadata = { title: 'Contatti · AlpStore' };
export default function Pagina() {
  return <PaginaInPreparazione titolo="Contatti" />;
}
