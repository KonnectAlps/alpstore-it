import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { contenuti, immagineProdotto } from '@/lib/contenuti';
import { Chip } from '@/components/ui/ChipAmbito';
import { Freccia } from '@/components/ui/Freccia';
import { ImmagineProdotto } from '@/components/ui/ImmagineProdotto';

export const metadata: Metadata = {
  title: 'AlpStore · Alps IoT, 5G, telecamere e sensori gestiti per aziende · Trentino-Alto Adige',
  description: 'Configurato da noi. Controllato da te. Alps IoT e 5G, telecamere e sensori per aziende e pubblica amministrazione: li prepariamo, li proteggiamo e li monitoriamo noi.',
};

const PASSI = [
  ['Ci racconti il progetto', 'Scegli il caso d’uso, quanti mezzi o sedi, cosa vuoi vedere.'],
  ['Prepariamo tutto', 'Connettività, router, telecamere e sensori configurati e protetti da noi.'],
  ['Spediamo o installiamo', 'Arriva pronto da accendere, oppure veniamo noi in sede.'],
  ['Lo seguiamo noi', 'Monitoraggio, avvisi e aggiornamenti. Tu controlli dal portale.'],
];

const PREZZI: { nome: string; da?: boolean; prezzo: string; testo: string }[] = [
  { nome: 'Linee 5G', da: true, prezzo: '19,90 €', testo: '300 GB 19,90 € · 500 GB 22,90 € · 1 TB 26,90 €. Linea principale o backup. Configurazione 19 €.' },
  { nome: 'Alps IoT', da: true, prezzo: '3,90 €', testo: '500 MB 3,90 € · 1 GB 4,90 € per linea. I dati si sommano tra tutte le linee dell’azienda. Monitoraggio sempre incluso, sul nostro APN dedicato. Configurazione 10 €.' },
  { nome: 'IP statico pubblico', prezzo: '3 €', testo: 'Sempre a parte, mai incluso nelle linee. Configurazione 10 €. Sulle linee 5G arriva con un collegamento sicuro L2TP.' },
  { nome: 'IP privato statico', prezzo: '2 €', testo: 'Per Alps IoT: l’impianto si raggiunge solo dalla tua rete, con una VPN gestita da noi. Configurazione 10 €.' },
  { nome: 'Router e gateway gestiti', prezzo: '5 €', testo: 'A noleggio, configurati e monitorati. Più un’attivazione una tantum a partire da 49 €, in base all’apparato.' },
  { nome: 'DNS protetto', da: true, prezzo: '2 €', testo: 'Per linea o dispositivo: malware e phishing bloccati. Prova gratis 15 giorni.' },
];

const SICUREZZA = [
  ['Nessun apparato esposto su internet', 'IoT e dispositivi lavorano in rete privata o in VPN gestita da noi.'],
  ['DNS protetto', 'Blocca malware, phishing e siti pericolosi.'],
  ['Password e aggiornamenti li gestiamo noi', 'Niente credenziali di fabbrica, firmware sempre aggiornato.'],
  ['Allarmi veri', 'Avviso se un apparato va offline o un valore esce dai limiti.'],
  ['Report periodico', 'Cosa è successo, cosa abbiamo sistemato, cosa controllare.'],
];

const PORTALE = [
  ['Tutto in una schermata', 'Connettività, router, telecamere e sensori, sede per sede.'],
  ['Consumi e soglie', 'Avviso all’80% del piano, prima che sia tardi.'],
  ['Riordini in un clic', 'Altre linee o apparati, già configurati come gli altri.'],
  ['Anche sul telefono', 'Stato e avvisi sempre con te.'],
];

/* Foto per caso d'uso e per ambito (foto provvisorie del catalogo, diritti da confermare) */
const FOTO_CASO: Record<string, string> = {
  'mezzi-e-furgoni': 'teltonika-rutm50', 'celle-frigo': 'unifi-superlink-environmental',
  'telecamere-in-cantiere': 'unifi-g6-bullet', 'punti-vendita': 'unifi-g6-dome',
  'controllo-accessi': 'unifi-access-g2-reader', 'linea-di-riserva': 'mikrotik-chateau-5g-r17-ax',
  'macchinari-e-impianti': 'teltonika-trb500', 'parcheggi-e-piazzali': 'unifi-ai-lpr',
  'rifugi-e-strutture-isolate': 'mikrotik-atl-5g-r16', 'connessione-5g': 'mikrotik-lamp-5g-r16',
  'chi-lavora-da-solo': 'mikrotik-tg-bt5-out',
};
const FOTO_AMBITO: Record<string, string> = {
  iot: 'mikrotik-knot', 'connettivita-rete': 'mikrotik-chateau-5g-r17-ax',
  wireless: 'unifi-access-point-u7-pro', 'videosorveglianza-accessi': 'unifi-g6-turret',
};

export default function Home() {
  const { esempi, ambiti, prodotti, configuratore } = contenuti();
  const casi = configuratore.casi;
  const foto = (slug: string) => {
    const p = prodotti.find((x) => x.slug === slug);
    return p ? immagineProdotto(p) : null;
  };
  const ambitiHome = ['connettivita-rete', 'iot', 'videosorveglianza-accessi', 'wireless']
    .map((id) => ambiti.find((a) => a.id === id)!).filter(Boolean);

  return (
    <div className="contenitore">
      {/* Apertura: tipografia grande come KonnectAlps, tre apparati in vetrina */}
      <section className="grid items-end gap-x-gutter gap-y-8 pt-section-tight desktop:grid-cols-12 desktop:pt-section">
        <div className="desktop:col-span-7">
          <p className="etichetta menta">by KonnectΛlps · solo aziende e pubblica amministrazione</p>
          <h1 className="mt-4 text-h1">Configurato da noi.<br /><span className="menta">Controllato da te.</span></h1>
        </div>
        <div className="desktop:col-span-5">
          <p className="max-w-[46ch] text-lead">Alps IoT e 5G, telecamere e sensori per la tua azienda. Li prepariamo, li proteggiamo e li monitoriamo noi. Tu li vedi tutti in un unico portale.</p>
          <div className="mt-6 flex flex-col items-start gap-3 tablet:flex-row tablet:flex-wrap">
            <Link href="/configuratore/" className="btn btn-primario">Progetta la tua soluzione<Freccia /></Link>
            <Link href="#casi" className="btn btn-bordo">Guarda i casi d’uso<Freccia /></Link>
          </div>
        </div>
      </section>

      <section aria-label="Gli apparati che configuriamo" className="pt-section-tight">
        <ul className="grid grid-cols-2 gap-tile desktop:grid-cols-4">
          {['mikrotik-chateau-5g-r17-ax', 'unifi-g6-bullet', 'mikrotik-knot', 'unifi-access-point-u7-pro'].map((s, i) => (
            <li key={s} className={i > 1 ? 'hidden desktop:block' : ''}>
              <ImmagineProdotto immagine={foto(s)} priorita className="fondo-foto aspect-[4/3] w-full rounded-tile p-6" dimensioni="(min-width:1024px) 25vw, 50vw" />
            </li>
          ))}
        </ul>
        <p className="mt-4 flex flex-wrap gap-x-8 gap-y-2 etichetta text-muted">
          <span><span className="menta">Λ</span> Configurato</span><span><span className="menta">Λ</span> Protetto</span><span><span className="menta">Λ</span> Monitorato</span>
        </p>
      </section>

      {/* Come funziona: pausa chiara, nero e menta */}
      <section aria-labelledby="come-funziona" className="pausa pt-section">
        <h2 id="come-funziona" className="text-h2">Come funziona</h2>
        <ol className="mt-12 grid gap-x-gutter tablet:grid-cols-2 tablet:gap-y-12 desktop:grid-cols-4">
          {PASSI.map(([titolo, testo], i) => (
            <li key={titolo} className="filetto grid grid-cols-[32px_1fr] content-start gap-x-6 border-t py-6 tablet:block tablet:pb-0">
              <span className="font-display tabular text-[32px] leading-none" aria-hidden="true">0{i + 1}</span>
              <div className="tablet:mt-5">
                <h3 className="text-h5">{titolo}</h3>
                <p className="mt-3 text-muted">{testo}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Due rami: tessere con foto (non più piatte) */}
      <section aria-labelledby="rami" className="pt-section">
        <p className="etichetta menta">Due rami, un solo portale</p>
        <h2 id="rami" className="mt-3 max-w-[18ch] text-h2">Non vendiamo pezzi. Consegniamo soluzioni che funzionano.</h2>
        <ul className="mt-12 grid gap-tile tablet:grid-cols-2 desktop:grid-cols-4">
          {ambitiHome.map((a, i) => (
            <li key={a.id} className={`su-grigio area-link card-menta relative flex flex-col overflow-hidden rounded-tile bg-surface-light ${i === 0 ? 'desktop:col-span-2 desktop:row-span-2' : ''} ${i === 3 ? 'desktop:col-span-2' : ''}`}>
              <ImmagineProdotto immagine={foto(FOTO_AMBITO[a.id])} className={`fondo-foto w-full p-6 ${i === 0 ? 'aspect-[4/3] desktop:aspect-auto desktop:flex-1' : 'aspect-[16/10]'}`} dimensioni="(min-width:1024px) 50vw, 100vw" />
              <div className="flex flex-col p-6">
                <h3 className={i === 0 ? 'text-h4' : 'text-h5'}><Link href={`/prodotti/ambito/${a.id}/`} className="copri">{a.nome}</Link></h3>
                <div className="mt-2 flex items-end justify-between gap-3">
                  <p className="text-muted">{a.testoVista}</p>
                  <ArrowRight size={24} strokeWidth={1.5} aria-hidden="true" className="freccia shrink-0" />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Prezzi: solo «a partire da», senza vincolo di durata */}
      <section aria-labelledby="prezzi" className="pt-section">
        <p className="etichetta menta">Prezzi · senza vincolo di durata</p>
        <h2 id="prezzi" className="mt-3 text-h2">Quanto costa, detto chiaro.</h2>
        <ul className="mt-12 grid gap-tile tablet:grid-cols-2 desktop:grid-cols-3">
          {PREZZI.map((p) => (
            <li key={p.nome} className="su-grigio card-menta flex flex-col rounded-card bg-surface-light p-6">
              <p className="etichetta text-muted">{p.nome}</p>
              {p.da && <p className="mt-4 text-small text-muted">a partire da</p>}
              <p className={`font-display tabular text-[56px] leading-none ${p.da ? 'mt-1' : 'mt-4'}`}>{p.prezzo}<span className="ml-2 font-sans text-small font-normal text-muted">al mese</span></p>
              <p className="mt-4 text-small text-muted">{p.testo}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-[90ch] text-small text-muted"><strong className="menta">APN dedicato:</strong> tutte le linee Alps IoT entrano in rete dal nostro ingresso riservato, non da quello pubblico. Alps IoT oltre il volume comune 3 € per GB in Italia; linee 5G oltre il taglio +100 GB a 5 €, mai bloccate. Per progetti con molte linee l’offerta arriva entro 48 ore lavorative.</p>
      </section>

      {/* Casi d'uso: ogni scheda porta al configuratore già impostato */}
      <section id="casi" aria-labelledby="casi-titolo" className="pt-section">
        <p className="etichetta menta">Casi d’uso</p>
        <h2 id="casi-titolo" className="mt-3 text-h2">Parti da quello che ti serve.</h2>
        <p className="mt-4 max-w-[60ch] text-lead text-muted">Non serve sapere cos’è un APN. Scegli il caso più vicino al tuo: il resto lo progettiamo insieme.</p>
        <ul className="mt-12 grid grid-cols-1 gap-tile tablet:grid-cols-2 desktop:grid-cols-4">
          {(casi ?? []).map((c) => (
            <li key={c.id} className="su-grigio area-link card-menta relative flex flex-col overflow-hidden rounded-card bg-surface-light">
              <ImmagineProdotto immagine={FOTO_CASO[c.id] ? foto(FOTO_CASO[c.id]) : null} className="fondo-foto aspect-[16/10] w-full p-5" dimensioni="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" />
              <div className="flex flex-1 flex-col p-5">
                <p className="etichetta menta">{c.chip}</p>
                <h3 className="mt-2 text-h5"><Link href={`/configuratore/?caso=${c.id}`} className="copri">{c.titolo}</Link></h3>
                <p className="mt-2 text-small text-muted">{c.testo}</p>
                <p className="mt-auto pt-4 text-small font-medium">Configura <ArrowRight size={16} className="freccia inline" aria-hidden="true" /></p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Sicurezza */}
      <section aria-labelledby="sicurezza" className="grid gap-x-gutter gap-y-10 pt-section desktop:grid-cols-12">
        <div className="desktop:col-span-6">
          <p className="etichetta menta">Sicurezza</p>
          <h2 id="sicurezza" className="mt-3 text-h2">Un IoT non controllato è una porta aperta.</h2>
          <p className="mt-6 max-w-[52ch] text-lead">A ottobre 2026, in Francia, i controller delle celle frigorifere di centinaia di supermercati sono stati manomessi da internet. Il 2 novembre una seconda ondata ha colpito anche l’Italia: celle arrivate fino a 50 °C.</p>
          <p className="mt-4 max-w-[52ch] text-muted">Gli apparati colpiti erano raggiungibili da internet. Da noi questo non succede, perché ogni apparato vive in una rete privata e lo seguiamo noi, ogni giorno.</p>
          <p className="mt-4 text-small text-muted">Fonti: CERT-FR, ICT Security Magazine, Il Post (ottobre e novembre 2026).</p>
        </div>
        <ul className="grid content-start gap-3 desktop:col-span-6">
          {SICUREZZA.map(([t, d]) => (
            <li key={t} className="su-grigio card-menta flex gap-4 rounded-card bg-surface-light p-5">
              <ShieldCheck size={22} strokeWidth={1.5} className="menta mt-0.5 shrink-0" aria-hidden="true" />
              <div><p className="font-medium">{t}</p><p className="mt-1 text-small text-muted">{d}</p></div>
            </li>
          ))}
        </ul>
      </section>

      {/* Portale */}
      <section aria-labelledby="portale" className="pausa pt-section">
        <p className="etichetta">Il portale</p>
        <h2 id="portale" className="mt-3 max-w-[20ch] text-h2">Non ti vendiamo una linea. Ti diamo il controllo di tutte.</h2>
        <p className="mt-4 max-w-[60ch] text-lead text-muted">Chi ha decine di linee spesso non sa quali sono attive, dove sono e quanto consumano. Nel portale AlpStore le vedi tutte, insieme a telecamere e sensori.</p>
        <ol className="mt-12 grid gap-x-gutter tablet:grid-cols-2 desktop:grid-cols-4">
          {PORTALE.map(([t, d]) => (
            <li key={t} className="filetto border-t py-6"><h3 className="text-h5">{t}</h3><p className="mt-3 text-muted">{d}</p></li>
          ))}
        </ol>
        <p className="mt-8"><Link href="/configuratore/" className="btn btn-primario">Progetta la tua soluzione<Freccia /></Link></p>
      </section>

      {/* Esempi reali */}
      <section aria-labelledby="esempi" className="py-section">
        <h2 id="esempi" className="text-h2">Esempi di soluzione</h2>
        <ul className="mt-12 grid gap-tile tablet:grid-cols-2 desktop:grid-cols-4 desktop:gap-gutter">
          {esempi.filter((e) => e.inHome).map((e) => {
            const a = ambiti.find((x) => x.id === e.ambito)!;
            return (
              <li key={e.slug} className="su-grigio area-link card-menta relative flex min-h-[200px] flex-col rounded-card bg-surface-light p-5">
                <p className="etichetta text-muted">{e.stato}</p>
                <p className="mt-2"><Chip colore={a.colore}>{a.nome}</Chip></p>
                <h3 className="nome-prodotto mt-4"><Link href={`/esempi/${e.slug}/`} className="copri">{e.titoloScheda}</Link></h3>
                <p className="mt-2 text-small text-muted">{e.testoScheda}</p>
              </li>
            );
          })}
          <li className="su-grigio area-link card-menta relative flex min-h-[120px] flex-col justify-between rounded-card bg-surface-light p-5 tablet:min-h-[200px]">
            <h3 className="nome-prodotto"><Link href="/esempi/" className="copri">Tutti gli esempi</Link></h3>
            <ArrowRight size={24} strokeWidth={1.5} aria-hidden="true" className="freccia self-end" />
          </li>
        </ul>
      </section>
    </div>
  );
}
