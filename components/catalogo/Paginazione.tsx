import Link from 'next/link';

export function Paginazione({ corrente, pagine, totale, indirizzo, vai }:
  { corrente: number; pagine: number; totale: number; indirizzo: (n: number) => string; vai?: (n: number) => void }) {
  const link = (n: number, classe: string, contenuto: React.ReactNode, extra: Record<string, string> = {}) => (
    <Link href={indirizzo(n)} className={classe} {...extra}
      onClick={vai ? (e) => { if (!e.metaKey && !e.ctrlKey && !e.shiftKey) { e.preventDefault(); vai(n); } } : undefined}>
      {contenuto}
    </Link>
  );
  const passo = (testo: string, n: number, attivo: boolean) =>
    attivo ? link(n, 'btn btn-bordo btn-sm max-tablet:!px-3', testo)
      : <span aria-disabled="true" className="btn btn-bordo btn-sm max-tablet:!px-3" aria-hidden="true">{testo}</span>;
  return (
    <nav aria-label="Pagine del catalogo" className="mt-12 grid items-center gap-y-3 large:grid-cols-[1fr_auto_1fr]">
      {/* Il testo di stato completo non sta nello spazio disegnato: su schermi stretti va sopra i comandi. */}
      <p className="tabular text-small text-muted max-tablet:sr-only max-large:text-center">
        Pagina {corrente} di {pagine} · {totale} prodotti
      </p>
      <div className="flex items-center justify-between gap-1 tablet:justify-center">
        {passo('Precedente', corrente - 1, corrente > 1)}
        <ul className="flex gap-1 max-tablet:hidden">
          {Array.from({ length: pagine }, (_, i) => i + 1).map((n) => (
            <li key={n}>
              {link(n, `tabular flex size-11 items-center justify-center rounded-pill font-medium ${n === corrente ? 'bg-ink text-paper' : 'bg-surface-light hover:bg-surface-light-active'}`,
                <><span className="sr-only">Pagina </span>{n}</>, n === corrente ? { 'aria-current': 'page' } : {})}
            </li>
          ))}
        </ul>
        <p className="tabular tablet:hidden" aria-hidden="true">{corrente} di {pagine}</p>
        {passo('Successiva', corrente + 1, corrente < pagine)}
      </div>
    </nav>
  );
}
