'use client';
// Calcolatore dei consumi: facoltativo, solo nei casi di connettività. Sono stime, e lo dicono.
import { Freccia } from '../ui/Freccia';
import type { RigaCalcolatore } from '@/lib/contenuti/tipi';
import { QUANTITA_MASSIMA, TESTI_SUGGERIMENTO, type Stima, numeroItaliano, stima, stimaTesto } from '@/lib/configuratore/calcolatore';
import { TitoloPasso } from './parti';

const letta = (testo: string | undefined) => {
  if (!testo?.trim()) return 0;
  const n = Number(testo);
  return Number.isInteger(n) && n >= 0 && n <= QUANTITA_MASSIMA ? n : null;
};

export function Calcolatore({ righe, valori, cambia, usa, indietro }: {
  righe: RigaCalcolatore[]; valori: Record<string, string>; cambia: (v: Record<string, string>) => void;
  /** Assente quando non c'è ancora una soluzione a cui tornare. */
  usa?: (s: Stima) => void;
  indietro: () => void;
}) {
  const esito = stima(righe, Object.fromEntries(righe.map((r) => [r.id, letta(valori[r.id]) ?? 0])));
  return (
    <div className="grid gap-x-gutter gap-y-8 desktop:grid-cols-12 desktop:items-start">
      <div className="desktop:col-span-7">
        <TitoloPasso>Stima il traffico</TitoloPasso>
        <p className="mt-3 max-w-[70ch]">Indica quanti apparati di ogni tipo sono collegati: si stimano i GB al mese e si suggerisce la linea. Sono stime, non misure.</p>
        <ul className="filetto mt-6 border-t">
          {righe.map((r) => {
            const errore = letta(valori[r.id]) === null;
            return (
              <li key={r.id} className="filetto border-b py-3">
                <div className="flex flex-col gap-2 tablet:flex-row tablet:items-center tablet:gap-6">
                  <label htmlFor={`calcolo-${r.id}`} className="min-w-0 flex-1">
                    <span className="block font-semibold">{r.etichetta}</span>
                    <span className="tabular block text-small text-muted">circa {numeroItaliano(r.gbAlMese)} GB al mese {r.genere}</span>
                  </label>
                  <div className="flex items-center gap-2 text-small">
                    <span aria-hidden="true">Quantità</span>
                    <input id={`calcolo-${r.id}`} type="number" inputMode="numeric" min={0} max={QUANTITA_MASSIMA} className="campo tabular w-[96px]"
                      value={valori[r.id] ?? ''} aria-invalid={errore || undefined} aria-describedby={errore ? `errore-calcolo-${r.id}` : undefined}
                      onChange={(e) => cambia({ ...valori, [r.id]: e.target.value })} />
                  </div>
                </div>
                {errore && <p id={`errore-calcolo-${r.id}`} className="mt-2 text-small text-state-error-text">Inserisci un numero intero tra 0 e {QUANTITA_MASSIMA}.</p>}
              </li>
            );
          })}
        </ul>
      </div>
      <div className="desktop:sticky desktop:top-24 desktop:col-span-5">
        <div className="su-grigio rounded-tile bg-surface-light p-6">
          {/* Il risultato si annuncia mentre si scrive. */}
          <div role="status" aria-atomic="true">
            {esito ? (
              <>
                <p className="tabular font-semibold">{stimaTesto(esito.apparati)}</p>
                <p className="mt-2 flex flex-wrap items-baseline gap-x-3">
                  <span className="tabular font-display text-h2 font-bold leading-tight">{numeroItaliano(esito.gb)}</span>
                  <span>GB al mese</span>
                </p>
                <p className="mt-3">{TESTI_SUGGERIMENTO[esito.suggerimento]}</p>
              </>
            ) : <p className="tabular font-semibold">{stimaTesto(0)}</p>}
          </div>
          <p className="mt-3 text-small text-muted">Sono stime: nel progetto si verificano insieme. I consumi reali dipendono da impianto e uso.</p>
          <div className="mt-6 flex flex-col items-start gap-3">
            {usa && esito && <button type="button" className="btn btn-primario" onClick={() => usa(esito)}>Usa questa stima<Freccia /></button>}
            <button type="button" className="btn btn-bordo btn-sm" onClick={indietro}>Indietro</button>
          </div>
        </div>
      </div>
    </div>
  );
}
