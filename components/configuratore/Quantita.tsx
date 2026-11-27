'use client';
// Passo 2: una sola domanda, con l'unità del caso. La fascia dà i limiti, il numero esatto è sempre richiesto.
import { useState } from 'react';
import { Freccia } from '../ui/Freccia';
import type { CasoDati } from '@/lib/configuratore/tipi';
import { LinkInRiga, Nota, TitoloPasso } from './parti';
import { type Fascia, type Stato, LIMITI, quantitaDi } from './stato';

const FASCE: { id: Fascia; titolo: string; aiuto: string }[] = [
  { id: '1-5', titolo: '1–5', aiuto: 'Soluzione composta' },
  { id: '6-20', titolo: '6–20', aiuto: 'Soluzione composta' },
  { id: '21-50', titolo: '21–50', aiuto: 'Soluzione composta' },
  { id: 'oltre', titolo: '50+', aiuto: 'Da valutare' },
  { id: 'non-so', titolo: 'Non so', aiuto: 'Si conta insieme' },
];

export function Quantita({ caso, stato, aggiorna, continua, indietro, apriCalcolatore }: {
  caso: CasoDati; stato: Stato; aggiorna: (m: Partial<Stato>) => void;
  continua: () => void; indietro: () => void; apriCalcolatore: () => void;
}) {
  const [tentato, setTentato] = useState(false);
  const { fascia } = stato;
  const limiti = fascia && fascia !== 'oltre' && fascia !== 'non-so' ? LIMITI[fascia] : null;
  const oltre = fascia === 'oltre';
  const errore = tentato && limiti !== null && quantitaDi(stato) === null;
  const invia = (e: React.FormEvent) => {
    e.preventDefault();
    if (quantitaDi(stato) === null) { setTentato(true); document.getElementById('numero-esatto')?.focus(); return; }
    continua();
  };
  return (
    <form noValidate onSubmit={invia}>
      <TitoloPasso>{caso.domanda}</TitoloPasso>
      <p id="testo-quantita" className="mt-3 max-w-[70ch]">Indica un numero esatto: la fascia serve solo a darne i limiti. Se non si conosce, scegli «Non so» e si conta insieme.</p>

      <fieldset className="mt-8">
        <legend className="sr-only">{caso.domanda} Fascia</legend>
        <div className="grid grid-cols-2 gap-tile tablet:grid-cols-5 desktop:gap-gutter">
          {FASCE.map((f) => (
            <label key={f.id} className="fascia">
              <input type="radio" name="fascia" value={f.id} className="sr-only" checked={fascia === f.id}
                onChange={() => { setTentato(false); aggiorna({ fascia: f.id }); }} />
              <span className="tabular text-lead font-semibold">{f.titolo}</span>
              <span className="text-small">{f.aiuto}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {(limiti || oltre) && (
        <div className="mt-8">
          <label htmlFor="numero-esatto" className="block text-small font-semibold">Numero esatto</label>
          <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-2">
            <input id="numero-esatto" type="number" inputMode="numeric" className="campo tabular w-[120px] disabled:cursor-not-allowed disabled:opacity-50"
              min={limiti?.[0]} max={limiti?.[1]} disabled={oltre} value={oltre ? '' : stato.numero}
              aria-invalid={errore || undefined} aria-describedby={oltre ? 'avviso-oltre' : errore ? 'errore-numero' : 'aiuto-numero'}
              onChange={(e) => aggiorna({ numero: e.target.value })} />
            {limiti && <p id="aiuto-numero" className="text-small text-muted">Da {limiti[0]} a {limiti[1]}</p>}
          </div>
          {errore && limiti && <p id="errore-numero" role="alert" className="mt-2 text-small text-state-error-text">Inserisci un numero intero tra {limiti[0]} e {limiti[1]}.</p>}
          {oltre && <Nota className="mt-4"><p id="avviso-oltre" className="max-w-[62ch]">Oltre 50 la soluzione non si compone qui: entra nella selezione come voce da valutare con un tecnico.</p></Nota>}
        </div>
      )}

      {fascia === 'non-so' && (
        <div className="su-grigio mt-8 max-w-[860px] rounded-tile bg-surface-light p-6">
          <h3 className="text-h5">Contiamo insieme</h3>
          <p className="mt-3">
            <LinkInRiga href="/contatti/">Scrivici</LinkInRiga>: si parte da dove si trovano gli apparati e si contano i punti da collegare.
            {caso.calcolatore && (
              <> Per la connettività c&apos;è anche il <button type="button" className="link" onClick={apriCalcolatore}>calcolatore</button>.</>
            )}
          </p>
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-3">
        {fascia && fascia !== 'non-so' && <button type="submit" className="btn btn-primario">Continua<Freccia /></button>}
        <button type="button" className="btn btn-bordo" onClick={indietro}>Indietro</button>
      </div>
    </form>
  );
}
