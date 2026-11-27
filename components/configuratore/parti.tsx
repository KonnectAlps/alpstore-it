'use client';
// Pezzi comuni ai passi del configuratore.
import Link from 'next/link';
import { useState } from 'react';
import { Info } from 'lucide-react';

/** Titolo di un passo: riceve il focus quando si cambia passo. */
export function TitoloPasso({ children, className = 'text-h3' }: { children: React.ReactNode; className?: string }) {
  return <h2 data-titolo-passo tabIndex={-1} className={`outline-none ${className}`}>{children}</h2>;
}

const PASSI = ['Caso', 'Quantità', 'Soluzione'];

export function Passi({ corrente, ricomincia }: { corrente: 1 | 2 | 3; ricomincia: () => void }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-gutter gap-y-3">
      <ol aria-label="Passi" className="flex w-full items-start gap-2 tablet:w-auto tablet:flex-1 tablet:items-center tablet:gap-4">
        {PASSI.map((nome, i) => {
          const n = i + 1;
          const fatto = n < corrente;
          return (
            <li key={nome} aria-current={n === corrente ? 'step' : undefined} className="flex flex-1 items-center gap-2 tablet:flex-none tablet:gap-4">
              {i > 0 && <span aria-hidden="true" className="filetto hidden w-16 border-t tablet:block desktop:w-24" />}
              <span className="flex flex-col items-start gap-2 tablet:flex-row tablet:items-center">
                <span aria-hidden="true" className={`tabular flex size-7 flex-none items-center justify-center rounded-pill text-small font-semibold ${
                  n === corrente ? 'bg-ink text-paper' : fatto ? 'bg-muted text-paper' : 'bg-surface-light text-ink'}`}>{n}</span>
                <span className={`text-small ${n === corrente ? 'font-semibold' : ''}`}>{nome}{fatto && <span className="sr-only">, completato</span>}</span>
              </span>
            </li>
          );
        })}
      </ol>
      <button type="button" className="btn btn-bordo btn-sm" onClick={ricomincia}>Ricomincia</button>
    </div>
  );
}

export function Nota({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex gap-3 ${className}`}>
      <Info size={20} strokeWidth={1.5} aria-hidden="true" className="mt-0.5 flex-none" />
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export const LinkInRiga = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link href={href} className="link">{children}</Link>
);

/** Campo per un numero intero. Mentre si scrive può restare vuoto: passa avanti solo un numero valido. */
export function CampoNumero({ valore, min, max, cambia, etichetta, id, className = 'w-[90px]' }: {
  valore: number; min: number; max: number; cambia: (n: number) => void; etichetta: string; id?: string; className?: string;
}) {
  const [bozza, setBozza] = useState<string | null>(null);
  return (
    <input id={id} type="number" inputMode="numeric" min={min} max={max} aria-label={etichetta} value={bozza ?? String(valore)}
      className={`campo tabular ${className}`}
      onChange={(e) => {
        setBozza(e.target.value);
        const n = Number(e.target.value);
        if (e.target.value.trim() && Number.isInteger(n) && n >= min && n <= max) cambia(n);
      }}
      onBlur={() => setBozza(null)} />
  );
}
