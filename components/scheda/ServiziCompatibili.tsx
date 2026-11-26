'use client';
import { useEffect, useRef } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { Freccia } from '../ui/Freccia';
import { Chip } from '../ui/ChipAmbito';
import { AvvisoRimozione } from '../selezione/AvvisoRimozione';
import { useSelezione, modifica, togli } from '@/lib/selezione/store';
import { aggiungiProdotto, aggiungiServizio, chiaveProdotto, chiaveVoce } from '@/lib/selezione/logica';
import { euro, vociTesto } from '@/lib/formato';
import type { Colore } from '@/lib/contenuti/tipi';

export interface RigaServizio {
  id: string; nome: string; descrizione: string; canoneMensile: number | null;
  ambito: { nome: string; colore: Colore };
}

/** Un servizio si aggiunge solo a un prodotto che è già nella selezione. */
export function ServiziCompatibili({ prodotto, servizi }: { prodotto: string; servizi: RigaServizio[] }) {
  const { selezione } = useSelezione();
  const madre = selezione.voci.find((v) => v.tipo === 'prodotto' && v.id === prodotto);
  return (
    <>
      {!madre && <p id={MOTIVO} className="mt-3 text-muted">Per aggiungere un servizio, aggiungi prima questo prodotto.</p>}
      <ul className="filetto mt-4 border-t">
        {servizi.map((s, i) => (
          <Riga key={s.id} servizio={s} prodotto={prodotto} presente={Boolean(madre)}
            stessoAmbito={i > 0 && servizi[i - 1].ambito.nome === s.ambito.nome}
            variante={madre?.tipo === 'prodotto' ? madre.variante : undefined} />
        ))}
      </ul>
    </>
  );
}

const MOTIVO = 'motivo-servizi';

function Riga({ servizio: s, prodotto, variante, presente, stessoAmbito }:
  { servizio: RigaServizio; prodotto: string; variante?: string; presente: boolean; stessoAmbito: boolean }) {
  const { selezione, rimozione } = useSelezione();
  const chiave = chiaveVoce({ tipo: 'servizio', id: s.id, prodotto, variante, periodo: 'mese' });
  const aggiunto = !selezione.inviata && selezione.voci.some((v) => chiaveVoce(v) === chiave);
  const madre = selezione.voci.find((v) => v.tipo === 'prodotto' && chiaveProdotto(v.id, v.variante) === chiaveProdotto(prodotto, variante));
  const pezziMadre = madre?.tipo === 'prodotto' ? madre.pezzi : 1;
  const rimossaQui = rimozione?.origine === 'pagina' && rimozione.chiave === chiave;
  const avviso = useRef<HTMLDivElement>(null);
  const eraRimossa = useRef(rimossaQui);
  useEffect(() => {
    if (rimossaQui && !eraRimossa.current) avviso.current?.querySelector('button')?.focus();
    eraRimossa.current = rimossaQui;
  }, [rimossaQui]);
  const canone = s.canoneMensile === null ? 'Su richiesta' : `da ${euro(s.canoneMensile)}/mese`;

  return (
    <li className="filetto grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 border-b py-2 desktop:grid-cols-12 desktop:gap-x-gutter">
      {/* Su schermi stretti l'etichetta compare solo alla prima riga di ogni ambito; ai lettori di schermo sempre. */}
      <p className={`col-span-2 pt-2 desktop:col-span-2 desktop:pt-0 ${stessoAmbito ? 'max-desktop:sr-only' : ''}`}>
        <Chip colore={s.ambito.colore}>{s.ambito.nome}</Chip>
      </p>
      <div className="min-w-0 desktop:col-span-6">
        {/* Mobile e tablet: la descrizione si apre toccando il nome. */}
        <details className="apribile desktop:hidden">
          <summary className="flex min-h-target cursor-pointer items-center gap-2">
            <h3 className="nome-prodotto">{s.nome}</h3>
            <ChevronDown size={20} strokeWidth={1.5} aria-hidden="true" className="segno flex-none" />
          </summary>
          <p className="pb-2 text-small text-muted">{s.descrizione}</p>
        </details>
        <div className="max-desktop:hidden">
          <h3 className="nome-prodotto">{s.nome}</h3>
          <p className="text-small text-muted">{s.descrizione}</p>
        </div>
        <p className="tabular text-small desktop:hidden">{canone}</p>
      </div>
      <p className="tabular max-desktop:hidden desktop:col-span-2">{canone}</p>
      <div className="flex flex-col items-end desktop:col-span-2">
        {aggiunto ? (
          <>
            <p className="flex items-center gap-2 text-small"><Check size={16} strokeWidth={1.5} aria-hidden="true" />Nella selezione</p>
            <button type="button" className="btn btn-bordo btn-sm mt-1"
              onClick={() => togli(chiave, 'pagina', `${s.nome} rimosso dalla selezione.`)}>
              Rimuovi<span className="sr-only"> {s.nome}</span>
            </button>
          </>
        ) : (
          <button type="button" className="btn btn-bordo btn-sm" aria-disabled={!presente}
            aria-describedby={presente ? undefined : MOTIVO}
            // Se la selezione è già inviata, la nuova parte con il prodotto e il suo servizio.
            onClick={() => presente && modifica((x) => aggiungiServizio(
              x.voci.some((v) => v.tipo === 'prodotto' && chiaveVoce(v) === chiaveProdotto(prodotto, variante)) ? x : aggiungiProdotto(x, prodotto, pezziMadre, variante),
              s.id, prodotto, variante),
              (x) => `Aggiunto alla selezione: ${s.nome}. ${vociTesto(x.voci.length)}.`)}>
            Aggiungi<span className="sr-only"> {s.nome}</span>
            <Freccia />
          </button>
        )}
      </div>
      {/* Il focus arriva ad «Annulla», l'unico pulsante dell'avviso. */}
      <div ref={avviso} className="col-span-2 empty:hidden desktop:col-span-12">{rimossaQui && <AvvisoRimozione />}</div>
    </li>
  );
}
