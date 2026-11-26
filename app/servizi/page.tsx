import type { Metadata } from 'next';
import Link from 'next/link';
import { ElencoServizi } from '@/components/servizi/ElencoServizi';
import { Freccia } from '@/components/ui/Freccia';

export const metadata: Metadata = {
  title: 'Servizi a canone: backup 5G, IP statico, VPN · AlpStore',
  description: 'Connettività IoT, connessione 5G, backup 5G, IP statico, DNS protetto e VPN gestita: servizi a canone da aggiungere agli apparati compatibili.',
};

const PASSI = [
  ['Scegli il prodotto', 'Aggiungi alla selezione un apparato compatibile: un router, un modem o un gateway. Gli apparati compatibili sono indicati in ogni scheda.'],
  ['Aggiungi il servizio', 'Dalla scheda, dalla selezione o da questa pagina scegli il servizio e il canone: mensile, oppure annuale pari a 12 mensilità. Il servizio resta legato al suo prodotto.'],
  ['Invia la richiesta', 'Il nostro team conferma disponibilità e condizioni. I canoni compaiono nel riepilogo, separati dai prodotti e mai sommati tra mensili e annuali.'],
];

const CONSEGNA = [
  ['La linea è di KonnectAlps e viene concessa in uso.', 'Non si cede e non si rivende a terzi senza un accordo scritto.'],
  ['Funziona solo su apparati forniti o approvati da noi.', 'Su altri apparati serve un progetto concordato con noi.'],
  ["Prima dell'attivazione servono i dati dell'azienda.", 'Per legge si identifica il rappresentante con un documento.'],
];

// Tre livelli decorativi, come nel disegno: quello di mezzo ha il colore tenue della connettività.
const LIVELLI = [
  'desktop:ml-0 desktop:mr-16 bg-surface-light',
  'desktop:mx-8 bg-[var(--svc-conn-soft)]',
  'desktop:ml-16 desktop:mr-0 bg-surface-light',
];

export default function Pagina() {
  return (
    <div className="contenitore pb-section pt-section-tight desktop:pt-section">
      <div className="grid gap-4 desktop:grid-cols-12 desktop:items-start desktop:gap-gutter">
        <h1 className="text-h1 desktop:col-span-7">Servizi a canone</h1>
        <p className="desktop:col-span-5">I servizi si aggiungono a un apparato compatibile: non si attivano da soli. Scegli il prodotto, aggiungi i servizi che servono e indica se preferisci il canone mensile o annuale.</p>
      </div>
      <div className="mt-10 desktop:mt-24"><ElencoServizi /></div>

      <section className="mt-section" aria-labelledby="come-si-aggiunge">
        <h2 id="come-si-aggiunge" className="text-h3">Come si aggiunge</h2>
        <ol className="mt-8 grid gap-gutter desktop:grid-cols-3">
          {PASSI.map(([nome, testo], i) => (
            <li key={nome} className="filetto border-t pt-4">
              <p className="tabular text-h4" aria-hidden="true">{i + 1}</p>
              <h3 className="mt-3 text-h5">{nome}</h3>
              <p className="mt-3">{testo}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="prima-della-consegna" className="mt-section scroll-mt-24" aria-labelledby="titolo-consegna">
        <h2 id="titolo-consegna" className="text-h3">Prima della consegna</h2>
        <ul className="mt-8 grid gap-3 desktop:gap-0">
          {CONSEGNA.map(([a, b], i) => (
            <li key={a} className="su-grigio rounded-tile bg-surface-light p-5 desktop:grid desktop:grid-cols-12 desktop:items-center desktop:gap-gutter desktop:rounded-none desktop:bg-transparent desktop:p-0">
              <p className="font-semibold desktop:col-span-3 desktop:font-normal">{a}</p>
              <div aria-hidden="true" className={`relative hidden desktop:col-span-6 desktop:block ${i ? 'desktop:-mt-3' : ''}`}>
                <span className="filetto absolute inset-x-0 top-1/2 border-t" />
                <div className={`relative h-24 rounded-field ${LIVELLI[i]}`} />
              </div>
              <p className="mt-2 desktop:col-span-3 desktop:mt-0">{b}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 desktop:ml-[25%] desktop:w-1/2">
          <p>Le regole complete sono nelle condizioni di servizio: leggile prima di inviare la richiesta.</p>
          <Link href="/documenti/#condizioni-connettivita" className="btn btn-bordo mt-4">Condizioni di connettività<Freccia /></Link>
        </div>
      </section>
    </div>
  );
}
