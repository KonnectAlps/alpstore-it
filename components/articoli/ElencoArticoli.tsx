'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Chip } from '@/components/ui/ChipAmbito';
import { Freccia } from '@/components/ui/Freccia';
import { ImmagineProdotto } from '@/components/ui/ImmagineProdotto';
import { DATA_MANCANTE } from '@/lib/data-articolo';
import type { Immagine } from '@/lib/contenuti';
import type { Colore } from '@/lib/contenuti/tipi';

export interface VoceArticolo {
  slug: string; titolo: string; estratto: string; categoria: 'guide' | 'approfondimenti';
  data: string | null; dataIso: string | null; chip: { nome: string; colore: Colore }; immagine: Immagine | null;
}

const NOMI = { guide: 'Guide', approfondimenti: 'Approfondimenti' } as const;

export function ElencoArticoli({ voci }: { voci: VoceArticolo[] }) {
  const [scelta, setScelta] = useState<'' | VoceArticolo['categoria']>('');
  // Si mostrano solo le categorie che hanno almeno un articolo.
  const categorie = (Object.keys(NOMI) as VoceArticolo['categoria'][]).filter((c) => voci.some((v) => v.categoria === c));
  const visibili = voci.filter((v) => !scelta || v.categoria === scelta);
  return (
    <>
      <div className="filetto mt-10 border-b pb-4 desktop:mt-20">
        <div role="group" aria-label="Categorie" className="flex flex-wrap gap-2">
          {(['', ...categorie] as const).map((c) => (
            <button key={c || 'tutti'} type="button" className="scelta" aria-pressed={scelta === c} onClick={() => setScelta(c)}>
              {c ? NOMI[c] : 'Tutti'}
            </button>
          ))}
        </div>
      </div>
      <p role="status" className="sr-only">{visibili.length === 1 ? '1 articolo' : `${visibili.length} articoli`}</p>
      <ul className="mt-10 grid gap-tile tablet:grid-cols-2 desktop:grid-cols-3">
        {visibili.map((v) => (
          <li key={v.slug} className="su-grigio flex flex-col rounded-tile bg-surface-light p-4">
            <ImmagineProdotto immagine={v.immagine} className="aspect-video rounded-card"
              dimensioni="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw" />
            <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
              <Chip colore={v.chip.colore}>{v.chip.nome}</Chip>
              <span className="tabular text-small text-muted">
                {v.data ? <time dateTime={v.dataIso!}>{v.data}</time> : DATA_MANCANTE}
              </span>
            </p>
            <h2 className="mt-4 text-h5">{v.titolo}</h2>
            <p className="mt-3">{v.estratto}</p>
            <div className="filetto mt-auto pt-5">
              <div className="filetto border-t pt-4">
                <Link href={`/articoli/${v.slug}/`} className="btn btn-bordo btn-sm w-fit">
                  {v.categoria === 'guide' ? 'Leggi la guida' : 'Leggi l’articolo'}<span className="sr-only">: {v.titolo}</span><Freccia />
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
