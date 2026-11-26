import { ExternalLink } from 'lucide-react';

export function LinkEsterno({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <ExternalLink size={16} strokeWidth={1.5} aria-hidden="true" />
      <span className="sr-only">si apre in una nuova scheda</span>
    </a>
  );
}
