'use client';
// Passo 3: che cosa serve, i servizi, quello che resta da valutare, la pianta facoltativa e il riepilogo.
// La soluzione entra intera nella selezione; le voci si tolgono là.
import { useEffect, useRef } from 'react';
import { Calculator, ChevronDown, CircleHelp, MapPin } from 'lucide-react';
import { Freccia } from '../ui/Freccia';
import { Chip } from '../ui/ChipAmbito';
import { useCatalogo } from '../ContestoCatalogo';
import type { CasoDati, DatiConfiguratore } from '@/lib/configuratore/tipi';
import { type Soluzione as DatiSoluzione, aggiungiSoluzione, cambiaServizio } from '@/lib/configuratore/soluzione';
import { numeroItaliano, stimaTesto } from '@/lib/configuratore/calcolatore';
import { PEZZI_MASSIMI, vuota } from '@/lib/selezione/logica';
import { type Riepilogo, nomeRiga, notaEscluse, prezzoRiga, riepiloga } from '@/lib/selezione/riepilogo';
import { euro, prezzoCard, vociTesto } from '@/lib/formato';
import { CampoNumero, LinkInRiga, Nota, TitoloPasso } from './parti';
import type { Stato } from './stato';

function Pianta({ caso, stato, aggiorna, totale }: {
  caso: CasoDati; stato: Stato; aggiorna: (m: Partial<Stato>) => void; totale: number;
}) {
  const segni = caso.zone.reduce((t, z) => t + (stato.zone[z.id] ?? 0), 0);
  const aperta = stato.piantaAperta;
  return (
    <section className="filetto mt-6 border-b py-3">
      <h3 className="nome-prodotto !text-body">
        <button type="button" aria-expanded={aperta} aria-controls="pianta" className="flex min-h-target w-full items-center gap-3 text-left font-semibold"
          onClick={() => aggiorna({ piantaAperta: !aperta })}>
          <MapPin size={20} strokeWidth={1.5} aria-hidden="true" className="flex-none" />
          <span className="flex-1">Segna dove servono</span>
          <ChevronDown size={20} strokeWidth={1.5} aria-hidden="true" className={`flex-none ${aperta ? 'rotate-180' : ''}`} />
        </button>
      </h3>
      {!aperta && <p className="pl-8 text-small text-muted">Facoltativo: le zone partono con la richiesta.</p>}
      <div id="pianta" hidden={!aperta} className="pl-8">
        <p className="text-small text-muted">Indica per ogni zona quanti apparati vanno posizionati.</p>
        <ul className="mt-2">
          {caso.zone.map((z) => (
            <li key={z.id} className="filetto flex items-center justify-between gap-4 border-t py-3">
              <label htmlFor={`zona-${z.id}`}>{z.nome}</label>
              <CampoNumero id={`zona-${z.id}`} valore={stato.zone[z.id] ?? 0} min={0} max={PEZZI_MASSIMI} etichetta={`Apparati in: ${z.nome}`}
                cambia={(n) => aggiorna({ zone: { ...stato.zone, [z.id]: n } })} />
            </li>
          ))}
        </ul>
      </div>
      {/* L'avviso non cambia le quantità. */}
      <div role="status">{segni > 0 && segni !== totale && <Nota className="mt-3 pl-8"><p>Segni e quantità non coincidono.</p></Nota>}</div>
    </section>
  );
}

function Righe({ riepilogo }: { riepilogo: Riepilogo }) {
  return (
    <>
      {riepilogo.righe.map((r) => (
        <li key={r.chiave} className="filetto flex items-start justify-between gap-4 border-b py-2.5 text-small">
          <span className="min-w-0 break-words">
            {nomeRiga(r)}
            {r.genere !== 'speciale' && <span className="tabular whitespace-nowrap"> × {r.genere === 'prodotto' ? r.voce.pezzi : r.pezzi}</span>}
          </span>
          <span className="tabular flex-none">{prezzoRiga(r)}</span>
        </li>
      ))}
    </>
  );
}

export function Soluzione({ dati, soluzione, titolo, caso, oltre, stato, aggiorna, modificaCaso, calcola, aggiungi }: {
  dati: DatiConfiguratore; soluzione: DatiSoluzione; titolo: string;
  /** Assente nel percorso «da zero». */
  caso: CasoDati | null;
  /** Il caso ha più di 50 unità. */
  oltre: boolean;
  stato: Stato; aggiorna: (m: Partial<Stato>) => void;
  modificaCaso: () => void; calcola: () => void; aggiungi: () => void;
}) {
  const catalogo = useCatalogo();
  const barra = useRef<HTMLDivElement>(null);
  const riepilogo = riepiloga(aggiungiSoluzione(vuota(), soluzione), catalogo);
  const { righe, servizi, daValutare } = soluzione;
  const conOltre = oltre || daValutare.some((id) => id.startsWith('oltre-50-'));
  const nessuna = !righe.length && !conOltre;
  const parziale = righe.length > 0 && daValutare.length > 0;
  const calcolatore = Boolean(caso?.calcolatore) && !oltre;
  const monitoraggio = servizi.some((x) => x.scelto && dati.testiServizi[x.id]?.linea);
  const note = (
    <>
      <p>{['Prezzi di listino, IVA esclusa.', notaEscluse(riepilogo)].filter(Boolean).join(' ')}</p>
      {monitoraggio && <p className="mt-1">Monitoraggio della linea incluso nel servizio.</p>}
    </>
  );

  // La barra in basso (sotto i 1024 px) dice quanto è alta: la pillola della selezione si sposta sopra.
  useEffect(() => {
    const el = barra.current;
    if (!el) return;
    const radice = document.documentElement;
    const misura = () => radice.style.setProperty('--barra', getComputedStyle(el).position === 'sticky' ? `${el.offsetHeight}px` : '0px');
    const osserva = new ResizeObserver(misura);
    osserva.observe(el);
    window.addEventListener('resize', misura);
    misura();
    return () => { osserva.disconnect(); window.removeEventListener('resize', misura); radice.style.removeProperty('--barra'); };
  }, []);

  return (
    <div>
      <div className="grid gap-x-gutter gap-y-8 desktop:grid-cols-12 desktop:items-start">
        <div className="desktop:col-span-7">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
            <div className="min-w-0">
              <p className="text-small text-muted" aria-hidden="true">Soluzione per</p>
              <TitoloPasso className="nome-prodotto mt-1 outline-none"><span className="sr-only">Soluzione per </span>{titolo}</TitoloPasso>
            </div>
            <button type="button" className="btn btn-bordo btn-sm" onClick={modificaCaso}>Modifica</button>
          </div>
          {stato.stima && (
            <p className="mt-3 text-small">{stimaTesto(stato.stima.apparati)} · <span className="tabular">{numeroItaliano(stato.stima.gb)}</span> GB al mese</p>
          )}

          {nessuna && (
            <div className="su-grigio mt-6 rounded-tile bg-surface-light p-6">
              <CircleHelp size={24} strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-3 text-h5">Nessuna soluzione composta</h3>
              <p className="mt-3 max-w-[62ch]">Per questo caso non c&apos;è un apparato a catalogo. <LinkInRiga href="/contatti/">Scrivici</LinkInRiga>: la richiesta parte come voce da valutare.</p>
            </div>
          )}
          {conOltre && <Nota className="mt-6"><p className="max-w-[62ch]">Oltre 50 la soluzione non si compone qui: entra nella selezione come voce da valutare con un tecnico.</p></Nota>}
          {parziale && (
            <Nota className="mt-6">
              <p>Il catalogo non copre tutto: le voci da valutare le definisce il tecnico.</p>
              <p className="text-small text-muted">Non blocca l&apos;aggiunta.</p>
            </Nota>
          )}

          {righe.length > 0 && (
            <section className="mt-10">
              <h3 className="text-h5">Cosa serve</h3>
              <ul className="mt-3">
                {righe.map((r) => {
                  const p = catalogo.prodotti[r.id];
                  const ambito = catalogo.ambiti[p.ambito];
                  return (
                    <li key={r.id} className="filetto flex flex-col gap-3 border-b py-4 tablet:flex-row tablet:items-center tablet:gap-6">
                      <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
                        <Chip colore={ambito.colore}>{ambito.nome}</Chip>
                        <div>
                          <p className="break-words font-semibold">{r.nome}</p>
                          <p className="text-small text-muted">{r.sotto}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between gap-4 tablet:justify-end">
                        <div className="flex items-center gap-2 text-small">
                          <span aria-hidden="true">Pezzi</span>
                          <CampoNumero valore={r.pezzi} min={1} max={PEZZI_MASSIMI} etichetta={`Pezzi di ${r.nome}`}
                            cambia={(n) => aggiorna({ pezzi: { ...stato.pezzi, [r.id]: n } })} />
                        </div>
                        <p className="tabular text-right tablet:min-w-[112px]">{prezzoCard(p)}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {(servizi.length > 0 || calcolatore) && (
            <section className="mt-10">
              <h3 className="text-h5">Servizi</h3>
              <ul className="mt-3">
                {servizi.map((x) => {
                  const s = catalogo.servizi[x.id];
                  return (
                    <li key={x.id} className="filetto border-b">
                      <label className="flex cursor-pointer items-start gap-4 py-4">
                        <input type="checkbox" className="mt-0.5 size-5 flex-none accent-[var(--color-ink)]" checked={x.scelto}
                          aria-describedby={`servizio-${x.id}`}
                          aria-labelledby={`nome-${x.id}`}
                          onChange={(e) => aggiorna({ servizi: cambiaServizio(
                            { ...stato.servizi, ...Object.fromEntries(servizi.map((y) => [y.id, y.scelto])) },
                            x.id, e.target.checked, caso?.servizi.alternativi) })} />
                        <span id={`servizio-${x.id}`} className="flex min-w-0 flex-1 flex-col gap-1 tablet:flex-row tablet:items-center tablet:gap-6">
                          <span className="min-w-0 flex-1">
                            <span id={`nome-${x.id}`} className="block font-semibold">{s.nome}</span>
                            <span className="block text-small text-muted">{dati.testiServizi[x.id]?.testo}</span>
                          </span>
                          <span className="tabular text-small tablet:text-right tablet:text-body">
                            {s.canoneMensile === null ? 'Su richiesta' : `da ${euro(s.canoneMensile)}/mese`}
                          </span>
                        </span>
                      </label>
                    </li>
                  );
                })}
                {calcolatore && (
                  <li className="filetto border-b">
                    <button type="button" className="area-link flex w-full items-start gap-4 py-4 text-left" onClick={calcola}>
                      <Calculator size={20} strokeWidth={1.5} aria-hidden="true" className="mt-0.5 flex-none" />
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold underline decoration-2 underline-offset-4">Calcola il traffico</span>
                        <span className="block text-small text-muted">Stima i GB al mese e scegli la linea adatta.</span>
                      </span>
                    </button>
                  </li>
                )}
              </ul>
            </section>
          )}

          {daValutare.length > 0 && (
            <section className="mt-10">
              <h3 className="text-h5">Da valutare</h3>
              <ul className="mt-3">
                {daValutare.map((id) => {
                  const v = catalogo.speciali[id];
                  const evidenza = dati.inEvidenza.includes(id);
                  const ambito = catalogo.ambiti[v.ambito];
                  return (
                    <li key={id} className="filetto flex items-start gap-4 border-b py-4">
                      {!evidenza && <CircleHelp size={20} strokeWidth={1.5} aria-hidden="true" className="mt-0.5 flex-none" />}
                      <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
                        {evidenza && <Chip colore={ambito.colore}>{ambito.nome}</Chip>}
                        <div>
                          <p className="break-words font-semibold">{v.nome}</p>
                          <p className="text-small text-muted">{v.nota}</p>
                        </div>
                      </div>
                      {evidenza && <p className="tabular flex-none">Su richiesta</p>}
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {caso && !oltre && caso.zone.length > 0 && (
            <Pianta caso={caso} stato={stato} aggiorna={aggiorna} totale={righe.reduce((t, r) => t + r.pezzi, 0)} />
          )}
          <button type="button" className="btn btn-bordo btn-sm mt-8 desktop:hidden" onClick={modificaCaso}>Indietro</button>
        </div>

        <aside aria-labelledby="titolo-riepilogo" className="hidden desktop:sticky desktop:top-24 desktop:col-span-5 desktop:block">
          {/* Le righe scorrono: il pulsante resta in vista e non finisce sotto la pillola. */}
          <div className="su-grigio flex max-h-[calc(100dvh-184px)] min-h-[360px] flex-col rounded-tile bg-surface-light p-6">
            <h3 id="titolo-riepilogo" className="text-h4">Riepilogo</h3>
            <ul className="mt-3 min-h-0 flex-1 overflow-y-auto pr-1" tabIndex={0} aria-label="Voci della soluzione"><Righe riepilogo={riepilogo} /></ul>
            <div className="mt-3 text-small text-muted">{note}</div>
            <div className="mt-4 flex flex-col items-start gap-3">
              <button type="button" className="btn btn-primario" onClick={aggiungi}>Aggiungi alla selezione<Freccia /></button>
              <button type="button" className="btn btn-bordo btn-sm" onClick={modificaCaso}>Indietro</button>
            </div>
          </div>
        </aside>
      </div>

      <div ref={barra} className="barra-riepilogo flottante z-20 -mx-[var(--grid-margin)] mt-8 bg-paper px-[var(--grid-margin)] py-3 shadow-float desktop:hidden">
        <p className="font-semibold">Riepilogo · {vociTesto(riepilogo.quanteVoci)}</p>
        <div className="mt-1 text-small text-muted">{note}</div>
        <button type="button" className="btn btn-primario mt-3 !flex w-full" onClick={aggiungi}>Aggiungi alla selezione<Freccia /></button>
      </div>
    </div>
  );
}
