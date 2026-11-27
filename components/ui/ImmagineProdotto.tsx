import { Image as Icona } from 'lucide-react';
import type { Immagine } from '@/lib/contenuti';

/** Immagine ottimizzata, oppure segnaposto neutro con le stesse proporzioni. */
export function ImmagineProdotto({ immagine, className = '', dimensioni, priorita = false }:
  { immagine: Immagine | null; className?: string; dimensioni: string; priorita?: boolean }) {
  if (!immagine) {
    return (
      <div className={`segnaposto flex items-center justify-center ${className}`} aria-hidden="true">
        <Icona size={32} strokeWidth={1.5} className="text-muted" />
      </div>
    );
  }
  const grande = immagine.versioni[immagine.versioni.length - 1];
  return (
    <div className={`overflow-hidden ${className}`}>
      {/* <picture> evita che React precarichi la foto: succedeva anche solo preparando in anticipo una pagina collegata,
          e la scaricava dove non si vede. La foto resta immediata perché è già nell'HTML. */}
      <picture className="contents">
        {/* Export statico: niente ottimizzazione di Next, le versioni sono preparate da scripts/prepara.mjs */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={grande.url}
          srcSet={immagine.versioni.map((v) => `${v.url} ${v.w}w`).join(', ')}
          sizes={dimensioni}
          alt={immagine.alt}
          width={immagine.larghezza}
          height={immagine.altezza}
          loading={priorita ? 'eager' : 'lazy'}
          decoding="async"
          className="h-full w-full object-contain"
        />
      </picture>
    </div>
  );
}
