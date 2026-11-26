'use client';
import { useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { Prodotto } from '@/lib/contenuti/tipi';

type Gruppo = Prodotto['specifiche'][number];

/** Fino a questo numero di righe le specifiche stanno aperte: chiuderle non farebbe risparmiare spazio. */
const RIGHE_SEMPRE_APERTE = 8;

function Righe({ gruppo }: { gruppo: Gruppo }) {
  return (
    <dl>
      {gruppo.righe.map((r) => (
        <div key={r.voce} className="filetto grid grid-cols-[2fr_3fr] items-baseline gap-x-gutter border-t py-2">
          <dt className="text-small font-medium text-muted">{r.voce}</dt>
          <dd className="tabular min-w-0 text-small [overflow-wrap:anywhere]">{r.valore}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Un gruppo per ogni voce apribile. Il testo è sempre nella pagina, anche da chiuso. */
export function Specifiche({ gruppi }: { gruppi: Gruppo[] }) {
  const contenitore = useRef<HTMLDivElement>(null);
  const [tutteAperte, setTutteAperte] = useState(false);
  const elenco = () => [...(contenitore.current?.querySelectorAll('details') ?? [])];
  const quante = gruppi.reduce((t, g) => t + g.righe.length, 0);
  const sempreAperte = quante <= RIGHE_SEMPRE_APERTE || gruppi.length === 1;
  // Due colonne da desktop: si legge tutta la prima e poi la seconda, e aprire un gruppo sposta solo la sua colonna.
  const meta = Math.ceil(gruppi.length / 2);
  const colonne = [gruppi.slice(0, meta), gruppi.slice(meta)].filter((c) => c.length);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-gutter gap-y-2">
        <h2 id="specifiche" className="text-h3">Specifiche</h2>
        {!sempreAperte && (
          <button type="button" className="btn btn-ghost btn-filo-fine !h-11"
            onClick={() => elenco().forEach((d) => { d.open = !tutteAperte; })}>
            {tutteAperte ? 'Chiudi tutto' : 'Apri tutto'}
          </button>
        )}
      </div>
      <div ref={contenitore} className="mt-6 grid items-start gap-x-gutter desktop:grid-cols-2">
        {colonne.map((colonna, i) => (
          <div key={i} className={`filetto min-w-0 border-t ${i > 0 ? 'max-desktop:border-t-0' : ''}`}>
            {colonna.map((g) => sempreAperte ? (
              <div key={g.gruppo} className="filetto border-b pb-1">
                <h3 className="etichetta flex min-h-12 items-center !font-sans !font-medium">{g.gruppo}</h3>
                <Righe gruppo={g} />
              </div>
            ) : (
              <details key={g.gruppo} className="apribile filetto border-b"
                onToggle={() => setTutteAperte(elenco().every((d) => d.open))}>
                <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-4 py-2">
                  <h3 className="etichetta !font-sans !font-medium">{g.gruppo}</h3>
                  <ChevronDown size={20} strokeWidth={1.5} aria-hidden="true" className="segno flex-none" />
                </summary>
                <div className="pb-3"><Righe gruppo={g} /></div>
              </details>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
