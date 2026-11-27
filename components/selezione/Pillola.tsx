'use client';
// Pillola in basso a destra con il pannello della Selezione. Non è un modale.
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ListChecks, Info, TriangleAlert } from 'lucide-react';
import { Freccia } from '../ui/Freccia';
import { useCatalogo } from '../ContestoCatalogo';
import {
  useSelezione, togli, iniziaNuovaConPendente, annullaPendente, sostituisciConArrivo, tieniAttuale,
  annullaSostituzione, nuovaSelezione, chiudiRimozione,
} from '@/lib/selezione/store';
import { riepiloga, nomeRiga, prezzoRiga } from '@/lib/selezione/riepilogo';
import { giornoMese, vociTesto } from '@/lib/formato';
import { AvvisoRimozione } from './AvvisoRimozione';
import { ChipRiga, RigheSolaLettura } from './RigheSolaLettura';
import { Subtotali } from './Subtotali';
import { stampaDocumento } from './Documento';

const SENZA_PILLOLA = ['/selezione/', '/richiesta-inviata/'];

function Avviso({ children }: { children: React.ReactNode }) {
  return (
    <div className="su-grigio mt-3 flex gap-3 rounded-field bg-surface-light p-3">
      <Info size={20} strokeWidth={1.5} aria-hidden="true" className="mt-0.5 flex-none" />
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export function Pillola() {
  const percorso = usePathname() ?? '/';
  const catalogo = useCatalogo();
  const { selezione, rimozione, pendente, arrivo, precedente, apertura, annuncio, pronta } = useSelezione();
  const [aperto, setAperto] = useState(false);
  const pulsante = useRef<HTMLButtonElement>(null);
  const pannello = useRef<HTMLDivElement>(null);
  const aperturaVista = useRef(0);

  const r = riepiloga(selezione, catalogo);
  const inArrivo = arrivo ? riepiloga(arrivo, catalogo) : null;
  const inviata = selezione.inviata;
  const rimossaQui = rimozione?.origine === 'pannello';
  // Sulle pagine della Selezione la pillola non serve, a meno che ci sia una domanda in sospeso.
  const quiSiNasconde = SENZA_PILLOLA.some((p) => percorso.startsWith(p));
  const visibile = pronta && (Boolean(arrivo) || Boolean(pendente)
    || (!quiSiNasconde && (r.quanteVoci > 0 || Boolean(precedente) || (aperto && rimossaQui))));

  // Cambiando pagina il pannello si chiude e l'«Annulla» di una rimozione non resta in sospeso.
  useEffect(() => { setAperto(false); chiudiRimozione(); }, [percorso]);
  useEffect(() => { if (!visibile) setAperto(false); }, [visibile]);

  // Conflitto da link e aggiunta su selezione inviata: il pannello si apre da solo.
  // Questi effetti stanno dopo quello sul percorso: se arrivano insieme, vince l'apertura.
  useEffect(() => {
    if (apertura > aperturaVista.current) { aperturaVista.current = apertura; setAperto(true); }
  }, [apertura]);
  useEffect(() => { if (arrivo) setAperto(true); }, [arrivo]);

  useEffect(() => {
    if (!aperto) return;
    pannello.current?.focus({ preventScroll: true });
    const chiudi = (rimettiFocus: boolean) => { setAperto(false); annullaPendente(); if (rimettiFocus) pulsante.current?.focus(); };
    const tasto = (e: KeyboardEvent) => { if (e.key === 'Escape') chiudi(true); };
    const fuori = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!pannello.current?.contains(t) && !pulsante.current?.contains(t)) chiudi(false);
    };
    document.addEventListener('keydown', tasto);
    document.addEventListener('pointerdown', fuori);
    return () => { document.removeEventListener('keydown', tasto); document.removeEventListener('pointerdown', fuori); };
  }, [aperto, pendente]);

  // Quando cambia quello che il pannello mostra, il focus resta dentro il pannello.
  const alPannello = () => pannello.current?.focus({ preventScroll: true });
  const togliVoce = (chiave: string, nome: string) => { togli(chiave, 'pannello', `${nome} rimosso dalla selezione.`); alPannello(); };

  const data = inviata ? giornoMese(inviata) : '';
  const quante = r.quanteVoci;
  const stato = arrivo ? 'conflitto' : pendente ? 'pendente' : inviata ? 'inviata' : 'voci';
  const nomePulsante = arrivo ? "Il link contiene un'altra selezione. Apri per scegliere quale tenere."
    : inviata ? `Selezione inviata il ${data}. Apri il pannello.`
      : `Selezione: ${vociTesto(quante)}. Apri per rivederla.`;

  const elenco = (righe: typeof r.righe) => (righe.length > 5
    ? { className: 'mt-3 max-h-[360px] overflow-y-auto pr-2', tabIndex: 0, 'aria-label': 'Voci della selezione' }
    : { className: 'mt-3' });

  return (
    <div data-dietro-menu>
      <p className="sr-only" role="status">{annuncio}</p>
      {visibile && (
        <>
          <button ref={pulsante} type="button" onClick={() => { if (aperto) annullaPendente(); setAperto((a) => !a); }}
            aria-expanded={aperto} aria-controls="pannello-selezione" aria-label={nomePulsante}
            className={`flottante fixed bottom-[calc(16px+var(--barra,0px))] right-4 z-30 flex h-12 items-center gap-3 rounded-pill bg-paper pl-4 pr-3 font-semibold shadow-float ${arrivo || inviata ? 'min-w-[232px]' : 'min-w-[180px]'}`}>
            {arrivo ? <TriangleAlert size={20} strokeWidth={1.5} aria-hidden="true" /> : <ListChecks size={20} strokeWidth={1.5} aria-hidden="true" />}
            {!arrivo && inviata ? (
              <><span>Inviata</span><span className="tabular ml-auto pr-1 font-normal">il {data}</span></>
            ) : (
              <><span>Selezione</span><span className="tabular ml-auto flex h-7 min-w-7 items-center justify-center rounded-pill bg-ink px-2 text-small text-paper">{quante}</span></>
            )}
          </button>
          <div ref={pannello} id="pannello-selezione" hidden={!aperto} tabIndex={-1} role="region" aria-labelledby="titolo-pannello"
            className="flottante fixed bottom-[calc(76px+var(--barra,0px))] right-4 z-30 max-h-[calc(100dvh-160px-var(--barra,0px))] w-[546px] max-w-[calc(100vw-32px)] overflow-y-auto overscroll-contain rounded-card bg-paper p-6 shadow-float">
            <div className="flex items-baseline gap-3">
              <h2 id="titolo-pannello" className="text-h5">La selezione</h2>
              <span className="text-small text-muted">{vociTesto(quante)}</span>
            </div>

            {stato === 'conflitto' && inArrivo && (
              <>
                <Avviso><p>Il link contiene un&apos;altra selezione e nel browser ce n&apos;è già una: quale tenere?</p></Avviso>
                <div {...elenco(inArrivo.righe)}><RigheSolaLettura righe={inArrivo.righe} etichetta="Voci del link" /></div>
                <Subtotali riepilogo={inArrivo} className="mt-3" />
                <p className="mt-3 text-small">Prezzi del link aggiornati al {giornoMese(new Date().toISOString())}. Selezione attuale: {vociTesto(quante)}.</p>
                <div className="mt-6 flex flex-col items-start gap-3">
                  <button type="button" className="btn btn-primario" onClick={() => { sostituisciConArrivo(); alPannello(); }}>Sostituisci</button>
                  <button type="button" className="btn btn-bordo" onClick={() => { tieniAttuale(); alPannello(); }}>Tieni l&apos;attuale</button>
                </div>
              </>
            )}

            {stato === 'pendente' && (
              <>
                <Avviso><p>Selezione già inviata. Iniziarne una nuova?</p></Avviso>
                <div {...elenco(r.righe)}><RigheSolaLettura righe={r.righe} /></div>
                <div className="mt-6 flex flex-col items-start gap-3">
                  <button type="button" className="btn btn-bordo !whitespace-normal" onClick={() => { iniziaNuovaConPendente(); alPannello(); }}>{pendente?.conferma ?? 'Inizia una nuova con questo prodotto'}</button>
                  <button type="button" className="btn btn-bordo" onClick={() => { annullaPendente(); setAperto(false); pulsante.current?.focus(); }}>Annulla</button>
                </div>
              </>
            )}

            {stato === 'inviata' && (
              <>
                <Avviso><p>Richiesta inviata il {data}.</p></Avviso>
                <div {...elenco(r.righe)}><RigheSolaLettura righe={r.righe} /></div>
                <Subtotali riepilogo={r} className="mt-3" />
                <div className="mt-6 flex flex-col items-start gap-3 tablet:flex-row tablet:flex-wrap">
                  <button type="button" className="btn btn-bordo" onClick={stampaDocumento}>Scarica il documento</button>
                  <button type="button" className="btn btn-bordo" onClick={() => { nuovaSelezione(); setAperto(false); }}>Nuova selezione</button>
                </div>
              </>
            )}

            {stato === 'voci' && (
              <>
                {precedente && (
                  <div className="su-grigio mt-3 flex items-center gap-3 rounded-field bg-surface-light py-1 pl-3 pr-1 text-small">
                    <p className="py-2.5">Selezione sostituita.</p>
                    <button type="button" className="btn btn-bordo btn-sm ml-auto" onClick={() => { annullaSostituzione(); alPannello(); }}>Annulla</button>
                  </div>
                )}
                {rimossaQui && <AvvisoRimozione className="mt-3" />}
                <ul {...elenco(r.righe)}>
                  {r.righe.map((riga) => (
                    <li key={riga.chiave} className={`filetto border-b py-3 ${riga.genere === 'servizio' ? 'pl-4' : ''}`}>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <ChipRiga riga={riga} />
                        <p className="min-w-0 break-words font-semibold">{nomeRiga(riga)}</p>
                      </div>
                      <div className="mt-1 flex items-center gap-3 text-small">
                        <span className="tabular text-muted">
                          {riga.genere === 'prodotto' ? [riga.variante, `× ${riga.voce.pezzi}`].filter(Boolean).join(' · ')
                            : riga.genere === 'servizio' ? `× ${riga.pezzi}`
                              : riga.speciale.nota}
                        </span>
                        <span className="tabular ml-auto">{prezzoRiga(riga)}</span>
                        <button type="button" className="btn btn-bordo btn-sm" onClick={() => togliVoce(riga.chiave, nomeRiga(riga))}>
                          Rimuovi<span className="sr-only"> {nomeRiga(riga)}</span>
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
                {r.righe.length > 5 && <Link href="/selezione/" className="link inline-flex min-h-target items-center">Vedi tutte</Link>}
                {quante > 0 && (
                  <>
                    <Subtotali riepilogo={r} className="mt-3" />
                    {r.primaDellaConsegna > 0 && (
                      <p className="mt-3 flex items-center gap-2 text-small">
                        <Info size={18} strokeWidth={1.5} aria-hidden="true" className="flex-none" />
                        <Link href="/selezione/#prima-della-consegna" className="link inline-flex min-h-target items-center">
                          {r.primaDellaConsegna === 1 ? '1 voce richiede' : `${r.primaDellaConsegna} voci richiedono`} passaggi prima della consegna
                        </Link>
                      </p>
                    )}
                    {/* Resta in vista anche quando il pannello scorre. */}
                    <div className="sticky -bottom-6 -mx-6 -mb-6 bg-[inherit] px-6 pb-6 pt-4">
                      <Link href="/selezione/" className="btn btn-primario !flex w-fit">Rivedi e invia<Freccia /></Link>
                    </div>
                  </>
                )}
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}
