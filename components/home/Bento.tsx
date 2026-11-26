import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { contenuti } from '@/lib/contenuti';
import { Chip } from '../ui/ChipAmbito';

const riquadro = 'su-grigio area-link relative flex min-h-[200px] flex-col rounded-tile bg-surface-light p-6';

/* Ordine nel codice = ordine su mobile e tablet (come nei wireframe).
   Su desktop la griglia riposiziona: IoT, Servizi, Connettività / Catalogo, Wireless, Video. */
export function Bento() {
  const { ambiti, prodotti } = contenuti();
  const tessera = (id: string, posizione: string) => {
    const a = ambiti.find((x) => x.id === id);
    if (!a) return null;
    const quanti = prodotti.filter((p) => p.ambito === id).length;
    return (
      <li className={`${riquadro} tablet:min-h-[240px] desktop:min-h-[328px] ${posizione}`}>
        <p className="self-start"><Chip colore={a.colore}>{quanti}<span className="sr-only"> prodotti</span></Chip></p>
        <h2 className="mt-auto pt-6 text-h5">
          <Link href={`/prodotti/ambito/${a.id}/`} className="copri">{a.nome}</Link>
        </h2>
        <div className="mt-2 flex items-end justify-between gap-3">
          <p>{a.testoHome}</p>
          <ArrowRight size={24} strokeWidth={1.5} aria-hidden="true" className="freccia" />
        </div>
      </li>
    );
  };
  return (
    <ul className="grid grid-cols-1 gap-tile tablet:grid-cols-2 desktop:grid-cols-4">
      <li className="su-grigio flex min-h-[280px] flex-col rounded-tile bg-surface-light p-6 tablet:col-span-2 tablet:min-h-[328px] desktop:col-start-1 desktop:row-start-2">
        <h2 className="max-w-[14em] text-h4">Il catalogo completo, suddiviso per ambito</h2>
        <p className="mt-4 max-w-[52ch]">Apparati di rete, IoT, videosorveglianza e Wi-Fi, con prezzo di listino IVA esclusa o «Su richiesta».</p>
        <p className="mt-auto pt-6">
          <Link href="/prodotti/" className="btn btn-ghost btn-filo">Sfoglia i prodotti<ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" className="freccia" /></Link>
        </p>
      </li>
      {tessera('iot', 'desktop:col-start-1 desktop:row-start-1')}
      {tessera('connettivita-rete', 'desktop:col-span-2 desktop:col-start-3 desktop:row-start-1')}
      {tessera('wireless', 'desktop:col-start-3 desktop:row-start-2')}
      {tessera('videosorveglianza-accessi', 'desktop:col-start-4 desktop:row-start-2')}
      <li className={`${riquadro} tablet:col-span-2 desktop:col-span-1 desktop:col-start-2 desktop:row-start-1 desktop:min-h-[328px]`}>
        <p className="etichetta">Servizi</p>
        <h2 className="mt-auto pt-6 text-h5"><Link href="/servizi/" className="copri">Servizi</Link></h2>
        <div className="mt-2 flex items-end justify-between gap-3">
          <p>Servizi a canone per i prodotti</p>
          <ArrowRight size={24} strokeWidth={1.5} aria-hidden="true" className="freccia" />
        </div>
      </li>
    </ul>
  );
}
