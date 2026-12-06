'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { LinkEsterno } from './ui/LinkEsterno';
import { Freccia } from './ui/Freccia';

const VOCI = [
  { href: '/prodotti/', testo: 'Prodotti' },
  { href: '/servizi/', testo: 'Servizi' },
  { href: '/configuratore/', testo: 'Configuratore' },
  { href: '/articoli/', testo: 'Articoli' },
  { href: '/contatti/', testo: 'Contatti' },
];

export function Testata({ accediUrl }: { accediUrl: string }) {
  const percorso = usePathname() ?? '/';
  const [aperto, setAperto] = useState(false);
  const pulsante = useRef<HTMLButtonElement>(null);
  const corrente = (href: string) => (percorso.startsWith(href) ? ('page' as const) : undefined);

  useEffect(() => setAperto(false), [percorso]);

  useEffect(() => {
    if (!aperto) return;
    // Con il menu a tutto schermo il resto della pagina non si raggiunge né si scorre.
    const dietro = document.querySelectorAll<HTMLElement>('[data-dietro-menu]');
    dietro.forEach((e) => (e.inert = true));
    document.documentElement.style.overflow = 'hidden';
    const tasto = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setAperto(false); pulsante.current?.focus(); }
    };
    const largo = window.matchMedia('(min-width: 1024px)');
    const allarga = () => { if (largo.matches) setAperto(false); };
    document.addEventListener('keydown', tasto);
    largo.addEventListener('change', allarga);
    return () => {
      dietro.forEach((e) => (e.inert = false));
      document.documentElement.style.overflow = '';
      document.removeEventListener('keydown', tasto);
      largo.removeEventListener('change', allarga);
    };
  }, [aperto]);

  return (
    <header className="sticky top-0 z-40 bg-paper">
      <div className="filetto border-b">
        <div className="contenitore flex h-16 items-center gap-6 tablet:h-[72px] large:grid large:grid-cols-12 large:gap-gutter">
          <Link href="/" className="font-display flex min-h-target items-center text-[28px] large:col-span-2">AlpStore<span className="menta">.</span></Link>
          <nav aria-label="Principale" className="hidden desktop:block large:col-span-7">
            <ul className="flex gap-1 large:gap-3">
              {VOCI.map((v) => (
                <li key={v.href}>
                  <Link href={v.href} aria-current={corrente(v.href)}
                    className="flex min-h-target items-center px-2 font-medium underline-offset-8 hover:underline aria-[current=page]:underline aria-[current=page]:decoration-2">
                    {v.testo}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="ml-auto flex items-center gap-3 large:col-span-3 large:justify-end">
            <LinkEsterno href={accediUrl} className="hidden min-h-target items-center gap-2 px-2 font-medium underline-offset-8 hover:underline desktop:inline-flex">Accedi</LinkEsterno>
            <Link href="/configuratore/" className="btn btn-primario !hidden tablet:!inline-flex">Configura ora<Freccia /></Link>
            <button ref={pulsante} type="button" onClick={() => setAperto((a) => !a)}
              aria-expanded={aperto} aria-controls="menu-mobile"
              className="relative flex size-10 items-center justify-center rounded-field bg-surface-light before:absolute before:-inset-1 tablet:size-12 desktop:hidden">
              {aperto ? <X size={24} strokeWidth={1.5} aria-hidden="true" /> : <Menu size={24} strokeWidth={1.5} aria-hidden="true" />}
              <span className="sr-only">{aperto ? 'Chiudi il menu' : 'Apri il menu'}</span>
            </button>
          </div>
        </div>
      </div>
      <div id="menu-mobile" hidden={!aperto}
        className="fixed inset-x-0 bottom-0 top-[65px] overflow-y-auto bg-paper tablet:top-[73px] desktop:hidden">
        <div className="contenitore pb-12 pt-4">
          <Link href="/configuratore/" onClick={() => setAperto(false)} className="btn btn-primario !flex w-fit tablet:!hidden">Configura ora<Freccia /></Link>
          <nav aria-label="Menu" className="mt-6 tablet:mt-0">
            <ul>
              {VOCI.map((v) => (
                <li key={v.href} className="filetto border-b">
                  <Link href={v.href} onClick={() => setAperto(false)} aria-current={corrente(v.href)}
                    className="area-link flex h-16 items-center justify-between font-medium aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8">
                    {v.testo}
                    <ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" className="freccia" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <LinkEsterno href={accediUrl} className="mt-6 inline-flex min-h-target items-center gap-2 font-medium underline-offset-8 hover:underline">Accedi</LinkEsterno>
        </div>
      </div>
    </header>
  );
}
