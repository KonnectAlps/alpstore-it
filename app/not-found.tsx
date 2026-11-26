import type { Metadata } from 'next';
import Link from 'next/link';
import { Freccia } from '@/components/ui/Freccia';

export const metadata: Metadata = { title: 'Pagina non trovata · AlpStore' };

export default function NonTrovata() {
  return (
    <div className="contenitore py-section">
      <h1 className="text-h2">Pagina non trovata</h1>
      <p className="mt-6 max-w-[62ch] text-lead">
        L&apos;indirizzo non esiste o la pagina è stata spostata. Torna al catalogo o scrivici: ti aiutiamo a trovare quello che cerchi.
      </p>
      <div className="mt-6 flex flex-col items-start gap-3 tablet:flex-row tablet:flex-wrap">
        <Link href="/prodotti/" className="btn btn-primario w-full tablet:w-auto tablet:min-w-[204px]">Vai ai prodotti<Freccia /></Link>
        <Link href="/contatti/" className="btn btn-bordo w-full tablet:w-auto">Scrivi al team<Freccia /></Link>
      </div>
    </div>
  );
}
