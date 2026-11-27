import type { Metadata } from 'next';
import Link from 'next/link';
import { contenuti, ambito } from '@/lib/contenuti';
import type { Esempio } from '@/lib/contenuti/tipi';
import { Chip } from '@/components/ui/ChipAmbito';
import { Freccia } from '@/components/ui/Freccia';

export const dynamicParams = false;
export const generateStaticParams = () => contenuti().esempi.map((e) => ({ nome: e.slug }));
const trova = (nome: string) => contenuti().esempi.find((e) => e.slug === nome)!;

export async function generateMetadata({ params }: { params: Promise<{ nome: string }> }): Promise<Metadata> {
  const e = trova((await params).nome);
  return { title: e.titoloPagina, description: e.descrizionePagina };
}

/** Una riga di «Prodotti usati»: servizio (con collegamento), prodotto a catalogo o nome generico. */
function riga(r: Esempio['prodottiUsati'][number]) {
  const { servizi, prodotti } = contenuti();
  if ('servizio' in r) {
    const s = servizi.find((x) => x.id === r.servizio)!;
    return { nome: s.nome, chip: ambito(s.ambito), link: { href: `/servizi/#${s.id}`, testo: 'Vedi i servizi' }, prodotto: null };
  }
  if ('prodotto' in r) {
    const p = prodotti.find((x) => x.slug === r.prodotto)!;
    return { nome: p.nome, chip: ambito(p.ambito), link: null, prodotto: `/prodotti/${p.slug}/` };
  }
  return { nome: r.nome, chip: null, link: null, prodotto: null };
}

function Parte({ id, titolo, children }: { id: string; titolo: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="filetto grid gap-4 border-t py-8 desktop:grid-cols-12 desktop:items-start desktop:gap-x-gutter">
      <h2 id={id} className="text-h4 desktop:col-span-3">{titolo}</h2>
      <p className="max-w-[70ch] desktop:col-span-6 desktop:col-start-5">{children}</p>
    </section>
  );
}

export default async function Pagina({ params }: { params: Promise<{ nome: string }> }) {
  const e = trova((await params).nome);
  const righe = e.prodottiUsati.map(riga);
  return (
    <article className="contenitore pb-section pt-section-tight desktop:pt-section">
      <p className="etichetta text-muted">{e.stato}</p>
      <div className="mt-3 grid gap-4 desktop:grid-cols-12 desktop:items-end desktop:gap-x-gutter">
        <h1 className="text-h2 desktop:col-span-7">{e.titoloScheda}</h1>
        <p className="max-w-[62ch] desktop:col-span-5">{e.introduzione}</p>
      </div>

      <div className="mt-10 desktop:mt-24">
        <Parte id="la-situazione" titolo="La situazione">{e.situazione}</Parte>
        <Parte id="la-soluzione" titolo="La soluzione">{e.soluzione}</Parte>
      </div>

      <section aria-labelledby="prodotti-usati" className="mt-8 grid gap-4 desktop:grid-cols-12 desktop:items-start desktop:gap-x-gutter">
        <h2 id="prodotti-usati" className="text-h4 desktop:col-span-3 desktop:pt-3">Prodotti usati</h2>
        <ul className="desktop:col-span-8 desktop:col-start-5">
          {righe.map((r) => (
            <li key={r.nome} className="filetto grid gap-2 border-b py-4 tablet:grid-cols-[13rem_1fr_auto] tablet:items-center tablet:gap-x-gutter">
              <span className="empty:hidden tablet:empty:block">{r.chip && <Chip colore={r.chip.colore}>{r.chip.nome}</Chip>}</span>
              <span className="nome-prodotto">
                {r.prodotto ? <Link href={r.prodotto} className="link inline-flex min-h-target items-center">{r.nome}</Link> : r.nome}
              </span>
              {r.link && (
                <Link href={r.link.href} className="btn btn-bordo btn-sm w-fit">
                  {r.link.testo}<span className="sr-only">: {r.nome}</span><Freccia />
                </Link>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* Solo se l'esempio porta un caso del configuratore: il pulsante apre da lì. */}
      {e.configuratore && (
        <section aria-labelledby="caso-simile" className="mt-section flex flex-col items-start gap-6 tablet:items-center tablet:text-center">
          <h2 id="caso-simile" className="text-h3">Hai un caso simile?</h2>
          <Link href={`/configuratore/?esempio=${e.slug}`} className="btn btn-primario btn-a-capo">Configura una soluzione simile<Freccia /></Link>
        </section>
      )}
    </article>
  );
}
