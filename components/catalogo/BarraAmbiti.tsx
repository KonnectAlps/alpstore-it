import Link from 'next/link';
import { ambitiDelCatalogo } from '@/lib/contenuti';

/** Barra di orientamento del catalogo. `attivo` = id dell'ambito, oppure "tutti". */
export function BarraAmbiti({ attivo, className = '' }: { attivo: string; className?: string }) {
  const voci = [{ id: 'tutti', nome: 'Tutti', href: '/prodotti/' },
    ...ambitiDelCatalogo().map((a) => ({ id: a.id, nome: a.nome, href: `/prodotti/ambito/${a.id}/` }))];
  return (
    <nav aria-label="Ambiti del catalogo" className={`filetto border-b bg-paper ${className}`}>
      <ul className="contenitore flex gap-6 overflow-x-auto [scrollbar-width:none]">
        {voci.map((v) => (
          <li key={v.id} className="flex-none">
            <Link href={v.href} aria-current={v.id === attivo ? 'true' : undefined}
              className="flex h-12 min-w-target items-center justify-center border-b-2 border-transparent font-medium hover:border-[var(--hairline-light)] aria-[current]:border-ink">
              {v.nome}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
