'use client';
import { useEffect, useRef } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Chip } from '../ui/ChipAmbito';
import { AvvisoRimozione } from '../selezione/AvvisoRimozione';
import { useSelezione, modifica, togli } from '@/lib/selezione/store';
import { aggiungiServizio, chiaveVoce } from '@/lib/selezione/logica';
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
    <ul className="mt-8">
      {servizi.map((s) => (
        <Riga key={s.id} servizio={s} prodotto={prodotto} presente={Boolean(madre)}
          variante={madre?.tipo === 'prodotto' ? madre.variante : undefined} />
      ))}
    </ul>
  );
}

function Riga({ servizio: s, prodotto, variante, presente }:
  { servizio: RigaServizio; prodotto: string; variante?: string; presente: boolean }) {
  const { selezione, rimozione } = useSelezione();
  const chiave = chiaveVoce({ tipo: 'servizio', id: s.id, prodotto, variante, periodo: 'mese' });
  const aggiunto = selezione.voci.some((v) => chiaveVoce(v) === chiave);
  const rimossaQui = rimozione?.origine === 'pagina' && rimozione.chiave === chiave;
  const azione = useRef<HTMLDivElement>(null);
  const eraRimossa = useRef(rimossaQui);
  useEffect(() => {
    if (rimossaQui && !eraRimossa.current) azione.current?.querySelector('button')?.focus();
    eraRimossa.current = rimossaQui;
  }, [rimossaQui]);
  const motivo = `motivo-${s.id}`;

  return (
    <li className="filetto grid gap-x-gutter gap-y-3 border-b py-4 desktop:grid-cols-12 desktop:items-center">
      <p className="desktop:col-span-2"><Chip colore={s.ambito.colore}>{s.ambito.nome}</Chip></p>
      <div className="desktop:col-span-5">
        <h3 className="nome-prodotto">{s.nome}</h3>
        <p className="text-muted">{s.descrizione}</p>
      </div>
      <p className="tabular desktop:col-span-2">{s.canoneMensile === null ? 'Su richiesta' : `da ${euro(s.canoneMensile)}/mese`}</p>
      <div ref={azione} className="desktop:col-span-3">
        {rimossaQui && <AvvisoRimozione className="mb-2" />}
        {aggiunto ? (
          <div className="flex flex-wrap items-center gap-x-3">
            <p className="flex items-center gap-2"><Check size={18} strokeWidth={1.5} aria-hidden="true" />Nella selezione</p>
            <button type="button" className="btn btn-ghost !h-11"
              onClick={() => togli(chiave, 'pagina', `${s.nome} rimosso dalla selezione.`)}>
              Rimuovi<span className="sr-only"> {s.nome}</span>
            </button>
          </div>
        ) : (
          <>
            <button type="button" className="btn btn-ghost btn-filo !h-11" aria-disabled={!presente}
              aria-describedby={presente ? undefined : motivo}
              onClick={() => presente && modifica((x) => aggiungiServizio(x, s.id, prodotto, variante),
                (x) => `Aggiunto alla selezione: ${s.nome}. ${vociTesto(x.voci.length)}.`)}>
              Aggiungi<span className="sr-only"> {s.nome}</span>
              <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" className="freccia" />
            </button>
            {!presente && <p id={motivo} className="text-small text-muted">Aggiungi prima questo prodotto</p>}
          </>
        )}
      </div>
    </li>
  );
}
