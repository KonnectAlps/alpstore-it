import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { contenuti, ambito } from '@/lib/contenuti';
import { Chip } from '@/components/ui/ChipAmbito';
import { inLettere } from '@/lib/formato-numeri';

export function generateMetadata(): Metadata {
  const n = contenuti().esempi.length;
  return {
    title: 'Esempi di soluzione: backup 5G, VPN e IoT · AlpStore',
    // Il numero si conta dai file in content/esempi/.
    description: `${inLettere(n)} esempi reali: backup 5G con IP statico nei negozi, impianti in zona di confine, accesso remoto con VPN, accessi e parcheggi.`,
  };
}

export default function Pagina() {
  return (
    <div className="contenitore pb-section pt-section-tight desktop:pt-section">
      <h1 className="text-h1 desktop:w-8/12">Esempi di soluzione</h1>
      <ul className="mt-10 grid gap-tile tablet:grid-cols-2 desktop:mt-24">
        {contenuti().esempi.map((e) => {
          const a = ambito(e.ambito);
          return (
            <li key={e.slug} className="su-grigio area-link relative flex min-h-[240px] flex-col rounded-tile bg-surface-light p-6">
              <p className="etichetta text-muted">{e.stato}</p>
              <p className="mt-3"><Chip colore={a.colore}>{a.nome}</Chip></p>
              <h2 className="mt-5 max-w-[22ch] text-h5"><Link href={`/esempi/${e.slug}/`} className="copri">{e.titoloScheda}</Link></h2>
              <p className="mt-3 max-w-[62ch]">{e.testoElenco}</p>
              <ArrowRight size={24} strokeWidth={1.5} aria-hidden="true" className="freccia mt-auto self-end" />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
