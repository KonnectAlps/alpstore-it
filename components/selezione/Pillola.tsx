'use client';
// Pillola in basso a destra con il pannello della Selezione. Non è un modale.
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ListChecks, Info } from 'lucide-react';
import { Freccia } from '../ui/Freccia';
import { useCatalogo } from '../ContestoCatalogo';
import { Chip } from '../ui/ChipAmbito';
import { useSelezione, togli } from '@/lib/selezione/store';
import { riepiloga } from '@/lib/selezione/riepilogo';
import { euro, vociTesto } from '@/lib/formato';
import { AvvisoRimozione } from './AvvisoRimozione';

const SENZA_PILLOLA = ['/selezione/', '/richiesta-inviata/'];

export function Pillola() {
  const percorso = usePathname() ?? '/';
  const catalogo = useCatalogo();
  const { selezione, rimozione, annuncio, pronta } = useSelezione();
  const [aperto, setAperto] = useState(false);
  const pulsante = useRef<HTMLButtonElement>(null);
  const pannello = useRef<HTMLDivElement>(null);
  const r = riepiloga(selezione, catalogo);
  const rimossaQui = rimozione?.origine === 'pannello';
  const visibile = pronta && !SENZA_PILLOLA.some((p) => percorso.startsWith(p)) && (r.quanteVoci > 0 || (aperto && rimossaQui));

  useEffect(() => setAperto(false), [percorso]);
  useEffect(() => { if (!visibile) setAperto(false); }, [visibile]);

  useEffect(() => {
    if (!aperto) return;
    pannello.current?.focus({ preventScroll: true });
    const chiudi = (rimettiFocus: boolean) => { setAperto(false); if (rimettiFocus) pulsante.current?.focus(); };
    const tasto = (e: KeyboardEvent) => { if (e.key === 'Escape') chiudi(true); };
    const fuori = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!pannello.current?.contains(t) && !pulsante.current?.contains(t)) chiudi(false);
    };
    document.addEventListener('keydown', tasto);
    document.addEventListener('pointerdown', fuori);
    return () => { document.removeEventListener('keydown', tasto); document.removeEventListener('pointerdown', fuori); };
  }, [aperto]);

  const togliVoce = (chiave: string, nome: string) => {
    togli(chiave, 'pannello', `${nome} rimosso dalla selezione.`);
    pannello.current?.focus({ preventScroll: true });
  };

  return (
    <div data-dietro-menu>
      <p className="sr-only" role="status">{annuncio}</p>
      {visibile && (
        <>
          <button ref={pulsante} type="button" onClick={() => setAperto((a) => !a)}
            aria-expanded={aperto} aria-controls="pannello-selezione"
            aria-label={`Selezione: ${vociTesto(r.quanteVoci)}. Apri per rivederla.`}
            className="flottante fixed bottom-4 right-4 z-30 flex h-12 min-w-[180px] items-center gap-3 rounded-pill bg-paper pl-4 pr-3 font-semibold shadow-float">
            <ListChecks size={20} strokeWidth={1.5} aria-hidden="true" />
            <span>Selezione</span>
            <span className="tabular ml-auto flex h-7 min-w-7 items-center justify-center rounded-pill bg-ink px-2 text-small text-paper">{r.quanteVoci}</span>
          </button>
          <div ref={pannello} id="pannello-selezione" hidden={!aperto} tabIndex={-1} role="region" aria-labelledby="titolo-pannello"
            className="flottante fixed bottom-[76px] right-4 z-30 max-h-[calc(100dvh-160px)] w-[546px] max-w-[calc(100vw-32px)] overflow-y-auto overscroll-contain rounded-card bg-paper p-6 shadow-float">
            <div className="flex items-baseline gap-3">
              <h2 id="titolo-pannello" className="text-h5">La selezione</h2>
              <span className="text-small text-muted">{vociTesto(r.quanteVoci)}</span>
            </div>
            {rimossaQui && <AvvisoRimozione className="mt-3" />}
            <ul className={`mt-3 ${r.righe.length > 5 ? 'max-h-[360px] overflow-y-auto pr-2' : ''}`}
              {...(r.righe.length > 5 ? { tabIndex: 0, 'aria-label': 'Voci della selezione' } : {})}>
              {r.righe.map((riga) => {
                const nome = riga.genere === 'prodotto' ? riga.prodotto.nome : riga.servizio.nome;
                const ambito = riga.genere === 'prodotto' ? catalogo.ambiti[riga.prodotto.ambito] : null;
                return (
                  <li key={riga.chiave} className={`filetto border-b py-3 ${riga.genere === 'servizio' ? 'pl-4' : ''}`}>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <Chip colore={ambito?.colore ?? 'neutro'}>{ambito?.nome ?? 'Servizi'}</Chip>
                      <p className="font-semibold">{nome}</p>
                    </div>
                    <div className="mt-1 flex items-center gap-3 text-small">
                      <span className="tabular text-muted">
                        {riga.genere === 'prodotto'
                          ? [riga.variante, `× ${riga.voce.pezzi}`].filter(Boolean).join(' · ')
                          : `× ${riga.pezzi}`}
                      </span>
                      <span className="tabular ml-auto">
                        {riga.importo === null ? 'Su richiesta'
                          : riga.genere === 'prodotto' ? euro(riga.importo)
                            : `da ${euro(riga.importo)}/${riga.voce.periodo}`}
                      </span>
                      <button type="button" className="btn btn-bordo btn-sm" onClick={() => togliVoce(riga.chiave, nome)}>
                        Rimuovi<span className="sr-only"> {nome}</span>
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
            {r.righe.length > 5 && <Link href="/selezione/" className="link inline-flex min-h-target items-center">Vedi tutte</Link>}
            {r.quanteVoci > 0 && (
              <>
                <dl className="mt-3">
                  {/* I canoni partono da un minimo («da … €/mese»): anche la loro somma resta «da». */}
                  {([['Prodotti, una tantum', r.unaTantum, ''], ['Canoni al mese', r.alMese, 'da '], ["Canoni all'anno", r.allAnno, 'da ']] as const)
                    .filter(([, v]) => v !== null)
                    .map(([nome, valore, prima]) => (
                      <div key={nome} className="filetto flex justify-between gap-4 border-b py-2">
                        <dt>{nome}</dt><dd className="tabular font-semibold">{prima}{euro(valore as number)}</dd>
                      </div>
                    ))}
                </dl>
                <p className="mt-2 text-small text-muted">
                  IVA esclusa.{r.suRichiesta > 0 && ` ${r.suRichiesta === 1 ? 'Esclusa 1 voce' : `Escluse ${r.suRichiesta} voci`} su richiesta.`}
                </p>
                {r.primaDellaConsegna > 0 && (
                  <p className="mt-3 flex gap-2 text-small">
                    <Info size={18} strokeWidth={1.5} aria-hidden="true" className="mt-0.5 flex-none" />
                    <Link href="/selezione/#prima-della-consegna" className="link">
                      {r.primaDellaConsegna === 1 ? '1 voce richiede' : `${r.primaDellaConsegna} voci richiedono`} passaggi prima della consegna
                    </Link>
                  </p>
                )}
                <Link href="/selezione/" className="btn btn-primario mt-6 !flex w-full">Rivedi e invia<Freccia /></Link>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}
