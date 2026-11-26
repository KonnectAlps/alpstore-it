import type { Metadata } from 'next';
import { PaginaInPreparazione } from '@/components/PaginaInPreparazione';

export const metadata: Metadata = { title: 'Esempi di soluzione · AlpStore' };
export default function Pagina() {
  return <PaginaInPreparazione titolo="Esempi di soluzione" />;
}
