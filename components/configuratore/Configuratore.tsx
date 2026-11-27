'use client';
// Il configuratore: una sola pagina, due percorsi. L'esito va nella selezione; da qui non si invia niente.
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useCatalogo } from '../ContestoCatalogo';
import type { CasoDati, DatiConfiguratore } from '@/lib/configuratore/tipi';
import { MASSIMO_COMPONIBILE, aggiungiSoluzione, cambiaServizio, soluzioneDaCaso, soluzioneDaFamiglie } from '@/lib/configuratore/soluzione';
import type { Stima } from '@/lib/configuratore/calcolatore';
import { PEZZI_MASSIMI, vuota } from '@/lib/selezione/logica';
import { modifica } from '@/lib/selezione/store';
import { pezziTesto, vociTesto } from '@/lib/formato';
import { Passi } from './parti';
import { Famiglie, Ingresso, SceltaCaso } from './Scelte';
import { Quantita } from './Quantita';
import { Calcolatore } from './Calcolatore';
import { Soluzione } from './Soluzione';
import { Aggiunta } from './Aggiunta';
import { type Passo, type Stato, iniziale, quantitaDi, useStatoConfiguratore } from './stato';

const NUMERO: Record<Exclude<Passo, 'ingresso'>, 1 | 2 | 3> = { casi: 1, famiglie: 1, quantita: 2, soluzione: 3, calcolatore: 3, aggiunta: 3 };
const NOMI = ['Caso', 'Quantità', 'Soluzione'];

/** Le famiglie spuntate con un numero valido di pezzi. */
function quante(stato: Stato): Record<string, number> {
  return Object.fromEntries(Object.entries(stato.famiglie).flatMap(([id, f]) => {
    const n = Number(f.pezzi);
    return f.scelta && Number.isInteger(n) && n >= 1 && n <= PEZZI_MASSIMI ? [[id, n]] : [];
  }));
}

function titoloSoluzione(caso: CasoDati, quantita: number | 'oltre') {
  const [uno, tanti] = caso.unita;
  return quantita === 'oltre' ? `${caso.nome} · oltre ${MASSIMO_COMPONIBILE} ${tanti}` : `${caso.nome} · ${quantita} ${quantita === 1 ? uno : tanti}`;
}

export function Configuratore({ dati }: { dati: DatiConfiguratore }) {
  const catalogo = useCatalogo();
  const { stato, pronto, cambi, aggiorna, vai } = useStatoConfiguratore(dati);
  const radice = useRef<HTMLDivElement>(null);
  const [annuncio, setAnnuncio] = useState('');

  const caso = stato.percorso === 'caso' ? dati.casi.find((c) => c.id === stato.caso) ?? null : null;
  const quantita = quantitaDi(stato);
  const scelte = { pezzi: stato.pezzi, servizi: stato.servizi };
  const perFamiglia = quante(stato);
  const soluzione = stato.percorso === 'zero'
    ? (Object.keys(perFamiglia).length ? soluzioneDaFamiglie(dati.famiglie, perFamiglia, scelte, catalogo) : null)
    : caso && quantita !== null ? soluzioneDaCaso(caso, quantita, scelte, catalogo) : null;

  // Se mancano i dati di un passo (per esempio una voce di cronologia incompleta) si torna indietro di uno.
  let passo = stato.passo;
  if (passo === 'soluzione' && !soluzione) passo = stato.percorso === 'zero' ? 'famiglie' : caso ? 'quantita' : 'casi';
  if ((passo === 'quantita' || passo === 'calcolatore') && !caso) passo = 'casi';
  if (passo === 'aggiunta' && !stato.aggiunta) passo = 'ingresso';

  // A ogni cambio di passo il focus va sul titolo nuovo e la pagina torna in cima.
  useEffect(() => {
    if (!cambi) return;
    const titolo = radice.current?.querySelector<HTMLElement>('[data-titolo-passo]') ?? radice.current?.querySelector<HTMLElement>('h1');
    window.scrollTo({ top: 0, behavior: 'instant' });
    titolo?.focus({ preventScroll: true });
    setAnnuncio(passo === 'ingresso' ? '' : `Passo ${NUMERO[passo]} di 3: ${NOMI[NUMERO[passo] - 1]}`);
    // Solo al cambio di passo: il valore di «passo» si legge in quel momento.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cambi]);

  const daCapo = () => vai(iniziale());
  const esempio = stato.esempio && Object.hasOwn(dati.esempi, stato.esempio) ? dati.esempi[stato.esempio] : null;

  const scegliPercorso = (percorso: 'caso' | 'zero') => {
    const destinazione: Passo = percorso === 'caso' ? 'casi' : 'famiglie';
    // Stesso percorso di prima: le risposte restano. Percorso diverso: si riparte.
    if (percorso === stato.percorso) vai({ passo: destinazione });
    else vai({ ...iniziale(), percorso, passo: destinazione });
  };
  const scegliCaso = (id: string) => {
    if (id === stato.caso) vai({ passo: 'quantita' });
    else vai({ ...iniziale(), caso: id, passo: 'quantita' });
  };

  const apriCalcolatore = () => {
    const riga = caso?.calcolatore?.precompila;
    const calcolo = riga && typeof quantita === 'number' && stato.calcolo[riga] === undefined
      ? { ...stato.calcolo, [riga]: String(quantita) } : stato.calcolo;
    vai({ passo: 'calcolatore', calcolo });
  };
  const usaStima = (stima: Stima) => {
    const iot = soluzione?.servizi.find((x) => x.id === 'connettivita-iot');
    // La spunta si mette solo per la Connettività IoT, se è offerta e la compatibilità è certa. Mai si toglie niente.
    const spunta = stima.suggerimento === 'iot' && iot && catalogo.prodotti[iot.riga].certi.includes(iot.id);
    vai({ passo: 'soluzione', stima, servizi: spunta ? cambiaServizio(stato.servizi, iot.id, true, caso?.servizi.alternativi) : stato.servizi });
  };

  const aggiungi = () => {
    if (!soluzione) return;
    const zone = caso && typeof quantita === 'number' && caso.zone.length
      ? { caso: caso.id, segni: caso.zone.map((z) => ({ zona: z.id, pezzi: stato.zone[z.id] ?? 0 })).filter((z) => z.pezzi > 0) }
      : undefined;
    const sola = aggiungiSoluzione(vuota(), soluzione, zone);
    modifica(
      (s) => aggiungiSoluzione(s, soluzione, zone),
      (s) => `Soluzione aggiunta alla selezione. ${vociTesto(s.voci.length)}.`,
      // «Indietro» del browser non deve riportare sul pulsante che aggiunge: le quantità raddoppierebbero senza volerlo.
      { dopo: () => vai({ passo: 'aggiunta', aggiunta: sola }, true), conferma: 'Inizia una nuova con questa soluzione' },
    );
  };

  let corpo: React.ReactNode;
  if (passo === 'ingresso') corpo = <Ingresso scegli={scegliPercorso} />;
  else if (passo === 'casi') corpo = <SceltaCaso dati={dati} scegli={scegliCaso} />;
  else if (passo === 'famiglie') {
    corpo = <Famiglie dati={dati} stato={stato} indietro={() => vai({ passo: 'ingresso' })}
      aggiorna={(m) => aggiorna({ ...m, pezzi: {} })} continua={() => vai({ passo: 'soluzione' })} />;
  } else if (passo === 'quantita' && caso) {
    corpo = <Quantita caso={caso} stato={stato}
      // Una quantità diversa ricalcola la soluzione: pezzi cambiati a mano e stima non valgono più.
      aggiorna={(m) => aggiorna({ ...m, pezzi: {}, calcolo: {}, stima: null })}
      continua={() => vai({ passo: 'soluzione' })} indietro={() => vai({ passo: 'casi' })} apriCalcolatore={apriCalcolatore} />;
  } else if (passo === 'calcolatore') {
    corpo = <Calcolatore righe={dati.calcolatore} valori={stato.calcolo} cambia={(calcolo) => aggiorna({ calcolo })}
      usa={soluzione ? usaStima : undefined} indietro={() => vai({ passo: soluzione ? 'soluzione' : 'quantita' })} />;
  } else if (passo === 'soluzione' && soluzione) {
    const titolo = caso && quantita !== null ? titoloSoluzione(caso, quantita)
      : `Che cosa serve · ${pezziTesto(Object.entries(perFamiglia).reduce((t, [id, n]) => {
        const riga = soluzione.righe.find((r) => r.id === dati.famiglie.find((f) => f.id === id)?.riga.id);
        return t + (riga ? riga.pezzi : n);
      }, 0))}`;
    corpo = <Soluzione dati={dati} soluzione={soluzione} titolo={titolo} caso={caso} oltre={quantita === 'oltre' && Boolean(caso)}
      stato={stato} aggiorna={aggiorna} calcola={apriCalcolatore} aggiungi={aggiungi}
      modificaCaso={() => vai({ passo: stato.percorso === 'zero' ? 'famiglie' : 'quantita' })} />;
  } else if (stato.aggiunta) corpo = <Aggiunta aggiunta={stato.aggiunta} />;

  return (
    <div ref={radice} className="contenitore pb-section pt-section-tight desktop:pt-section">
      <p className="sr-only" role="status">{annuncio}</p>
      <h1 tabIndex={-1} className="text-h1 outline-none">Configura una soluzione</h1>
      {pronto ? (
        <>
          {esempio && passo !== 'aggiunta' && (
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
              <p>Si parte da <Link href={`/esempi/${stato.esempio}/`} className="link inline-flex min-h-target items-center">{esempio.titolo}</Link></p>
              <button type="button" className="btn btn-bordo btn-sm" onClick={daCapo}>Cambia punto di partenza</button>
            </div>
          )}
          {passo !== 'ingresso' && <div className="mt-8"><Passi corrente={NUMERO[passo]} ricomincia={daCapo} /></div>}
          <div className="mt-10">{corpo}</div>
        </>
      ) : <div className="min-h-[60vh]" />}
    </div>
  );
}
