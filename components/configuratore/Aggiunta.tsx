'use client';
// Uscita: conferma di che cosa è entrato nella selezione. Non è un secondo riepilogo: si invia dalla Selezione.
import Link from 'next/link';
import { CircleCheck } from 'lucide-react';
import { Freccia } from '../ui/Freccia';
import { useCatalogo } from '../ContestoCatalogo';
import type { Selezione } from '@/lib/selezione/logica';
import { type Riga, nomeRiga, prezzoRiga, riepiloga } from '@/lib/selezione/riepilogo';
import { TitoloPasso } from './parti';

function Voce({ riga }: { riga: Riga }) {
  return (
    <li className={`filetto flex items-start justify-between gap-4 border-b py-3 ${riga.genere === 'servizio' ? 'pl-4 tablet:pl-6' : ''}`}>
      <div className="min-w-0">
        <p className="break-words font-semibold">
          {nomeRiga(riga)}
          {riga.genere !== 'speciale' && <span className="tabular whitespace-nowrap font-normal"> × {riga.genere === 'prodotto' ? riga.voce.pezzi : riga.pezzi}</span>}
        </p>
        {riga.genere === 'servizio' && <p className="text-small text-muted">{riga.madre.nome}</p>}
        {riga.genere === 'speciale' && <p className="text-small text-muted">Da valutare con un tecnico</p>}
      </div>
      {riga.genere !== 'speciale' && <p className="tabular flex-none">{prezzoRiga(riga)}</p>}
    </li>
  );
}

export function Aggiunta({ aggiunta }: { aggiunta: Selezione }) {
  const { righe } = riepiloga(aggiunta, useCatalogo());
  const gruppi = [
    { titolo: null, voci: righe.filter((r) => r.genere === 'prodotto') },
    { titolo: 'Servizi aggiunti', voci: righe.filter((r) => r.genere === 'servizio') },
    { titolo: 'Voci da valutare', voci: righe.filter((r) => r.genere === 'speciale') },
  ].filter((g) => g.voci.length > 0);
  return (
    <div className="grid gap-x-gutter gap-y-8 desktop:grid-cols-12 desktop:items-start">
      <div className="desktop:col-span-7">
        <TitoloPasso className="flex items-center gap-3 text-h3 outline-none">
          <CircleCheck size={28} strokeWidth={1.5} aria-hidden="true" className="flex-none" />Soluzione aggiunta
        </TitoloPasso>
        <p className="mt-3 max-w-[70ch]">Le voci sono nella selezione, insieme a quelle già presenti. Rivedi quantità e servizi, poi invia la richiesta.</p>
        {gruppi.map((g) => (
          <section key={g.titolo ?? 'prodotti'} className="mt-8">
            {g.titolo && <h3 className="text-h5">{g.titolo}</h3>}
            <ul className={g.titolo ? 'mt-3' : 'filetto border-t'}>{g.voci.map((r) => <Voce key={r.chiave} riga={r} />)}</ul>
          </section>
        ))}
      </div>
      <div className="desktop:sticky desktop:top-24 desktop:col-span-5">
        <Link href="/selezione/" className="btn btn-primario">Vai alla selezione<Freccia /></Link>
      </div>
    </div>
  );
}
