import type { Metadata } from 'next';
import Link from 'next/link';
import { contenuti } from '@/lib/contenuti';

// Testo completo di un documento: il contenuto arriva da content/testi-legali/ senza modifiche.
const conPagina = () => contenuti().documenti.filter((d) => d.testoCompleto.tipo === 'pagina');
export const dynamicParams = false;
export const generateStaticParams = () => conPagina().map((d) => ({ id: d.id }));
const trova = (id: string) => conPagina().find((d) => d.id === id)!;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  return { title: `${trova((await params).id).titolo} · AlpStore` };
}

export default async function Pagina({ params }: { params: Promise<{ id: string }> }) {
  const d = trova((await params).id);
  if (d.testoCompleto.tipo !== 'pagina') return null;
  return (
    <div className="contenitore pb-section pt-8 desktop:pt-12">
      <p><Link href={`/documenti/#${d.id}`} className="link inline-flex min-h-target items-center">Documenti e condizioni</Link></p>
      <article className="mt-6 desktop:mx-auto desktop:max-w-[72ch]">
        <h1 className="text-h3">{d.testoCompleto.titolo}</h1>
        {/* HTML controllato in fase di build da lib/contenuti/controlla-html.mjs */}
        <div className="testo-legale mt-8" dangerouslySetInnerHTML={{ __html: d.testoCompleto.html }} />
      </article>
    </div>
  );
}
