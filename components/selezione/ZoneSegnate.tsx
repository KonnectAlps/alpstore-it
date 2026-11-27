'use client';
// Zone della pianta segnate nel configuratore: partono con la richiesta.
import { useEffect, useRef, useState } from 'react';
import type { Riepilogo } from '@/lib/selezione/riepilogo';
import { type ZonaSegnata, segnaZone, togliZone } from '@/lib/selezione/logica';
import { useSelezione, modifica } from '@/lib/selezione/store';
import { pezziTesto } from '@/lib/formato';

/** `modificabili`: le zone di un caso si possono togliere, con «Annulla» in linea. */
export function ZoneSegnate({ zone, className = '', modificabili = false }: { zone: Riepilogo['zone']; className?: string; modificabili?: boolean }) {
  const { selezione } = useSelezione();
  const [tolte, setTolte] = useState<{ caso: string; nome: string; zone: ZonaSegnata[] } | null>(null);
  const annulla = useRef<HTMLButtonElement>(null);
  const sezione = useRef<HTMLDivElement>(null);
  const mostraAnnulla = tolte && !zone.some((g) => g.caso === tolte.caso) && selezione.voci.length > 0;
  useEffect(() => { if (mostraAnnulla) annulla.current?.focus(); }, [mostraAnnulla]);
  if (!zone.length && !mostraAnnulla) return null;
  return (
    <div ref={sezione} className={className} tabIndex={-1}>
      {zone.map((g) => (
        <div key={g.caso} className="filetto border-b py-3">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <p className="font-semibold">Zone segnate · {g.nome}</p>
            {modificabili && (
              <button type="button" className="btn btn-bordo btn-sm" onClick={() => {
                setTolte({ caso: g.caso, nome: g.nome, zone: selezione.zone.filter((z) => z.caso === g.caso) });
                modifica((s) => togliZone(s, g.caso), () => `Zone segnate per ${g.nome} rimosse.`);
              }}>
                Rimuovi<span className="sr-only"> le zone segnate per {g.nome}</span>
              </button>
            )}
          </div>
          <ul className="mt-1 text-small text-muted">
            {g.righe.map((r) => <li key={r.nome} className="tabular">{r.nome}: {pezziTesto(r.pezzi)}</li>)}
          </ul>
        </div>
      ))}
      {mostraAnnulla && (
        <div className="filetto flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b py-3">
          <p className="text-small">Zone segnate per {tolte.nome} rimosse.</p>
          <button ref={annulla} type="button" className="btn btn-bordo btn-sm" onClick={() => {
            const { caso, zone: prima } = tolte;
            setTolte(null);
            modifica((s) => segnaZone(s, caso, prima), () => 'Zone ripristinate.');
            requestAnimationFrame(() => sezione.current?.focus());
          }}>Annulla</button>
        </div>
      )}
    </div>
  );
}
