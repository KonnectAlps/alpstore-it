import type { Metadata } from 'next';
import Link from 'next/link';
import { Info } from 'lucide-react';
import { ambito, contenuti, immagineProdotto, serviziCompatibili } from '@/lib/contenuti';
import type { Prodotto } from '@/lib/contenuti/tipi';
import { BarraAmbiti } from '@/components/catalogo/BarraAmbiti';
import { Chip } from '@/components/ui/ChipAmbito';
import { ImmagineProdotto } from '@/components/ui/ImmagineProdotto';
import { BloccoSelezione } from '@/components/scheda/BloccoSelezione';
import { ServiziCompatibili } from '@/components/scheda/ServiziCompatibili';
import { euro } from '@/lib/formato';

export const dynamicParams = false;
export const generateStaticParams = () => contenuti().prodotti.map((p) => ({ nome: p.slug }));

type Parametri = { params: Promise<{ nome: string }> };
const trova = (slug: string): Prodotto => contenuti().prodotti.find((p) => p.slug === slug)!;

/** «Router…» → «router…», ma «UniFi…» o «PoE…» restano come sono. */
const minuscola = (t: string) => (/^\p{Lu}\p{Ll}*(?=\s|,|\.|$)/u.test(t) ? t[0].toLowerCase() + t.slice(1) : t);

export async function generateMetadata({ params }: Parametri): Promise<Metadata> {
  const p = trova((await params).nome);
  const prezzo = p.prezzo === null ? 'Prezzo su richiesta.'
    : `Prezzo di listino ${p.varianti.length ? 'da ' : ''}${euro(p.prezzo)} + IVA.`;
  return {
    title: `${p.nome}${p.ruolo ? `: ${p.ruolo}` : ''} · AlpStore`,
    description: `${p.nome}: ${minuscola(p.descrizione)} ${prezzo}`,
  };
}

/** Dati strutturati per i motori di ricerca: nome, marca e prezzo solo dove c'è. */
function datiStrutturati(p: Prodotto) {
  const iva = { priceCurrency: 'EUR' };
  const prezzi = p.varianti.map((v) => v.prezzo);
  const offerte = p.varianti.length
    ? { '@type': 'AggregateOffer', ...iva, lowPrice: Math.min(...prezzi), highPrice: Math.max(...prezzi), offerCount: prezzi.length }
    : p.prezzo === null ? null
      : { '@type': 'Offer', ...iva, price: p.prezzo, priceSpecification: { '@type': 'PriceSpecification', ...iva, price: p.prezzo, valueAddedTaxIncluded: false } };
  return JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Product', name: p.nome, description: p.descrizione,
    brand: { '@type': 'Brand', name: p.marca }, ...(offerte ? { offers: offerte } : {}),
  }).replace(/</g, '\\u003c');
}

export default async function SchedaProdotto({ params }: Parametri) {
  const p = trova((await params).nome);
  const { avvisi } = contenuti();
  const a = ambito(p.ambito);
  const servizi = serviziCompatibili(p).map((s) => {
    const x = ambito(s.ambito);
    return { id: s.id, nome: s.nome, descrizione: s.descrizione, canoneMensile: s.canoneMensile, ambito: { nome: x.nome, colore: x.colore } };
  });
  const gruppi = p.specifiche
    .map((g) => ({ ...g, righe: g.righe.filter((r) => !r.nascosta) }))
    .filter((g) => g.righe.length);

  return (
    <>
      <BarraAmbiti attivo={p.ambito} className="sticky top-16 z-30 tablet:top-[72px]" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: datiStrutturati(p) }} />
      <div className="contenitore pb-section">
        <div className="grid gap-x-gutter gap-y-6 pt-6 tablet:pt-16 desktop:grid-cols-12 desktop:pt-32">
          <div className="desktop:col-span-7 desktop:col-start-6 desktop:row-start-1">
            <ImmagineProdotto immagine={immagineProdotto(p)} priorita dimensioni="(min-width: 1024px) 58vw, 100vw"
              className="aspect-[4/3] w-full rounded-tile bg-surface-light tablet:aspect-[16/10] desktop:aspect-[4/3]" />
          </div>
          <div className="desktop:col-span-5 desktop:col-start-1 desktop:row-start-1 desktop:self-start">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Chip colore={a.colore}>{a.nome}</Chip>
              {p.ambitiSecondari.length > 0 && (
                <p className="text-small text-muted">Anche in {p.ambitiSecondari.map((x) => ambito(x).nome).join(', ')}</p>
              )}
            </div>
            <h1 className="mt-3 break-words text-h2">{p.nome}</h1>
            <p className="mt-6 max-w-[62ch] text-lead">{p.descrizione}</p>
            <BloccoSelezione key={p.id} id={p.id} />
            {p.primaDellaConsegna.length > 0 && (
              <aside aria-labelledby="prima-consegna" className="filetto mt-6 border-t pt-4">
                <h2 id="prima-consegna" className="etichetta !font-sans !font-medium">Prima della consegna</h2>
                {p.primaDellaConsegna.map((k) => (
                  <div key={k} className="mt-3 flex gap-3">
                    <Info size={20} strokeWidth={1.5} aria-hidden="true" className="mt-0.5 flex-none" />
                    <div>
                      <p>{avvisi[k].testo}</p>
                      {avvisi[k].link && (
                        <Link href={avvisi[k].link.indirizzo} className="link inline-flex min-h-target items-center">{avvisi[k].link.testo}</Link>
                      )}
                    </div>
                  </div>
                ))}
              </aside>
            )}
          </div>
        </div>

        {servizi.length > 0 && (
          <section aria-labelledby="servizi" className="pt-section">
            <h2 id="servizi" className="text-h2">Servizi compatibili</h2>
            <ServiziCompatibili prodotto={p.id} servizi={servizi} />
          </section>
        )}

        {gruppi.length > 0 && (
          <section aria-labelledby="specifiche" className="pt-section">
            <h2 id="specifiche" className="text-h2">Specifiche</h2>
            {gruppi.map((g) => (
              <div key={g.gruppo} className="mt-8">
                <h3 className="etichetta !font-sans !font-medium">{g.gruppo}</h3>
                <dl className="mt-2">
                  {g.righe.map((r) => (
                    <div key={r.voce} className="filetto grid min-h-12 grid-cols-[2fr_3fr] items-center gap-x-gutter border-b py-3 desktop:grid-cols-12">
                      <dt className="text-small font-medium text-muted desktop:col-span-4">{r.voce}</dt>
                      <dd className="tabular min-w-0 [overflow-wrap:anywhere] desktop:col-span-8">{r.valore}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </section>
        )}
      </div>
    </>
  );
}
