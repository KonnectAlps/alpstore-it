'use client';
// Prezzo, lunghezza (se serve), pezzi e «Aggiungi alla selezione».
import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { Freccia } from '../ui/Freccia';
import { useCatalogo } from '../ContestoCatalogo';
import { AvvisoRimozione } from '../selezione/AvvisoRimozione';
import { useSelezione, modifica, togli } from '@/lib/selezione/store';
import { aggiungiProdotto, chiaveProdotto, PEZZI_MASSIMI } from '@/lib/selezione/logica';
import { euro, pezziTesto, vociTesto } from '@/lib/formato';

export function BloccoSelezione({ id }: { id: string }) {
  const p = useCatalogo().prodotti[id];
  const { selezione, rimozione } = useSelezione();
  const [variante, setVariante] = useState<string | undefined>(undefined);
  const [pezzi, setPezzi] = useState('1');
  const stato = useRef<HTMLDivElement>(null);

  const conVarianti = p.varianti.length > 0;
  const scelta = p.varianti.find((v) => v.id === variante);
  const prezzo = conVarianti ? scelta?.prezzo ?? p.prezzo : p.prezzo;
  const chiave = chiaveProdotto(id, variante);
  const voce = selezione.voci.find((v) => v.tipo === 'prodotto' && chiaveProdotto(v.id, v.variante) === chiave);
  const quantiNella = voce?.tipo === 'prodotto' ? voce.pezzi : 0;
  const rimossaQui = rimozione?.origine === 'pagina' && rimozione.chiave === chiave;
  const daScegliere = conVarianti && !scelta;
  // Se una lunghezza ha i centesimi, li mostrano tutte: «8,00 €» accanto a «3,50 €».
  const conCentesimi = p.varianti.some((v) => !Number.isInteger(v.prezzo)) || undefined;
  const eraRimossa = useRef(rimossaQui);

  useEffect(() => {
    if (rimossaQui && !eraRimossa.current) stato.current?.querySelector('button')?.focus();
    eraRimossa.current = rimossaQui;
  }, [rimossaQui]);

  const numero = () => Math.min(PEZZI_MASSIMI, Math.max(1, Math.trunc(Number(pezzi)) || 1));
  const aggiungi = (e: React.FormEvent) => {
    e.preventDefault();
    if (daScegliere) return;
    const n = numero();
    setPezzi(String(n));
    modifica((s) => aggiungiProdotto(s, id, n, variante),
      (s) => `Aggiunto alla selezione: ${p.nome}. ${vociTesto(s.voci.length)}.`);
  };

  return (
    <form onSubmit={aggiungi} noValidate>
      {conVarianti && (
        <fieldset className="mt-8">
          <legend className="etichetta mb-3">Lunghezza</legend>
          <div className="grid grid-cols-2 gap-3 tablet:grid-cols-3">
            {p.varianti.map((v) => (
              <label key={v.id}
                className="flex min-h-16 cursor-pointer flex-col justify-center rounded-field bg-surface-light p-3 hover:bg-surface-light-active has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink">
                <input type="radio" name="lunghezza" value={v.id} checked={variante === v.id} onChange={() => setVariante(v.id)} className="sr-only" />
                <span className="font-semibold">{v.etichetta}</span>
                <span className="tabular text-small">{euro(v.prezzo, conCentesimi)}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <p className="mt-6 flex flex-wrap items-baseline gap-x-6 gap-y-1" aria-live="polite">
        <span className="tabular text-[24px] font-semibold leading-tight">
          {prezzo === null ? 'Prezzo su richiesta' : `${daScegliere ? 'da ' : ''}${euro(prezzo, conCentesimi)} · IVA esclusa`}
        </span>
        {prezzo !== null && <span className="text-small text-muted">Prezzo di listino</span>}
      </p>

      <div className="mt-4 flex flex-col items-stretch gap-4 tablet:flex-row tablet:flex-wrap tablet:items-end tablet:gap-x-6">
        <label className="block">
          <span className="etichetta mb-1 block">Pezzi</span>
          <input type="number" inputMode="numeric" min={1} max={PEZZI_MASSIMI} value={pezzi}
            onChange={(e) => setPezzi(e.target.value)} onBlur={() => setPezzi(String(numero()))} className="campo tabular w-[90px]" />
        </label>
        <button type="submit" className="btn btn-primario tablet:max-w-[340px] tablet:grow tablet:basis-[300px]" disabled={daScegliere}
          aria-describedby={daScegliere ? 'scegli-lunghezza' : undefined}>
          Aggiungi alla selezione
          <Freccia />
        </button>
      </div>
      {daScegliere && <p id="scegli-lunghezza" className="mt-2 text-small text-muted tablet:pl-[114px]">Scegli la lunghezza</p>}

      <div ref={stato}>
        {rimossaQui && <AvvisoRimozione className="mt-3" />}
        {quantiNella > 0 && (
          <div className="mt-2 flex min-h-11 flex-wrap items-center gap-x-3">
            <p className="flex items-center gap-2">
              <Check size={18} strokeWidth={1.5} aria-hidden="true" />Nella selezione · {pezziTesto(quantiNella)}
            </p>
            <button type="button" className="btn btn-bordo btn-sm"
              onClick={() => togli(chiave, 'pagina', `${p.nome} rimosso dalla selezione.`)}>
              Rimuovi<span className="sr-only"> {p.nome} dalla selezione</span>
            </button>
          </div>
        )}
      </div>
    </form>
  );
}
