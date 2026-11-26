'use client';
import { useCatalogo } from '../ContestoCatalogo';
import { useSelezione, annullaRimozione } from '@/lib/selezione/store';
import { type Voce, chiaveVoce } from '@/lib/selezione/logica';

/** «… rimosso dalla selezione.» con «Annulla» in linea, al posto di una finestra di conferma. */
export function AvvisoRimozione({ className = '' }: { className?: string }) {
  const catalogo = useCatalogo();
  const { rimozione } = useSelezione();
  if (!rimozione) return null;
  const principale = rimozione.tolte.find((t) => chiaveVoce(t.voce) === rimozione.chiave)?.voce;
  if (!principale) return null;
  const nome = (v: Voce) => (v.tipo === 'servizio' ? catalogo.servizi[v.id]?.nome
    : v.tipo === 'prodotto' ? catalogo.prodotti[v.id]?.nome : catalogo.speciali[v.id]?.nome) ?? 'Voce';
  // Con un prodotto se ne vanno anche i suoi servizi. Lo stesso servizio tolto da più prodotti si dice una volta sola.
  const collegati = principale.tipo === 'prodotto' ? rimozione.tolte.filter((t) => t.voce !== principale).map((t) => nome(t.voce)) : [];
  return (
    <div className={`su-grigio flex items-start gap-3 rounded-field bg-surface-light py-1 pl-3 pr-1 text-small ${className}`}>
      <p className="py-2.5">
        {nome(principale)} rimosso dalla selezione.
        {collegati.length === 1 && ` Rimosso anche il servizio collegato: ${collegati[0]}.`}
        {collegati.length > 1 && ` Rimossi anche i servizi collegati: ${collegati.join(', ')}.`}
      </p>
      <button type="button" onClick={annullaRimozione} className="btn btn-bordo btn-sm ml-auto self-center">Annulla</button>
    </div>
  );
}
