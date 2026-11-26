'use client';
import { useRef, useState } from 'react';
import { ArrowUpDown, ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import { Freccia } from '../ui/Freccia';
import { type Filtri, type Disposizione, NESSUNO, DISPOSIZIONI, filtriAttivi, applica } from './filtri';
import type { Scheda } from './tipi';

export interface Opzioni { marche: string[]; tipi: string[]; servizi: { id: string; nome: string }[] }

function Marche({ marche, scelta, cambia }: { marche: string[]; scelta: string; cambia: (m: string) => void }) {
  return (
    <>
      {['', ...marche].map((m) => (
        <button key={m || 'tutte'} type="button" aria-pressed={scelta === m} className="scelta" onClick={() => cambia(m)}>
          {m || 'Tutte'}
        </button>
      ))}
    </>
  );
}

function Tendina({ etichetta, valore, voci, cambia, className = '' }:
  { etichetta: string; valore: string; voci: [string, string][]; cambia: (v: string) => void; className?: string }) {
  return (
    <label className={`tendina ${className}`}>
      <span className="sr-only">{etichetta}</span>
      <select value={valore} onChange={(e) => cambia(e.target.value)}>
        {voci.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </select>
      <ChevronDown size={16} strokeWidth={1.5} aria-hidden="true" />
    </label>
  );
}

export function BarraFiltri({ filtri, opzioni, schede, quanti, cambia }:
  { filtri: Filtri; opzioni: Opzioni; schede: Scheda[]; quanti: number; cambia: (f: Filtri) => void }) {
  const vociTipo: [string, string][] = [['', 'Tipo: tutti'], ...opzioni.tipi.map((t): [string, string] => [t, t])];
  const vociServizio: [string, string][] = [['', 'Compatibile con: tutti'], ...opzioni.servizi.map((s): [string, string] => [s.id, s.nome])];
  const disponi = (v: string) => cambia({ ...filtri, disponi: v as Disposizione });

  return (
    <div>
      {/* Tablet e desktop: filtri in riga */}
      <div className="hidden flex-wrap items-center gap-3 tablet:flex">
        <div role="group" aria-label="Filtra per marca" className="flex flex-wrap gap-3">
          <Marche marche={opzioni.marche} scelta={filtri.marca} cambia={(marca) => cambia({ ...filtri, marca })} />
        </div>
        <div className="flex w-full gap-3 large:w-auto large:flex-1">
          <Tendina etichetta="Tipo di prodotto" className="flex-1 large:w-[200px] large:flex-none" valore={filtri.tipo} voci={vociTipo} cambia={(tipo) => cambia({ ...filtri, tipo })} />
          <Tendina etichetta="Compatibile con un servizio" className="flex-1 large:w-[240px] large:flex-none" valore={filtri.servizio} voci={vociServizio} cambia={(servizio) => cambia({ ...filtri, servizio })} />
          <Tendina etichetta="Disponi per" className="flex-1 large:ml-auto large:w-[240px] large:flex-none" valore={filtri.disponi} voci={DISPOSIZIONI} cambia={disponi} />
        </div>
      </div>

      {/* Mobile: «Filtri» apre il pannello a pieno schermo */}
      <div className="grid grid-cols-2 gap-3 tablet:hidden">
        <PannelloFiltri filtri={filtri} opzioni={opzioni} schede={schede} cambia={cambia} />
        <label className="relative flex h-11 items-center justify-center gap-2 rounded-field border border-field font-medium has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink">
          <ArrowUpDown size={18} strokeWidth={1.5} aria-hidden="true" />
          Disponi per
          <select value={filtri.disponi} onChange={(e) => disponi(e.target.value)} className="absolute inset-0 cursor-pointer opacity-0">
            {DISPOSIZIONI.map(([v, t]) => <option key={v} value={v}>{v ? t : 'Come nel catalogo'}</option>)}
          </select>
        </label>
      </div>

      <div className="mt-3 flex items-center justify-between gap-4">
        <p role="status" className="tabular text-muted">{quanti === 1 ? '1 prodotto' : `${quanti} prodotti`}</p>
        <button type="button" className="btn btn-bordo btn-sm" disabled={!filtriAttivi(filtri)} onClick={() => cambia(NESSUNO)}>
          Azzera<span className="sr-only"> i filtri</span>
        </button>
      </div>
    </div>
  );
}

const TIPI_IN_VISTA = 5;

function PannelloFiltri({ filtri, opzioni, schede, cambia }: { filtri: Filtri; opzioni: Opzioni; schede: Scheda[]; cambia: (f: Filtri) => void }) {
  const finestra = useRef<HTMLDialogElement>(null);
  const [bozza, setBozza] = useState(filtri);
  const [tuttiITipi, setTutti] = useState(false);
  const quanti = applica(schede, bozza).length;
  const apri = () => { setBozza(filtri); setTutti(opzioni.tipi.indexOf(filtri.tipo) >= TIPI_IN_VISTA); finestra.current?.showModal(); };
  const chiudi = () => finestra.current?.close();

  const scelte = (nome: string, valore: string, voci: [string, string][], imposta: (v: string) => void) => (
    <ul>
      {voci.map(([v, t]) => (
        <li key={v} className="filetto border-b">
          <label className="flex min-h-11 cursor-pointer items-center gap-3 py-2">
            <input type="radio" name={nome} checked={valore === v} onChange={() => imposta(v)} className="size-5 flex-none accent-[var(--color-ink)]" />
            {t}
          </label>
        </li>
      ))}
    </ul>
  );
  const gruppo = 'filetto border-b';
  const titolo = 'flex min-h-14 cursor-pointer list-none items-center justify-between font-semibold [&::-webkit-details-marker]:hidden';

  return (
    <>
      <button type="button" onClick={apri} aria-haspopup="dialog" className="flex h-11 items-center justify-center gap-2 rounded-field border border-field font-medium">
        <SlidersHorizontal size={18} strokeWidth={1.5} aria-hidden="true" />Filtri
      </button>
      <dialog ref={finestra} aria-labelledby="titolo-filtri" className="m-0 h-dvh max-h-none w-screen max-w-none bg-paper p-0 text-ink open:flex open:flex-col">
        <div className="filetto flex h-16 flex-none items-center justify-between border-b px-6">
          <h2 id="titolo-filtri" className="text-h5">Filtri</h2>
          <button type="button" onClick={chiudi} className="flex size-11 items-center justify-center rounded-field bg-surface-light">
            <X size={24} strokeWidth={1.5} aria-hidden="true" /><span className="sr-only">Chiudi i filtri</span>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 pb-6">
          <fieldset className="py-4">
            <legend className="etichetta pt-4">Marca</legend>
            <div className="mt-3 flex flex-wrap gap-3">
              <Marche marche={opzioni.marche} scelta={bozza.marca} cambia={(marca) => setBozza({ ...bozza, marca })} />
            </div>
          </fieldset>
          <details open className={`${gruppo} border-t`}>
            <summary className={titolo}>Tipo di prodotto<ChevronDown size={20} strokeWidth={1.5} aria-hidden="true" /></summary>
            {scelte('tipo', bozza.tipo, [['', 'Tutti i tipi'], ...opzioni.tipi.slice(0, tuttiITipi ? undefined : TIPI_IN_VISTA).map((t): [string, string] => [t, t])],
              (tipo) => setBozza({ ...bozza, tipo }))}
            {!tuttiITipi && opzioni.tipi.length > TIPI_IN_VISTA && (
              <button type="button" className="btn btn-bordo btn-sm my-2" onClick={() => setTutti(true)}>Mostra tutti i tipi ({opzioni.tipi.length})</button>
            )}
          </details>
          <details className={gruppo}>
            <summary className={titolo}>Compatibile con<ChevronDown size={20} strokeWidth={1.5} aria-hidden="true" /></summary>
            {scelte('servizio', bozza.servizio, [['', 'Tutti i servizi'], ...opzioni.servizi.map((s): [string, string] => [s.id, s.nome])],
              (servizio) => setBozza({ ...bozza, servizio }))}
          </details>
          <details className={gruppo}>
            <summary className={titolo}>Disponi per<ChevronDown size={20} strokeWidth={1.5} aria-hidden="true" /></summary>
            {scelte('disponi', bozza.disponi, DISPOSIZIONI.map(([v, t]): [string, string] => [v, v ? t : 'Come nel catalogo']),
              (v) => setBozza({ ...bozza, disponi: v as Disposizione }))}
          </details>
        </div>
        <div className="filetto flex flex-none items-center justify-between gap-3 border-t px-6 py-3 max-[389px]:px-4">
          <button type="button" className="btn btn-bordo btn-sm" onClick={() => setBozza(NESSUNO)}>Azzera</button>
          <button type="button" className="btn btn-primario min-w-0 max-w-[300px] flex-1 max-[389px]:text-[1rem]" onClick={() => { cambia(bozza); chiudi(); }}>
            {quanti === 1 ? 'Mostra 1 prodotto' : `Mostra ${quanti} prodotti`}
            <Freccia />
          </button>
        </div>
      </dialog>
    </>
  );
}
