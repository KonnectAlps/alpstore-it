import type { Metadata } from 'next';
import { contenuti, ambito, immagineArticolo } from '@/lib/contenuti';
import { ElencoArticoli } from '@/components/articoli/ElencoArticoli';

export const metadata: Metadata = {
  title: 'Guide e articoli su IP statico, IoT e 5G · AlpStore',
  description: 'Guide pratiche e approfondimenti di AlpStore su linee IoT, 5G, IP statico e DNS per imprese ed enti pubblici.',
};

export default function Pagina() {
  const voci = contenuti().articoli.map((a) => {
    const { nome, colore } = ambito(a.ambito);
    return {
      slug: a.slug, titolo: a.titolo, estratto: a.estratto, categoria: a.categoria, data: a.data, dataIso: a.dataIso,
      chip: { nome, colore }, immagine: immagineArticolo(a.copertina),
    };
  });
  return (
    <div className="contenitore pb-section pt-section-tight desktop:pt-section">
      <div className="grid gap-4 desktop:grid-cols-12 desktop:items-center desktop:gap-x-gutter">
        <h1 className="text-h1 desktop:col-span-7">Guide e articoli</h1>
        <p className="max-w-[62ch] desktop:col-span-5">Guide pratiche e approfondimenti su linee, apparati e servizi: che cosa sapere prima di scegliere, installare o collegare un impianto.</p>
      </div>
      <ElencoArticoli voci={voci} />
    </div>
  );
}
