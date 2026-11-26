import type { Metadata } from 'next';
import Link from 'next/link';
import { contenuti, ambito, immagineArticolo } from '@/lib/contenuti';
import { Chip } from '@/components/ui/ChipAmbito';
import { Freccia } from '@/components/ui/Freccia';
import { ImmagineProdotto } from '@/components/ui/ImmagineProdotto';
import { DATA_MANCANTE } from '@/lib/data-articolo';

export const dynamicParams = false;
export const generateStaticParams = () => contenuti().articoli.map((a) => ({ nome: a.slug }));
const trova = (nome: string) => contenuti().articoli.find((a) => a.slug === nome)!;

export async function generateMetadata({ params }: { params: Promise<{ nome: string }> }): Promise<Metadata> {
  const a = trova((await params).nome);
  return { title: a.titoloPagina, description: a.descrizionePagina };
}

/** Riquadro accanto al testo: i prodotti citati; se non ce ne sono, i servizi citati. */
function righeCitate(collegati: ReturnType<typeof trova>['collegati']) {
  const { prodotti, servizi } = contenuti();
  const citati = collegati.filter((c) => c.tipo === 'prodotto').map((c) => {
    const p = prodotti.find((x) => x.slug === c.id)!;
    return { nome: p.nome, chip: ambito(p.ambito), href: `/prodotti/${p.slug}/`, azione: 'Vedi la scheda' };
  });
  if (citati.length) return { titolo: 'Prodotti citati', righe: citati };
  return {
    titolo: 'Citati nell’articolo',
    righe: collegati.map((c) => {
      const s = servizi.find((x) => x.id === c.id)!;
      return { nome: s.nome, chip: ambito(s.ambito), href: `/servizi/#${s.id}`, azione: 'Vedi i servizi' };
    }),
  };
}

export default async function Pagina({ params }: { params: Promise<{ nome: string }> }) {
  const a = trova((await params).nome);
  const chip = ambito(a.ambito);
  const citati = righeCitate(a.collegati);
  const immagine = immagineArticolo(a.copertina);
  return (
    <article className="contenitore pb-section pt-section-tight desktop:pt-section">
      <p className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <Chip colore={chip.colore}>{chip.nome}</Chip>
        <span className="tabular text-small text-muted">{a.data ? <time dateTime={a.dataIso!}>{a.data}</time> : DATA_MANCANTE}</span>
      </p>
      <div className="mt-4 grid gap-4 desktop:grid-cols-12 desktop:items-end desktop:gap-x-gutter">
        <h1 className="text-h2 desktop:col-span-7">{a.titolo}</h1>
        <p className="max-w-[62ch] desktop:col-span-5">{a.introduzione}</p>
      </div>

      {/* La copertina non si ritaglia: le immagini attuali contengono scritte. */}
      <ImmagineProdotto immagine={immagine} priorita dimensioni="(min-width: 1440px) 1344px, 100vw"
        className="mt-8 aspect-video rounded-tile bg-surface-light desktop:mt-12 desktop:aspect-[7/2]" />

      <div className="mt-12 grid gap-10 desktop:grid-cols-12 desktop:items-start desktop:gap-x-gutter">
        {a.sezioni.length > 0 && (
          <nav aria-labelledby="sommario" className="desktop:col-span-3">
            <h2 id="sommario" className="nome-prodotto">Sommario</h2>
            <ul className="mt-2">
              {a.sezioni.map((s) => (
                <li key={s.id}><a href={`#${s.id}`} className="inline-flex min-h-target items-center underline-offset-4 hover:underline">{s.testo}</a></li>
              ))}
            </ul>
          </nav>
        )}
        <div className="min-w-0 desktop:col-span-5 desktop:col-start-4">
          <div className="testo-articolo" dangerouslySetInnerHTML={{ __html: a.html }} />
          {a.notaFinale && <p className="filetto mt-8 border-t pt-4 text-small text-muted">{a.notaFinale}</p>}
        </div>
        {citati.righe.length > 0 && (
          <aside aria-labelledby="citati" className="su-grigio rounded-card bg-surface-light p-4 desktop:col-span-4">
            <h2 id="citati" className="nome-prodotto">{citati.titolo}</h2>
            <ul className="mt-2">
              {citati.righe.map((r) => (
                <li key={r.href} className="filetto flex flex-col items-start gap-2 border-b py-4 last:border-b-0 last:pb-0">
                  <Chip colore={r.chip.colore}>{r.chip.nome}</Chip>
                  <p className="nome-prodotto">{r.nome}</p>
                  <Link href={r.href} className="btn btn-bordo btn-sm w-fit">{r.azione}<span className="sr-only">: {r.nome}</span><Freccia /></Link>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>

      <section aria-labelledby="dall-articolo" className="mt-section flex flex-col items-start gap-6 tablet:items-center tablet:text-center">
        <h2 id="dall-articolo" className="text-h3">Dall’articolo alla soluzione</h2>
        <Link href={a.configuratore ? `/configuratore/?caso=${a.configuratore}` : '/configuratore/'} className="btn btn-primario">
          Configura una soluzione<Freccia />
        </Link>
      </section>
    </article>
  );
}
