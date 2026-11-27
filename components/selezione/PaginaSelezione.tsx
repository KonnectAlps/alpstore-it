'use client';
import Link from 'next/link';
import { Fragment, useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Freccia } from '../ui/Freccia';
import { Chip } from '../ui/ChipAmbito';
import { useCatalogo } from '../ContestoCatalogo';
import { ModuloRichiesta } from '../modulo/ModuloRichiesta';
import { useAzioneServizio, useBersagli } from '../servizi/AzioneServizio';
import { useSelezione, modifica, togli, nuovaSelezione, segnaInviata } from '@/lib/selezione/store';
import { cambiaPezzi, cambiaPeriodo, PEZZI_MASSIMI } from '@/lib/selezione/logica';
import { riepiloga, nomeRiga, prezzoRiga, type Riga } from '@/lib/selezione/riepilogo';
import type { ServizioBrowser } from '@/lib/catalogo-browser';
import { euro, giornoMese } from '@/lib/formato';
import { AvvisoRimozione } from './AvvisoRimozione';
import { ChipRiga, RigheSolaLettura, MODELLO_DAL_TECNICO } from './RigheSolaLettura';
import { ZoneSegnate } from './ZoneSegnate';
import { Subtotali } from './Subtotali';
import { stampaDocumento } from './Documento';
import { useRouter } from 'next/navigation';

function Pezzi({ chiave, nome, valore }: { chiave: string; nome: string; valore: number }) {
  // Mentre si scrive il campo può restare vuoto: si salva solo un numero valido.
  const [bozza, setBozza] = useState<string | null>(null);
  return (
    <label className="flex items-center gap-2 text-small">
      <span>Pezzi<span className="sr-only"> di {nome}</span></span>
      <input type="number" inputMode="numeric" min={1} max={PEZZI_MASSIMI} value={bozza ?? String(valore)} className="campo tabular w-[90px]"
        onChange={(e) => {
          setBozza(e.target.value);
          const n = Number(e.target.value);
          if (Number.isInteger(n) && n >= 1) modifica((s) => cambiaPezzi(s, chiave, n));
        }}
        onBlur={() => setBozza(null)} />
    </label>
  );
}

function RigaModificabile({ riga }: { riga: Riga }) {
  const nome = nomeRiga(riga);
  return (
    <li className={`filetto border-b py-4 ${riga.genere === 'servizio' ? 'pl-4 tablet:pl-6' : ''}`}>
      <div className="flex flex-col gap-3 tablet:flex-row tablet:items-center tablet:gap-6 desktop:flex-col desktop:items-stretch desktop:gap-3 large:flex-row large:items-center large:gap-6">
        <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
          <ChipRiga riga={riga} />
          <div className="min-w-0">
            <p className="break-words font-semibold">
              {riga.genere === 'prodotto' && riga.prodotto.slug ? <Link href={`/prodotti/${riga.prodotto.slug}/`} className="hover:underline">{nome}</Link> : nome}
            </p>
            {riga.genere === 'prodotto' && riga.prodotto.funzione && <p className="text-small text-muted">{MODELLO_DAL_TECNICO}</p>}
            {riga.genere === 'prodotto' && riga.variante && (
              <p className="text-small">
                {riga.variante} · <Link href={`/prodotti/${riga.prodotto.slug}/`} className="link inline-flex min-h-target items-center">Cambia<span className="sr-only"> lunghezza di {nome}</span></Link>
              </p>
            )}
            {riga.genere === 'servizio' && <p className="text-small text-muted">× {riga.pezzi} · {riga.madre.nome}</p>}
            {riga.genere === 'speciale' && <p className="text-small text-muted">{riga.speciale.nota}</p>}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 tablet:flex-nowrap tablet:justify-end desktop:justify-between large:justify-end">
          {riga.genere === 'prodotto' && <Pezzi chiave={riga.chiave} nome={nome} valore={riga.voce.pezzi} />}
          {riga.genere === 'servizio' && (
            <span className="tendina">
              <select value={riga.voce.periodo} aria-label={`Periodo del canone di ${nome} per ${riga.madre.nome}`}
                onChange={(e) => modifica((s) => cambiaPeriodo(s, riga.chiave, e.target.value === 'anno' ? 'anno' : 'mese'))}>
                <option value="mese">Canone mensile</option>
                <option value="anno">Canone annuale</option>
              </select>
              <ChevronDown size={16} strokeWidth={1.5} aria-hidden="true" />
            </span>
          )}
          <p className="tabular text-right tablet:min-w-[104px]">{prezzoRiga(riga)}</p>
          <button type="button" className="btn btn-bordo btn-sm"
            onClick={() => togli(riga.chiave, 'pagina', `${nome} rimosso dalla selezione.`)}>
            Rimuovi<span className="sr-only"> {nome}{riga.genere === 'servizio' ? ` da ${riga.madre.nome}` : ''}</span>
          </button>
        </div>
      </div>
    </li>
  );
}

/** Un servizio che si può ancora aggiungere ad almeno un prodotto della selezione. */
function ServizioDaAggiungere({ servizio }: { servizio: ServizioBrowser }) {
  const { comando, sotto, mancanti, bersagli } = useAzioneServizio(servizio, true);
  // Con un solo prodotto possibile la riga dice a quale va il servizio.
  const unico = bersagli.length === 1 ? [bersagli[0].prodotto.nome, bersagli[0].variante].filter(Boolean).join(' · ') : null;
  const ambito = useCatalogo().ambiti[servizio.ambito];
  return (
    <li data-riga-servizio className={mancanti.length ? 'filetto border-b py-4' : 'hidden'}>
      <div className="flex flex-col gap-3 tablet:flex-row tablet:items-center tablet:gap-6">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Chip colore={ambito.colore}>{ambito.nome}</Chip>
            <p className="font-semibold">{servizio.nome}</p>
          </div>
          <p className="mt-1 text-small text-muted">
            {unico && `Per ${unico} · `}{servizio.canoneMensile === null ? (unico ? 'su richiesta' : 'Su richiesta') : `da ${euro(servizio.canoneMensile)}/mese`}
          </p>
        </div>
        {mancanti.length > 0 && comando}
      </div>
      {mancanti.length > 0 && sotto}
    </li>
  );
}

function Disponibile({ servizio, quando }: { servizio: ServizioBrowser; quando: (s: string, c: boolean) => void }) {
  const bersagli = useBersagli(servizio.id);
  const c = bersagli.some((b) => !b.aggiunto);
  useEffect(() => quando(servizio.id, c), [c, quando, servizio.id]);
  return null;
}

function AltriServizi() {
  const servizi = Object.values(useCatalogo().servizi);
  const [disponibili, setDisponibili] = useState<Record<string, boolean>>({});
  const segna = useRef((id: string, c: boolean) => setDisponibili((d) => (d[id] === c ? d : { ...d, [id]: c }))).current;
  const qualcuno = Object.values(disponibili).some(Boolean);
  return (
    <>
      {servizi.map((s) => <Disponibile key={s.id} servizio={s} quando={segna} />)}
      <div data-zona-servizi className={qualcuno ? 'mt-12' : 'hidden'}>
        <h2 className="text-h4">Servizi che si possono aggiungere</h2>
        <ul className="mt-4">{servizi.map((s) => <ServizioDaAggiungere key={s.id} servizio={s} />)}</ul>
      </div>
    </>
  );
}

export function PaginaSelezione() {
  const catalogo = useCatalogo();
  const router = useRouter();
  const { selezione, rimozione, pronta, annuncio } = useSelezione();
  const avviso = useRef<HTMLLIElement>(null);
  const r = riepiloga(selezione, catalogo);
  const rimossaQui = rimozione?.origine === 'pagina' ? rimozione : null;
  const posto = rimossaQui ? Math.min(rimossaQui.tolte[0].posizione, r.righe.length) : -1;

  useEffect(() => { if (rimossaQui) avviso.current?.querySelector('button')?.focus(); }, [rimossaQui]);

  // L'indirizzo con «#prima-della-consegna» punta a un blocco che compare solo dopo aver letto il browser.
  useEffect(() => {
    if (pronta && window.location.hash === '#prima-della-consegna') document.getElementById('prima-della-consegna')?.scrollIntoView();
  }, [pronta]);

  const testata = (
    <div className="grid gap-4 desktop:grid-cols-12 desktop:items-end desktop:gap-gutter">
      <h1 className="text-h1 desktop:col-span-7">Selezione e richiesta</h1>
      <p className="desktop:col-span-5">La selezione non è un carrello: sul sito non si paga nulla.</p>
    </div>
  );

  let corpo: React.ReactNode = <div className="min-h-[40vh]" />;

  if (pronta && selezione.inviata && r.righe.length) {
    corpo = (
      <div className="mt-10 grid gap-gutter desktop:mt-16 desktop:grid-cols-12">
        <div className="desktop:col-span-7">
          <RigheSolaLettura righe={r.righe} className="filetto border-t" etichetta="Voci della richiesta inviata" />
          <ZoneSegnate zone={r.zone} />
        </div>
        <div className="desktop:col-span-5">
          <p className="font-semibold">Richiesta inviata il {giornoMese(selezione.inviata)}. Ti ricontattiamo.</p>
          <Subtotali riepilogo={r} className="mt-4" />
          <div className="mt-6 flex flex-col items-start gap-3 tablet:flex-row tablet:flex-wrap">
            <button type="button" className="btn btn-bordo" onClick={stampaDocumento}>Scarica il documento</button>
            <button type="button" className="btn btn-bordo" onClick={nuovaSelezione}>Nuova selezione</button>
          </div>
        </div>
      </div>
    );
  } else if (pronta && !r.righe.length && !rimossaQui) {
    corpo = (
      <div className="su-grigio mt-10 rounded-tile bg-surface-light p-6 tablet:p-12 desktop:mt-16">
        <p className="max-w-[62ch] text-lead">La selezione è vuota. Scegli apparati e servizi dal catalogo oppure parti dal configuratore: le voci aggiunte compaiono qui, con il riepilogo da inviare.</p>
        <p className="mt-4">Per scrivere senza una selezione, vai a <Link href="/contatti/" className="link inline-flex min-h-target items-center">Contatti</Link>.</p>
        <div className="mt-6 flex flex-col items-start gap-3 tablet:flex-row">
          <Link href="/prodotti/" className="btn btn-bordo">Sfoglia i prodotti<Freccia /></Link>
          <Link href="/configuratore/" className="btn btn-bordo">Configura ora<Freccia /></Link>
        </div>
      </div>
    );
  } else if (pronta) {
    const notaRimozione = <li ref={avviso} className="filetto border-b py-3"><AvvisoRimozione /></li>;
    corpo = (
      <>
        <div className="mt-10 grid gap-gutter desktop:mt-16 desktop:grid-cols-12 desktop:items-start">
          <div className="desktop:col-span-7">
            <h2 className="sr-only">Voci della selezione</h2>
            <ul className="filetto border-t">
              {r.righe.map((riga, i) => (
                <Fragment key={riga.chiave}>
                  {i === posto && notaRimozione}
                  <RigaModificabile riga={riga} />
                </Fragment>
              ))}
              {posto === r.righe.length && notaRimozione}
            </ul>
            <p className="mt-3 text-small text-muted">IVA esclusa</p>
            <ZoneSegnate zone={r.zone} className="mt-8" modificabili />
            <AltriServizi />
          </div>

          <div className="mt-8 desktop:sticky desktop:top-24 desktop:col-span-5 desktop:mt-0">
            <h2 className="sr-only">Riepilogo</h2>
            <Subtotali riepilogo={r} />
            {r.consegna.length > 0 && (
              <div id="prima-della-consegna" className="mt-8 scroll-mt-24">
                <h2 className="text-h5">Prima della consegna</h2>
                <ul className="mt-3">
                  {r.consegna.map((g) => (
                    <li key={g.id} className="filetto border-b py-3">
                      <p>{g.testo}</p>
                      <p className="mt-1 text-small text-muted">{g.prodotti.join(', ')}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {r.quanteVoci > 0 && (
              <div className="mt-8">
                <button type="button" className="btn btn-bordo" onClick={stampaDocumento}>Scarica il documento</button>
                <p className="mt-2 text-small text-muted">Il documento contiene le voci e un link per riaprire la selezione.</p>
              </div>
            )}
          </div>
        </div>

        {r.quanteVoci > 0 && (
          <section className="mt-section grid gap-gutter desktop:grid-cols-12" aria-labelledby="titolo-invio">
            <div className="desktop:col-span-5">
              <h2 id="titolo-invio" className="text-h3">Invia la richiesta</h2>
              <p className="mt-4 max-w-[52ch]">Inserisci i contatti: il nostro team ti ricontatta nei prossimi giorni lavorativi per confermare disponibilità e condizioni. Il pagamento avviene dopo il ricontatto. Accettiamo richieste da tutta Italia; fuori dal Trentino-Alto Adige valutiamo caso per caso.</p>
            </div>
            <div className="desktop:col-span-7">
              <ModuloRichiesta etichettaNote="Note" alInvio={() => { segnaInviata(); router.push('/richiesta-inviata/'); }} />
            </div>
          </section>
        )}
      </>
    );
  }

  return (
    <div className="contenitore pb-section pt-section-tight desktop:pt-section">
      <p className="sr-only" role="status">{annuncio}</p>
      {testata}
      {corpo}
    </div>
  );
}
