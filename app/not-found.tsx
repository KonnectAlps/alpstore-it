import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = { title: 'Pagina non trovata · AlpStore' };

export default function NonTrovata() {
  return (
    <div className="contenitore py-section">
      <h1 className="text-h2">Pagina non trovata</h1>
      <p className="mt-6 max-w-[62ch] text-lead">
        L&apos;indirizzo non esiste o la pagina è stata spostata. Torna al catalogo o scrivici: ti aiutiamo a trovare quello che cerchi.
      </p>
      <div className="mt-6 flex flex-col items-start gap-3 tablet:flex-row">
        <Link href="/prodotti/" className="btn btn-primario w-full tablet:w-auto tablet:min-w-[204px]">Vai ai prodotti</Link>
        <Link href="/contatti/" className="btn btn-ghost max-tablet:btn-filo">Scrivi al team<ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" className="freccia" /></Link>
      </div>
    </div>
  );
}
