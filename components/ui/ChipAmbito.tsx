import type { Colore } from '@/lib/contenuti/tipi';

/** Il colore non va mai da solo: il chip porta sempre il nome intero. */
export function Chip({ colore, children }: { colore: Colore; children: React.ReactNode }) {
  const testo = typeof children === 'string' ? children.replace('Videosorveglianza', 'Video\u00ADsorveglianza') : children;
  return <span className={`chip chip-${colore}`}>{testo}</span>;
}
