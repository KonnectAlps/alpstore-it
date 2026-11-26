'use client';
import { Chip } from '../ui/ChipAmbito';
import { useCatalogo } from '../ContestoCatalogo';
import { useAzioneServizio } from './AzioneServizio';
import { useSelezione } from '@/lib/selezione/store';
import type { ServizioBrowser } from '@/lib/catalogo-browser';
import { euro } from '@/lib/formato';

function RigaServizio({ servizio }: { servizio: ServizioBrowser }) {
  const ambito = useCatalogo().ambiti[servizio.ambito];
  const { comando, sotto } = useAzioneServizio(servizio);
  return (
    <li id={servizio.id} data-riga-servizio className="filetto scroll-mt-24 border-b py-5">
      <div className="grid items-start gap-3 desktop:grid-cols-12 desktop:gap-x-gutter">
        <div className="desktop:col-span-2"><Chip colore={ambito.colore}>{ambito.nome}</Chip></div>
        <div className="desktop:col-span-5">
          <h2 className="nome-prodotto">{servizio.nome}</h2>
          <p className="mt-1">{servizio.descrizione}</p>
        </div>
        <p className="tabular font-semibold desktop:col-span-2">
          {servizio.canoneMensile === null ? 'Su richiesta' : `da ${euro(servizio.canoneMensile)}/mese`}
        </p>
        <div className="desktop:col-span-3">{comando}</div>
        <div className="empty:hidden desktop:col-span-10 desktop:col-start-3">{sotto}</div>
      </div>
    </li>
  );
}

export function ElencoServizi() {
  const servizi = Object.values(useCatalogo().servizi);
  const { annuncio } = useSelezione();
  return (
    <>
      <p className="sr-only" role="status">{annuncio}</p>
      <ul data-zona-servizi className="filetto border-t">{servizi.map((s) => <RigaServizio key={s.id} servizio={s} />)}</ul>
    </>
  );
}
