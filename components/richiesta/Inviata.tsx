'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { Check } from 'lucide-react';
import { AvvisoDiProva } from '../modulo/ModuloRichiesta';
import { stampaDocumento } from '../selezione/Documento';
import { Freccia } from '../ui/Freccia';
import { useSelezione, nuovaSelezione } from '@/lib/selezione/store';

const PASSI = [
  ['Riceviamo la richiesta', "La richiesta arriva all'azienda con le voci selezionate e i contatti inseriti. Il sito non addebita nulla."],
  ['Ti ricontattiamo', 'Nei prossimi giorni lavorativi il nostro team ti contatta per confermare disponibilità, condizioni e prezzi delle voci su richiesta. Fuori dal Trentino-Alto Adige valutiamo caso per caso.'],
  ['Prima della consegna', 'Per telecamere, sensori e linee servono documenti o apparati approvati: ti indichiamo cosa serve prima di consegnare.'],
];

export function Inviata() {
  const router = useRouter();
  const { selezione, pronta } = useSelezione();
  const titolo = useRef<HTMLHeadingElement>(null);
  const uscita = useRef(false);

  // Arrivando qui senza una richiesta inviata si torna alla selezione.
  useEffect(() => {
    if (!pronta) return;
    if (!selezione.inviata) { if (!uscita.current) router.replace('/selezione/'); return; }
    titolo.current?.focus({ preventScroll: true });
  }, [pronta, selezione.inviata, router]);

  if (!pronta || !selezione.inviata) return <div className="min-h-[60vh]" />;
  return (
    <div className="contenitore pb-section pt-section-tight desktop:pt-section">
      <div className="max-w-[760px]">
        <span className="flex size-14 items-center justify-center rounded-pill bg-primary text-[#111311]"><Check size={28} strokeWidth={2} aria-hidden="true" /></span>
        <h1 ref={titolo} tabIndex={-1} className="mt-6 text-h1 outline-none">Richiesta inviata: ti ricontattiamo</h1>
        <AvvisoDiProva className="mt-6" />
        <p className="mt-6 text-lead">Abbiamo ricevuto la selezione. Il nostro team ti ricontatta nei prossimi giorni lavorativi per confermare disponibilità e condizioni. Intanto scarica il documento con il riepilogo.</p>
        <div className="mt-8 flex flex-col items-start gap-3 tablet:flex-row tablet:flex-wrap">
          <button type="button" className="btn btn-primario" onClick={stampaDocumento}>Scarica il documento<Freccia /></button>
          <button type="button" className="btn btn-bordo" onClick={() => { uscita.current = true; nuovaSelezione(); router.push('/selezione/'); }}>Nuova selezione</button>
        </div>
        <p className="mt-3 text-small text-muted">Il documento riepiloga le voci e contiene un link e un QR per riaprire la selezione.</p>
      </div>
      <h2 className="mt-section text-h3">Cosa succede ora</h2>
      <ol className="mt-8 grid gap-gutter desktop:grid-cols-3">
        {PASSI.map(([nome, testo], i) => (
          <li key={nome} className="filetto border-t pt-4">
            <p className="tabular text-small text-muted" aria-hidden="true">{i + 1}</p>
            <h3 className="mt-1 text-h5">{nome}</h3>
            <p className="mt-3">{testo}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
