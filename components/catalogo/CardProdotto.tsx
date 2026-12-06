'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { Freccia } from '../ui/Freccia';
import { Chip } from '../ui/ChipAmbito';
import { ImmagineProdotto } from '../ui/ImmagineProdotto';
import { AvvisoRimozione } from '../selezione/AvvisoRimozione';
import { useSelezione, modifica, togli } from '@/lib/selezione/store';
import { aggiungiProdotto, chiaveProdotto, PEZZI_MASSIMI } from '@/lib/selezione/logica';
import { pezziTesto, prezzoCard, vociTesto } from '@/lib/formato';
import type { Scheda } from './tipi';

export function CardProdotto({ scheda }: { scheda: Scheda }) {
  const { selezione, rimozione } = useSelezione();
  const [quantita, setQuantita] = useState('1');
  const conVarianti = scheda.varianti.length > 0;
  // Con la selezione già inviata non si mostra lo stato: aggiungere ne apre una nuova, su conferma.
  const pezzi = selezione.inviata ? 0 : selezione.voci.reduce((t, v) => (v.tipo === 'prodotto' && v.id === scheda.id ? t + v.pezzi : t), 0);
  const chiave = chiaveProdotto(scheda.id);
  const rimossaQui = rimozione?.origine === 'pagina' && rimozione.chiave === chiave;
  const zona = useRef<HTMLDivElement>(null);
  const eraRimossa = useRef(rimossaQui);

  // Dopo «Rimuovi» il pulsante sparisce: il focus passa ad «Annulla».
  useEffect(() => {
    if (rimossaQui && !eraRimossa.current) zona.current?.querySelector('button')?.focus();
    eraRimossa.current = rimossaQui;
  }, [rimossaQui]);

  const numero = () => Math.min(PEZZI_MASSIMI, Math.max(1, Math.trunc(Number(quantita)) || 1));

  const href = `/prodotti/${scheda.slug}/`;
  return (
    <li className="card-prodotto su-grigio flex flex-col rounded-card bg-surface-light p-4">
      <div className="area-link relative flex flex-col items-start">
        <ImmagineProdotto immagine={scheda.immagine} className="fondo-foto aspect-[4/3] w-full rounded-field"
          dimensioni="(min-width: 1440px) 405px, (min-width: 1024px) 30vw, 50vw" />
        <p className="mt-3"><Chip colore={scheda.ambito.colore}>{scheda.ambito.nome}</Chip></p>
        <h2 className="nome-prodotto mt-3 min-h-[4.05em] break-words desktop:min-h-[2.7em]">
          <Link href={href} className="copri">{scheda.nome}</Link>
        </h2>
        <p className="tabular mb-3 mt-2">{prezzoCard(scheda)}</p>
      </div>
      <div ref={zona} className="filetto mt-auto border-t pt-2">
        {rimossaQui && <AvvisoRimozione className="mt-1 flex-col !items-stretch" />}
        <p className="flex min-h-7 items-center gap-2 text-small text-state-success-text">
          {pezzi > 0 && (<><Check size={16} strokeWidth={1.5} aria-hidden="true" className="flex-none" />Nella selezione · {pezziTesto(pezzi)}</>)}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          {conVarianti ? (
            <Link href={href} className="btn btn-bordo btn-sm btn-lungo">
              Scegli la lunghezza<span className="sr-only"> di {scheda.nome}</span>
              <Freccia />
            </Link>
          ) : (
            <>
              <input
                type="number"
                inputMode="numeric"
                min={1}
                max={PEZZI_MASSIMI}
                value={quantita}
                aria-label={`Pezzi di ${scheda.nome}`}
                onChange={(e) => setQuantita(e.target.value)}
                onBlur={() => setQuantita(String(numero()))}
                className="campo tabular !h-[44px] w-[72px] !px-2 text-center"
              />
              <button type="button" className="btn btn-bordo btn-sm"
                onClick={() => {
                  const n = numero();
                  setQuantita(String(n));
                  modifica((s) => aggiungiProdotto(s, scheda.id, n),
                    (s) => `Aggiunto alla selezione: ${scheda.nome} (${pezziTesto(n)}). ${vociTesto(s.voci.length)}.`);
                }}>
                Aggiungi<span className="sr-only"> {scheda.nome} alla selezione</span>
              </button>
            </>
          )}
          {pezzi > 0 && !conVarianti && (
            <button type="button" className="btn btn-bordo btn-sm" onClick={() => togli(chiave, 'pagina', `${scheda.nome} rimosso dalla selezione.`)}>
              Rimuovi<span className="sr-only"> {scheda.nome} dalla selezione</span>
            </button>
          )}
        </div>
      </div>
    </li>
  );
}
