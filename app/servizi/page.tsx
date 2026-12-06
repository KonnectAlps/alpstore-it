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
  ['Linea in uso', 'La linea è di KonnectAlps e viene concessa in uso. Non si cede e non si rivende a terzi senza un accordo scritto.'],
  ['Apparati approvati', 'Funziona solo su apparati forniti o approvati da noi. Su altri apparati serve un progetto concordato con noi.'],
  ['Dati e documenti', "Prima dell'attivazione servono i dati dell'azienda. Per legge si identifica il rappresentante con un documento."],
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
        <ol className="mt-8 grid gap-gutter tablet:grid-cols-2 desktop:grid-cols-3">
          {CONSEGNA.map(([titolo, testo], i) => (
            <li key={titolo} className="su-grigio flex flex-col rounded-tile bg-surface-light p-6 tablet:last:col-span-2 desktop:last:col-span-1">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="tabular flex size-8 flex-none items-center justify-center rounded-pill bg-ink text-small font-semibold text-paper">
                  {i + 1}
                </span>
                <span className="etichetta text-muted">Fase {i + 1}</span>
              </div>
              <h3 className="mt-4 text-h5">{titolo}</h3>
              <p className="mt-3 text-muted">{testo}</p>
            </li>
          ))}
        </ol>
        <div className="su-grigio mt-gutter flex flex-col gap-4 rounded-tile bg-surface-light p-6 tablet:flex-row tablet:items-center tablet:justify-between tablet:gap-gutter">
          <div className="min-w-0">
            <h3 className="nome-prodotto">Condizioni complete del servizio</h3>
            <p className="mt-1 max-w-[62ch] text-muted">Consulta le regole su concessione della linea, apparati ammessi e documenti richiesti prima di inviare la richiesta.</p>
          </div>
          <Link href="/documenti/#condizioni-connettivita" className="btn btn-bordo btn-a-capo w-full flex-none tablet:w-auto">
            Condizioni di connettività<Freccia />
          </Link>
        </div>
      </section>
    </div>
  );
}
