import type { Metadata } from 'next';
import Link from 'next/link';
import { contenuti } from '@/lib/contenuti';
import { Freccia } from '@/components/ui/Freccia';

export const metadata: Metadata = {
  title: 'Documenti e condizioni: privacy e contratto · AlpStore',
  description: 'Informativa privacy, condizioni generali, condizioni di connettività e carta dei servizi di KonnectAlps, con riassunti in parole semplici.',
};

export default function Pagina() {
  const { documenti } = contenuti();
  return (
    <div className="pb-section">
      <div className="contenitore pt-section-tight desktop:pt-section">
        <h1 className="text-h1 desktop:w-7/12">Documenti e condizioni</h1>
      </div>

      <nav aria-label="Documenti in questa pagina" className="filetto mt-10 border-b desktop:mt-12">
        <ul className="contenitore flex gap-8 overflow-x-auto py-1">
          {documenti.map((d) => (
            <li key={d.id} className="flex-none">
              <a href={`#${d.id}`} className="inline-flex min-h-target items-center whitespace-nowrap font-medium underline-offset-4 hover:underline">{d.voceIndice}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="contenitore">
        {documenti.map((d) => (
          <section key={d.id} id={d.id} aria-labelledby={`titolo-${d.id}`}
            className="filetto mt-12 grid gap-4 border-t pt-8 desktop:mt-16 desktop:grid-cols-12 desktop:items-start desktop:gap-x-gutter">
            <h2 id={`titolo-${d.id}`} className="text-h4 desktop:col-span-4">{d.titolo}</h2>
            <div className="max-w-[70ch] desktop:col-span-6 desktop:col-start-5">
              <p>{d.riassunto}</p>
              {d.testoCompleto.tipo === 'pagina' ? (
                <Link href={`/documenti/${d.id}/`} className="btn btn-bordo mt-6">
                  Testo completo<span className="sr-only">: {d.titolo}</span><Freccia />
                </Link>
              ) : (
                <a href={`/documenti/file/${d.testoCompleto.file}`} className="btn btn-bordo mt-6">
                  Testo completo (PDF)<span className="sr-only">: {d.titolo}</span><Freccia />
                </a>
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
