'use client';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Chip } from '../ui/ChipAmbito';
import { ImmagineProdotto } from '../ui/ImmagineProdotto';
import { AvvisoRimozione } from '../selezione/AvvisoRimozione';
import { useSelezione, modifica, togli } from '@/lib/selezione/store';
import { aggiungiProdotto, chiaveProdotto } from '@/lib/selezione/logica';
import { pezziTesto, prezzoCard, vociTesto } from '@/lib/formato';
import type { Scheda } from './tipi';

export function CardProdotto({ scheda }: { scheda: Scheda }) {
  const { selezione, rimozione } = useSelezione();
  const conVarianti = scheda.varianti.length > 0;
  const pezzi = selezione.voci.reduce((t, v) => (v.tipo === 'prodotto' && v.id === scheda.id ? t + v.pezzi : t), 0);
  const chiave = chiaveProdotto(scheda.id);
  const rimossaQui = rimozione?.origine === 'pagina' && rimozione.chiave === chiave;
  const zona = useRef<HTMLDivElement>(null);
  const eraRimossa = useRef(rimossaQui);

  // Dopo «Rimuovi» il pulsante sparisce: il focus passa ad «Annulla».
  useEffect(() => {
    if (rimossaQui && !eraRimossa.current) zona.current?.querySelector('button')?.focus();
    eraRimossa.current = rimossaQui;
  }, [rimossaQui]);

  const href = `/prodotti/${scheda.slug}/`;
  return (
    <li className="card-prodotto su-grigio flex flex-col rounded-card bg-surface-light p-4">
      <div className="area-link relative flex flex-col items-start">
        <ImmagineProdotto immagine={scheda.immagine} className="aspect-[4/3] w-full rounded-field bg-paper"
          dimensioni="(min-width: 1440px) 405px, (min-width: 1024px) 30vw, 50vw" />
        <p className="mt-3"><Chip colore={scheda.ambito.colore}>{scheda.ambito.nome}</Chip></p>
        <h2 className="nome-prodotto mt-3 min-h-[4.05em] break-words desktop:min-h-[2.7em]">
          <Link href={href} className="copri">{scheda.nome}</Link>
        </h2>
        <p className="tabular mb-3 mt-2">{prezzoCard(scheda)}</p>
      </div>
      <div ref={zona} className="filetto mt-auto border-t pt-2">
        {rimossaQui && <AvvisoRimozione className="mt-1 flex-col !items-stretch" />}
        <p className="flex min-h-7 items-center gap-2 text-small">
          {pezzi > 0 && (<><Check size={16} strokeWidth={1.5} aria-hidden="true" className="flex-none" />Nella selezione · {pezziTesto(pezzi)}</>)}
        </p>
        <div className="flex flex-col items-stretch gap-1 tablet:flex-row tablet:flex-wrap tablet:items-center">
          {conVarianti ? (
            <Link href={href} className="btn btn-ghost tablet:btn-filo">
              Scegli la lunghezza<span className="sr-only"> di {scheda.nome}</span>
              <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" className="freccia max-tablet:hidden" />
            </Link>
          ) : (
            <button type="button" className="btn btn-ghost tablet:btn-filo"
              onClick={() => modifica((s) => aggiungiProdotto(s, scheda.id, 1),
                (s) => `Aggiunto alla selezione: ${scheda.nome}. ${vociTesto(s.voci.length)}.`)}>
              Aggiungi<span className="sr-only"> {scheda.nome} alla selezione</span>
              <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" className="freccia max-tablet:hidden" />
            </button>
          )}
          {pezzi > 0 && !conVarianti && (
            <button type="button" className="btn btn-ghost" onClick={() => togli(chiave, 'pagina', `${scheda.nome} rimosso dalla selezione.`)}>
              Rimuovi<span className="sr-only"> {scheda.nome} dalla selezione</span>
            </button>
          )}
        </div>
      </div>
    </li>
  );
}
