'use client';
// I disegni mettono i riquadri in un ordine su mobile e in un altro su desktop. Spostarli solo con il CSS
// farebbe saltare il tasto Tab: da 1024 px si riordinano anche nella pagina.
import { Fragment, useSyncExternalStore } from 'react';

const DESKTOP = '(min-width: 1024px)';
const iscrivi = (avvisa: () => void) => {
  const q = window.matchMedia(DESKTOP);
  q.addEventListener('change', avvisa);
  return () => q.removeEventListener('change', avvisa);
};

/** `voci` è nell'ordine di mobile; `ordineDesktop` elenca le stesse chiavi come si leggono su desktop. */
export function GrigliaOrdinata({ voci, ordineDesktop, className }:
  { voci: { chiave: string; nodo: React.ReactNode }[]; ordineDesktop: string[]; className: string }) {
  const desktop = useSyncExternalStore(iscrivi, () => window.matchMedia(DESKTOP).matches, () => false);
  const posto = (c: string) => ordineDesktop.indexOf(c);
  const ordinate = desktop ? [...voci].sort((a, b) => posto(a.chiave) - posto(b.chiave)) : voci;
  return <ul className={className}>{ordinate.map((v) => <Fragment key={v.chiave}>{v.nodo}</Fragment>)}</ul>;
}
