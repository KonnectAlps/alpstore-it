import type { Metadata } from 'next';
import { PaginaSelezione } from '@/components/selezione/PaginaSelezione';

export const metadata: Metadata = { title: 'Selezione e richiesta · AlpStore' };
export default function Pagina() {
  return <PaginaSelezione />;
}
