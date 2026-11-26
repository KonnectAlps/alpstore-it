import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { contenuti } from '@/lib/contenuti';
import { Bento } from '@/components/home/Bento';
import { Chip } from '@/components/ui/ChipAmbito';
import { Freccia } from '@/components/ui/Freccia';

export const metadata: Metadata = {
  title: 'AlpStore · Router 5G, IoT e videosorveglianza per imprese',
  description: 'Catalogo di KonnectAlps per imprese ed enti pubblici: router 5G, IoT, Wi-Fi e telecamere. Prezzi di listino IVA esclusa: scegli e invia la richiesta.',
};

const PASSI = [
  ['Scegli i prodotti', 'Sfoglia il catalogo per ambito o parti dal configuratore. Ogni scheda riporta il prezzo di listino IVA esclusa o «Su richiesta».'],
  ['Componi la selezione', 'La selezione non è un carrello: sul sito non si paga nulla e le voci si modificano finché non è inviata.'],
  ['Invia la richiesta', 'Inserisci i contatti e invia. Il nostro team ti ricontatta nei prossimi giorni lavorativi per confermare disponibilità e condizioni.'],
  ['Prima della consegna', 'Per alcuni prodotti servono documenti o apparati approvati: te lo diciamo prima, nella scheda e nel riepilogo.'],
];

// Ordine di visualizzazione dei marchi; quelli nuovi si aggiungono in coda da soli.
const ORDINE_MARCHI = ['UniFi', 'Teltonika', 'MikroTik', 'ZTE'];

export default function Home() {
  const { esempi, ambiti, prodotti } = contenuti();
  const posto = (m: string) => { const i = ORDINE_MARCHI.indexOf(m); return i < 0 ? ORDINE_MARCHI.length : i; };
  const marchi = [...new Set(prodotti.map((p) => p.marca))].sort((a, b) => posto(a) - posto(b) || a.localeCompare(b, 'it'));

  return (
    <div className="contenitore">
      <section className="grid items-end gap-x-gutter gap-y-6 pt-section-tight desktop:grid-cols-12 desktop:pt-section">
        <h1 className="text-h1 desktop:col-span-7">Connettività, IoT e videosorveglianza per imprese ed enti pubblici</h1>
        <div className="desktop:col-span-5">
          <p className="max-w-[52ch] text-lead">Catalogo di KonnectAlps: scegli apparati e servizi, componi la selezione, invia la richiesta. Ti ricontattiamo; il sito non incassa nulla.</p>
          <div className="mt-6 flex flex-col items-start gap-3 tablet:flex-row tablet:flex-wrap">
            <Link href="/configuratore/" className="btn btn-primario w-full tablet:w-auto tablet:min-w-[204px]">Configura ora<Freccia /></Link>
            <Link href="/prodotti/" className="btn btn-bordo w-full tablet:w-auto">Sfoglia i prodotti<Freccia /></Link>
          </div>
        </div>
      </section>

      <section aria-label="Catalogo per ambito" className="pt-section">
        <Bento />
      </section>

      <section aria-labelledby="come-funziona" className="pausa pt-section">
        <h2 id="come-funziona" className="text-h2">Come funziona</h2>
        <ol className="mt-12 grid gap-x-gutter tablet:grid-cols-2 tablet:gap-y-12 desktop:grid-cols-4">
          {PASSI.map(([titolo, testo], i) => (
            <li key={titolo} className="filetto grid grid-cols-[32px_1fr] content-start gap-x-6 border-t py-6 tablet:block tablet:pb-0">
              <span className="font-display tabular text-[32px] leading-none" aria-hidden="true">{i + 1}</span>
              <div className="tablet:mt-5">
                <h3 className="text-h5">{titolo}</h3>
                <p className="mt-3 text-muted">{testo}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="esempi" className="pt-section">
        <h2 id="esempi" className="text-h2">Esempi di soluzione</h2>
        <ul className="mt-12 grid gap-tile tablet:grid-cols-2 desktop:grid-cols-4 desktop:gap-gutter">
          {esempi.filter((e) => e.inHome).map((e) => {
            const a = ambiti.find((x) => x.id === e.ambito)!;
            return (
              <li key={e.slug} className="su-grigio area-link relative flex min-h-[200px] flex-col rounded-card bg-surface-light p-4">
                <p className="etichetta text-muted">{e.stato}</p>
                <p className="mt-2"><Chip colore={a.colore}>{a.nome}</Chip></p>
                <h3 className="nome-prodotto mt-4"><Link href={`/esempi/${e.slug}/`} className="copri">{e.titoloScheda}</Link></h3>
                <p className="mt-2 text-small text-muted">{e.testoScheda}</p>
              </li>
            );
          })}
          <li className="su-grigio area-link relative flex min-h-[120px] flex-col justify-between rounded-card bg-surface-light p-4 tablet:min-h-[200px]">
            <h3 className="nome-prodotto"><Link href="/esempi/" className="copri">Tutti gli esempi</Link></h3>
            <ArrowRight size={24} strokeWidth={1.5} aria-hidden="true" className="freccia self-end" />
          </li>
        </ul>
      </section>

      {/* Marchi in testo: i diritti d'uso dei loghi non sono confermati. */}
      <section aria-label={`Marchi presenti nel catalogo: ${marchi.join(', ')}`} className="py-section">
        <ul className="grid grid-cols-2 gap-gutter tablet:flex tablet:flex-wrap tablet:gap-x-12">
          {marchi.map((m) => <li key={m} className="min-w-[120px] font-semibold text-muted">{m}</li>)}
        </ul>
      </section>
    </div>
  );
}
