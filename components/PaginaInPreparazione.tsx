import Link from 'next/link';
import { Freccia } from './ui/Freccia';

/** Segnaposto riconoscibile per le pagine che arrivano nelle fasi successive. */
export function PaginaInPreparazione({ titolo, ancore = [] }: { titolo: string; ancore?: string[] }) {
  return (
    <div className="contenitore py-section">
      <h1 className="text-h2">{titolo}</h1>
      <p className="mt-6 max-w-[60ch] text-lead">[Pagina in preparazione: arriva in una fase successiva.]</p>
      {ancore.map((a) => <span key={a} id={a} />)}
      <p className="mt-6"><Link href="/prodotti/" className="btn btn-bordo">Sfoglia i prodotti<Freccia /></Link></p>
    </div>
  );
}
