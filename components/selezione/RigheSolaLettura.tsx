'use client';
import { useCatalogo } from '../ContestoCatalogo';
import { Chip } from '../ui/ChipAmbito';
import { type Riga, nomeRiga, prezzoRiga } from '@/lib/selezione/riepilogo';
import { pezziTesto } from '@/lib/formato';

export const MODELLO_DAL_TECNICO = 'Modello scelto dal tecnico';

/** Seconda riga di una voce: lunghezza e pezzi, canone, oppure la nota delle voci senza prodotto. */
export function dettaglioRiga(r: Riga): string {
  if (r.genere === 'prodotto') return [r.prodotto.funzione ? MODELLO_DAL_TECNICO : r.variante, pezziTesto(r.voce.pezzi)].filter(Boolean).join(' · ');
  if (r.genere === 'servizio') return `Canone ${r.voce.periodo === 'anno' ? 'annuale' : 'mensile'} · × ${r.pezzi} · ${r.madre.nome}`;
  return [r.speciale.nota, r.voce.pezzi ? pezziTesto(r.voce.pezzi) : null].filter(Boolean).join(' · ');
}

export function ChipRiga({ riga }: { riga: Riga }) {
  const { ambiti } = useCatalogo();
  // I servizi hanno il chip «Servizi»: l'ambito resta quello del prodotto a cui sono agganciati.
  if (riga.genere === 'servizio') return <Chip colore="neutro">Servizi</Chip>;
  const a = ambiti[riga.genere === 'prodotto' ? riga.prodotto.ambito : riga.speciale.ambito];
  return <Chip colore={a?.colore ?? 'neutro'}>{a?.nome ?? ''}</Chip>;
}

export function RigheSolaLettura({ righe, className = '', etichetta }: { righe: Riga[]; className?: string; etichetta?: string }) {
  return (
    <ul className={className} aria-label={etichetta}>
      {righe.map((r) => (
        <li key={r.chiave} className={`filetto border-b py-3 ${r.genere === 'servizio' ? 'pl-4' : ''}`}>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <ChipRiga riga={r} />
            <p className="min-w-0 break-words font-semibold">{nomeRiga(r)}</p>
          </div>
          <div className="mt-1 flex items-baseline justify-between gap-3 text-small">
            <span className="tabular min-w-0 text-muted">{dettaglioRiga(r)}</span>
            <span className="tabular flex-none">{prezzoRiga(r)}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
