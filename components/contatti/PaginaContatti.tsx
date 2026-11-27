'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import { Freccia } from '../ui/Freccia';
import { useCatalogo } from '../ContestoCatalogo';
import { ModuloRichiesta, AvvisoDiProva } from '../modulo/ModuloRichiesta';
import { ChipRiga, MODELLO_DAL_TECNICO } from '../selezione/RigheSolaLettura';
import { ZoneSegnate } from '../selezione/ZoneSegnate';
import { useSelezione, segnaInviata } from '@/lib/selezione/store';
import { riepiloga, nomeRiga, prezzoRiga, type Riga, type Riepilogo } from '@/lib/selezione/riepilogo';
import { pezziTesto, vociTesto } from '@/lib/formato';

const sotto = (r: Riga) => (r.genere === 'servizio' ? 'Servizio'
  : r.genere === 'speciale' ? r.speciale.nota
    : [r.prodotto.funzione ? MODELLO_DAL_TECNICO : r.variante, pezziTesto(r.voce.pezzi)].filter(Boolean).join(' · '));

function RiquadroSelezione({ righe, zone, includi, cambia }: { righe: Riga[]; zone: Riepilogo['zone']; includi: boolean; cambia: (v: boolean) => void }) {
  const [aperto, setAperto] = useState(false);
  const [tutte, setTutte] = useState(false);
  const id = useId();
  const mostrate = tutte ? righe : righe.slice(0, 3);
  return (
    <div className="su-grigio rounded-tile bg-surface-light p-4 tablet:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="flex min-h-target cursor-pointer items-center gap-3 font-semibold">
          <input type="checkbox" className="size-5 flex-none accent-[var(--color-ink)]" checked={includi} onChange={(e) => cambia(e.target.checked)} />
          Includi la selezione · {vociTesto(righe.length)}
        </label>
        <button type="button" className="btn btn-bordo btn-sm" aria-expanded={aperto} aria-controls={id}
          onClick={() => { setAperto((a) => !a); setTutte(false); }}>
          {aperto ? 'Nascondi le voci' : 'Mostra le voci'}
        </button>
      </div>
      {!includi && <p className="mt-1 text-small">La selezione non parte con il messaggio.</p>}
      <div id={id} hidden={!aperto}>
        <ul className="mt-3">
          {mostrate.map((r) => (
            <li key={r.chiave} className="filetto border-t py-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <ChipRiga riga={r} />
                <p className="min-w-0 break-words font-semibold">{nomeRiga(r)}</p>
              </div>
              <div className="mt-1 flex justify-between gap-3 text-small">
                <span className="tabular">{sotto(r)}</span><span className="tabular">{prezzoRiga(r)}</span>
              </div>
            </li>
          ))}
        </ul>
        {righe.length > 3 && (
          <button type="button" className="btn btn-bordo btn-sm mt-1" aria-expanded={tutte} onClick={() => setTutte((t) => !t)}>
            {tutte ? 'Mostra meno' : `Mostra tutte (${righe.length})`}
          </button>
        )}
        <ZoneSegnate zone={zone} className="filetto mt-3 border-t text-left" />
      </div>
    </div>
  );
}

export function PaginaContatti({ recapiti }: { recapiti: { telefono: string; email: string; sede: string; assistenza: string } }) {
  const catalogo = useCatalogo();
  const router = useRouter();
  const { selezione, pronta } = useSelezione();
  const [includi, setIncludi] = useState(true);
  const [inviato, setInviato] = useState(false);
  const titolo = useRef<HTMLHeadingElement>(null);
  const r = riepiloga(selezione, catalogo);
  // Il riquadro c'è solo con una selezione non ancora inviata.
  const conSelezione = pronta && !selezione.inviata && r.quanteVoci > 0;

  useEffect(() => { if (inviato) { titolo.current?.focus(); window.scrollTo(0, 0); } }, [inviato]);

  const contenitore = 'contenitore pb-section pt-section-tight desktop:pt-section';
  if (inviato) {
    return (
      <div className={contenitore}>
        <div className="max-w-[760px]">
          <h1 ref={titolo} tabIndex={-1} className="text-h1 outline-none">Messaggio inviato: ti ricontattiamo</h1>
          <AvvisoDiProva className="mt-6" />
          <p className="mt-6 text-lead">Abbiamo ricevuto il messaggio e ti ricontattiamo nei prossimi giorni lavorativi. Intanto puoi guardare i prodotti o comporre una selezione con il configuratore.</p>
          <div className="mt-8 flex flex-col items-start gap-3 tablet:flex-row">
            <Link href="/prodotti/" className="btn btn-bordo">Sfoglia i prodotti<Freccia /></Link>
            <Link href="/configuratore/" className="btn btn-bordo">Configura ora<Freccia /></Link>
          </div>
        </div>
      </div>
    );
  }

  const righe: [string, string, string | null][] = [
    ['Telefono', recapiti.telefono, `tel:+39${recapiti.telefono.replace(/\s/g, '')}`],
    ['Email commerciale', recapiti.email, `mailto:${recapiti.email}`],
    ['Sede', recapiti.sede, null],
    ['Assistenza clienti', recapiti.assistenza, `mailto:${recapiti.assistenza}`],
  ];

  return (
    <div className={contenitore}>
      <h1 className="text-h1">Contatti</h1>
      <div className="mt-10 grid gap-x-gutter gap-y-12 desktop:mt-24 desktop:grid-cols-12 desktop:items-start">
        <dl className="desktop:col-span-5">
          {righe.map(([nome, valore, href]) => (
            <div key={nome} className="filetto grid gap-1 border-b py-3 tablet:grid-cols-[2fr_3fr] tablet:items-center tablet:gap-4">
              <dt className="text-muted">{nome}</dt>
              <dd className="min-w-0 break-words">
                {href ? <a href={href} className="link inline-flex min-h-target items-center break-all">{valore}</a> : valore}
              </dd>
            </div>
          ))}
        </dl>
        <div className="desktop:col-span-7">
          <h2 className="sr-only">Scrivi al team</h2>
          {conSelezione && <div className="mb-6"><RiquadroSelezione righe={r.righe} zone={r.zone} includi={includi} cambia={setIncludi} /></div>}
          <ModuloRichiesta etichettaNote="Messaggio" alInvio={() => {
            if (conSelezione && includi) { segnaInviata(); router.push('/richiesta-inviata/'); }
            else setInviato(true);
          }} />
        </div>
      </div>
    </div>
  );
}
