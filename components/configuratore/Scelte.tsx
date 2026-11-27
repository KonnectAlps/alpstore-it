'use client';
// Ingresso e passo 1: i due percorsi, i casi d'uso e le famiglie del percorso «da zero».
import Link from 'next/link';
import { useRef, useState } from 'react';
import { ArrowRight, MoreHorizontal } from 'lucide-react';
import { Freccia } from '../ui/Freccia';
import { Chip } from '../ui/ChipAmbito';
import type { DatiConfiguratore } from '@/lib/configuratore/tipi';
import { PEZZI_MASSIMI } from '@/lib/selezione/logica';
import { Nota, TitoloPasso } from './parti';
import type { Stato } from './stato';

const PERCORSI = [
  { percorso: 'caso', titolo: "Parti da un caso d'uso", testo: 'Scegli la situazione più vicina e indica quanti punti servono. Il configuratore compone apparati e servizi da rivedere nella selezione, prima di inviare la richiesta.' },
  { percorso: 'zero', titolo: 'Indica che cosa serve', testo: 'Spunta le famiglie di prodotti che servono, per esempio router, telecamere o sensori, e indica quanti pezzi per ciascuna. Il configuratore compone il resto.' },
] as const;

const riquadro = 'su-grigio area-link relative flex flex-col items-start rounded-tile bg-surface-light p-6';

export function Ingresso({ scegli }: { scegli: (percorso: 'caso' | 'zero') => void }) {
  return (
    <>
      <ul className="grid gap-tile desktop:grid-cols-2">
        {PERCORSI.map((p) => (
          <li key={p.percorso} className={`${riquadro} min-h-[220px] tablet:p-8`}>
            <h2 className="text-h4">
              <button type="button" className="copri text-left" onClick={() => scegli(p.percorso)}>{p.titolo}</button>
            </h2>
            <p className="mt-3 max-w-[62ch]">{p.testo}</p>
            <ArrowRight size={24} strokeWidth={1.5} aria-hidden="true" className="freccia mt-auto self-end" />
          </li>
        ))}
      </ul>
      <Nota className="mt-8"><p className="max-w-[56ch]">La soluzione entra nella selezione voce per voce. Ciò che non è a catalogo resta da valutare con un tecnico.</p></Nota>
    </>
  );
}

export function SceltaCaso({ dati, scegli }: { dati: DatiConfiguratore; scegli: (caso: string) => void }) {
  const { casoDiverso } = dati;
  return (
    <>
      <TitoloPasso>Scegli il caso più vicino</TitoloPasso>
      <p className="mt-3 max-w-[70ch]">Scegli la situazione più vicina alla propria. Dopo si indica quanti punti servono; il resto lo compone il configuratore.</p>
      <ul className="mt-8 grid gap-tile tablet:grid-cols-2 desktop:grid-cols-4">
        {dati.casi.map((c) => (
          <li key={c.id} className={riquadro}>
            <Chip colore={c.colore}>{c.chip}</Chip>
            <h3 className="mt-4 text-h5">
              <button type="button" className="copri text-left" onClick={() => scegli(c.id)}>{c.titolo}</button>
            </h3>
            <p className="mt-2">{c.testo}</p>
            <ArrowRight size={24} strokeWidth={1.5} aria-hidden="true" className="freccia mt-auto self-end" />
          </li>
        ))}
        <li className={riquadro}>
          <span className="flex min-h-7 items-center gap-2 text-small font-medium"><MoreHorizontal size={20} strokeWidth={1.5} aria-hidden="true" />{casoDiverso.chip}</span>
          <h3 className="mt-4 text-h5"><Link href="/contatti/" className="copri">{casoDiverso.titolo}</Link></h3>
          <p className="mt-2">{casoDiverso.testo}</p>
          <ArrowRight size={24} strokeWidth={1.5} aria-hidden="true" className="freccia mt-auto self-end" />
        </li>
      </ul>
    </>
  );
}

export function Famiglie({ dati, stato, aggiorna, continua, indietro }: {
  dati: DatiConfiguratore; stato: Stato; aggiorna: (m: Partial<Stato>) => void;
  continua: () => void; indietro: () => void;
}) {
  const [tentato, setTentato] = useState(false);
  const [avviso, setAvviso] = useState('');
  const elenco = useRef<HTMLUListElement>(null);
  const di = (id: string) => stato.famiglie[id] ?? { scelta: false, pezzi: '1' };
  const sbagliata = (id: string) => {
    const f = di(id); const n = Number(f.pezzi);
    return f.scelta && !(f.pezzi.trim() && Number.isInteger(n) && n >= 1 && n <= PEZZI_MASSIMI);
  };
  const cambia = (id: string, m: Partial<{ scelta: boolean; pezzi: string }>) => {
    setAvviso('');
    aggiorna({ famiglie: { ...stato.famiglie, [id]: { ...di(id), ...m } } });
  };
  const invia = (e: React.FormEvent) => {
    e.preventDefault();
    setTentato(true);
    if (!dati.famiglie.some((f) => di(f.id).scelta)) {
      setAvviso('Spunta le famiglie che servono e indica quanti pezzi per ciascuna.');
      elenco.current?.querySelector<HTMLInputElement>('input[type="checkbox"]')?.focus();
      return;
    }
    const prima = dati.famiglie.find((f) => sbagliata(f.id));
    if (prima) { document.getElementById(`quanti-${prima.id}`)?.focus(); return; }
    continua();
  };
  return (
    <form noValidate onSubmit={invia}>
      <div className="grid gap-x-gutter gap-y-8 desktop:grid-cols-12">
        <div className="desktop:col-span-7">
          <TitoloPasso>Che cosa serve?</TitoloPasso>
          <p className="mt-3 max-w-[70ch]">Spunta le famiglie che servono e indica quanti pezzi per ciascuna. Il configuratore propone i prodotti disponibili e segnala il resto.</p>
          <ul ref={elenco} className="filetto mt-6 border-t">
            {dati.famiglie.map((f) => {
              const errore = tentato && sbagliata(f.id);
              return (
                <li key={f.id} className="filetto border-b py-4">
                  <div className="flex flex-col gap-2 tablet:flex-row tablet:items-center tablet:gap-6">
                    <label className="flex min-h-target flex-1 cursor-pointer items-start gap-4">
                      <input type="checkbox" className="mt-0.5 size-5 flex-none accent-[var(--color-ink)]" checked={di(f.id).scelta}
                        onChange={(e) => cambia(f.id, { scelta: e.target.checked })} aria-describedby={`riga-${f.id}`} />
                      <span><span className="block font-semibold">{f.nome}</span><span id={`riga-${f.id}`} className="block text-small text-muted">{f.testo}</span></span>
                    </label>
                    <label className="flex items-center gap-2 pl-9 text-small tablet:pl-0">
                      <span>Quanti<span className="sr-only">: {f.nome}</span></span>
                      <input id={`quanti-${f.id}`} type="number" inputMode="numeric" min={1} max={PEZZI_MASSIMI} className="campo tabular w-[96px]"
                        value={di(f.id).pezzi} aria-invalid={errore || undefined} aria-describedby={errore ? `errore-${f.id}` : undefined}
                        // Scrivere una quantità spunta la famiglia.
                        onChange={(e) => cambia(f.id, { pezzi: e.target.value, scelta: true })} />
                    </label>
                  </div>
                  {errore && <p id={`errore-${f.id}`} className="mt-2 pl-9 text-small text-state-error-text">Inserisci un numero intero tra 1 e {PEZZI_MASSIMI}.</p>}
                </li>
              );
            })}
          </ul>
          <p role="alert" className="mt-3 text-small text-state-error-text empty:mt-0">{avviso}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button type="submit" className="btn btn-primario">Continua<Freccia /></button>
            <button type="button" className="btn btn-bordo" onClick={indietro}>Indietro</button>
          </div>
        </div>
        <Nota className="desktop:col-span-5 desktop:pt-24"><p>Il configuratore compone la soluzione con i prodotti disponibili. Il resto resta da valutare con un tecnico.</p></Nota>
      </div>
    </form>
  );
}
