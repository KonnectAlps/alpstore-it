'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { CardProdotto } from './CardProdotto';
import { BarraFiltri, type Opzioni } from './BarraFiltri';
import { Paginazione } from './Paginazione';
import { type Filtri, NESSUNO, filtriAttivi, leggiIndirizzo, scriviIndirizzo, applica } from './filtri';
import { type Scheda, PER_PAGINA } from './tipi';

/** `base` è l'indirizzo della prima pagina: tutto il catalogo, oppure la vista di un ambito. */
export function Catalogo({ schede, opzioni, paginaIniziale, base }: { schede: Scheda[]; opzioni: Opzioni; paginaIniziale: number; base: string }) {
  const [filtri, setFiltri] = useState<Filtri>(NESSUNO);
  const [pagina, setPagina] = useState(paginaIniziale);
  const inizio = useRef<HTMLDivElement>(null);

  // I filtri stanno nell'indirizzo: si possono condividere e tornano con il tasto indietro.
  useEffect(() => {
    const leggi = () => {
      const q = leggiIndirizzo(window.location.search);
      setFiltri(q.filtri);
      const daPercorso = Number(/\/pagina\/(\d+)\/?$/.exec(window.location.pathname)?.[1] ?? 1);
      setPagina(q.pagina ?? daPercorso);
    };
    leggi();
    window.addEventListener('popstate', leggi);
    return () => window.removeEventListener('popstate', leggi);
  }, []);

  const risultati = useMemo(() => applica(schede, filtri), [schede, filtri]);
  const pagine = Math.max(1, Math.ceil(risultati.length / PER_PAGINA));
  const corrente = Math.min(pagina, pagine);
  const visibili = risultati.slice((corrente - 1) * PER_PAGINA, corrente * PER_PAGINA);
  const attivi = filtriAttivi(filtri);

  const cambiaFiltri = (nuovi: Filtri) => {
    setFiltri(nuovi); setPagina(1);
    window.history.pushState(null, '', `${base}${scriviIndirizzo(nuovi, 1)}`);
  };
  const vaiPaginaFiltrata = (n: number) => {
    setPagina(n);
    window.history.pushState(null, '', `${base}${scriviIndirizzo(filtri, n)}`);
    inizio.current?.scrollIntoView();
    inizio.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <div ref={inizio} tabIndex={-1} className="scroll-mt-24 outline-none">
        <BarraFiltri filtri={filtri} opzioni={opzioni} schede={schede} quanti={risultati.length} cambia={cambiaFiltri} />
      </div>
      {risultati.length === 0 ? (
        <div className="mt-12 rounded-tile bg-surface-light p-6 tablet:p-12 su-grigio">
          <h2 className="text-h4">Nessun prodotto trovato</h2>
          <p className="mt-4 max-w-[62ch]">Nessun prodotto corrisponde ai filtri scelti. Togli un filtro oppure parti dal configuratore, che propone gli apparati adatti.</p>
          <button type="button" className="btn btn-bordo mt-6" onClick={() => cambiaFiltri(NESSUNO)}>Azzera i filtri</button>
        </div>
      ) : (
        <ul className="mt-6 grid grid-cols-2 gap-gutter tablet:mt-12 desktop:grid-cols-3">
          {visibili.map((s) => <CardProdotto key={s.id} scheda={s} />)}
        </ul>
      )}
      {pagine > 1 && (
        <Paginazione corrente={corrente} pagine={pagine} totale={risultati.length}
          indirizzo={(n) => (attivi ? `${base}${scriviIndirizzo(filtri, n)}` : n === 1 ? base : `${base}pagina/${n}/`)}
          vai={attivi ? vaiPaginaFiltrata : undefined} />
      )}
    </>
  );
}
