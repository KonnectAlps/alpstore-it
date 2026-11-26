'use client';
// Modulo di richiesta, uguale in «Selezione e richiesta» e in «Contatti».
// VERSIONE DI PROVA: controlla i campi e non trasmette niente. I contatti non vengono salvati da nessuna parte.
// I campi non hanno l'attributo `name`: anche un invio del browser non porterebbe via nessun dato.
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Freccia } from '../ui/Freccia';
import { Info, CircleAlert } from 'lucide-react';

type Campo = 'azienda' | 'piva' | 'cf' | 'email' | 'telefono' | 'consenso';
const ORDINE: Campo[] = ['azienda', 'piva', 'cf', 'email', 'telefono', 'consenso'];
interface Valori { azienda: string; piva: string; cf: string; email: string; telefono: string; note: string; consenso: boolean }
const VUOTI: Valori = { azienda: '', piva: '', cf: '', email: '', telefono: '', note: '', consenso: false };

export function controlla(v: Valori): Partial<Record<Campo, string>> {
  const e: Partial<Record<Campo, string>> = {};
  const piva = v.piva.replace(/\s/g, '');
  const cf = v.cf.replace(/\s/g, '');
  const telefono = v.telefono.trim();
  if (!v.azienda.trim()) e.azienda = "Indica il nome dell'azienda o dell'ente.";
  if (!piva && !cf) e.piva = e.cf = 'Inserisci la partita IVA o il codice fiscale.';
  else {
    if (piva && !/^\d{11}$/.test(piva)) e.piva = 'Inserisci una partita IVA di 11 cifre.';
    if (cf && !/^(\d{11}|[A-Za-z0-9]{16})$/.test(cf)) e.cf = 'Il codice fiscale ha 11 o 16 caratteri.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Inserisci un'email valida: nome@azienda.it.";
  if (telefono && !(/^\+?[\d\s./()-]+$/.test(telefono) && /^\d{6,15}$/.test(telefono.replace(/\D/g, '')))) e.telefono = 'Inserisci un numero valido: 0461 123456.';
  if (!v.consenso) e.consenso = 'Serve il consenso per inviare la richiesta.';
  return e;
}

export function AvvisoDiProva({ className = '' }: { className?: string }) {
  return (
    <p className={`su-grigio flex gap-3 rounded-field bg-surface-light p-3 ${className}`}>
      <Info size={20} strokeWidth={1.5} aria-hidden="true" className="mt-0.5 flex-none" />
      <span>Versione di prova: nessuna richiesta viene inviata</span>
    </p>
  );
}

function Errore({ id, testo }: { id: string; testo?: string }) {
  if (!testo) return null;
  return (
    <p id={id} className="mt-1 flex gap-2 text-small font-medium">
      <CircleAlert size={18} strokeWidth={1.75} aria-hidden="true" className="mt-0.5 flex-none" />{testo}
    </p>
  );
}

export function ModuloRichiesta({ etichettaNote, alInvio }: { etichettaNote: 'Note' | 'Messaggio'; alInvio: () => void }) {
  const [v, setV] = useState<Valori>(VUOTI);
  const [provato, setProvato] = useState(false);
  const [annuncio, setAnnuncio] = useState('');
  const [pronto, setPronto] = useState(false);
  const modulo = useRef<HTMLFormElement>(null);
  useEffect(() => setPronto(true), []);
  const errori = provato ? controlla(v) : {};

  const invia = (e: React.FormEvent) => {
    e.preventDefault();
    setProvato(true);
    const trovati = controlla(v);
    const primo = ORDINE.find((c) => trovati[c]);
    if (primo) {
      setAnnuncio('Il modulo ha campi da correggere.');
      modulo.current?.querySelector<HTMLElement>(`#campo-${primo}`)?.focus();
      return;
    }
    setAnnuncio('');
    alInvio();
  };

  const testo = (campo: Exclude<Campo, 'consenso'>, etichetta: string, facoltativo: boolean, extra: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={`campo-${campo}`} className="etichetta mb-1 block">
        {etichetta}{facoltativo && <span className="font-normal text-muted"> (facoltativo)</span>}
      </label>
      <input id={`campo-${campo}`} className="campo w-full" value={v[campo]} onChange={(e) => setV({ ...v, [campo]: e.target.value })}
        aria-required={!facoltativo && campo !== 'piva' ? true : undefined}
        aria-invalid={errori[campo] ? true : undefined} aria-describedby={errori[campo] ? `errore-${campo}` : undefined} {...extra} />
      <Errore id={`errore-${campo}`} testo={errori[campo]} />
    </div>
  );

  return (
    <form ref={modulo} onSubmit={invia} noValidate method="post">
      <AvvisoDiProva />
      <p className="sr-only" role="alert">{annuncio}</p>
      <div className="mt-6 grid gap-5 tablet:grid-cols-2">
        <div className="tablet:col-span-2">{testo('azienda', 'Azienda o ente', false, { autoComplete: 'organization' })}</div>
        {testo('piva', 'Partita IVA', false, { inputMode: 'numeric', autoComplete: 'off' })}
        {testo('cf', 'Codice fiscale', true, { autoComplete: 'off', autoCapitalize: 'characters', spellCheck: false })}
        {testo('email', 'Email di lavoro', false, { type: 'email', autoComplete: 'email' })}
        {testo('telefono', 'Telefono', true, { type: 'tel', autoComplete: 'tel' })}
        <div className="tablet:col-span-2">
          <label htmlFor="campo-note" className="etichetta mb-1 block">
            {etichettaNote}{etichettaNote === 'Note' && <span className="font-normal text-muted"> (facoltativo)</span>}
          </label>
          <textarea id="campo-note" rows={4} className="campo !h-auto w-full py-3" value={v.note} onChange={(e) => setV({ ...v, note: e.target.value })} />
        </div>
      </div>
      <div className="mt-5">
        <div className="flex gap-3">
          <label className="flex size-11 flex-none cursor-pointer items-center justify-center">
            <input id="campo-consenso" type="checkbox" className="size-5 accent-[var(--color-ink)]" checked={v.consenso}
              onChange={(e) => setV({ ...v, consenso: e.target.checked })} aria-labelledby="testo-consenso" aria-required="true"
              aria-invalid={errori.consenso ? true : undefined} aria-describedby={errori.consenso ? 'errore-consenso' : undefined} />
          </label>
          <p id="testo-consenso" className="pt-2.5">
            <label htmlFor="campo-consenso">Ho letto l&apos;</label>
            <Link href="/documenti/#privacy" className="link">informativa privacy</Link>
            <label htmlFor="campo-consenso"> e acconsento al trattamento dei dati per questa richiesta.</label>
          </p>
        </div>
        <Errore id="errore-consenso" testo={errori.consenso} />
      </div>
      {/* Finché la pagina non è pronta il pulsante è spento: così il browser non invia niente da solo. */}
      <button type="submit" className="btn btn-primario mt-6" disabled={!pronto}>Invia la richiesta<Freccia /></button>
    </form>
  );
}
