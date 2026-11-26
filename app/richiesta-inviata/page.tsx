import type { Metadata } from 'next';
import { Inviata } from '@/components/richiesta/Inviata';

export const metadata: Metadata = { title: 'Richiesta inviata · AlpStore' };
export default function Pagina() {
  return <Inviata />;
}
