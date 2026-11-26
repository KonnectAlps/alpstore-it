'use client';
// «Aggiungi» di un servizio quando i prodotti possibili sono quelli già nella selezione (pagina Servizi e Selezione).
import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { Freccia } from '../ui/Freccia';
import { Chip } from '../ui/ChipAmbito';
import { useCatalogo } from '../ContestoCatalogo';
import { AvvisoRimozione } from '../selezione/AvvisoRimozione';
import { useSelezione, modifica, togliMolte } from '@/lib/selezione/store';
import { type VoceProdotto, aggiungiProdotto, aggiungiServizio, chiaveProdotto, chiaveVoce } from '@/lib/selezione/logica';
import { vociTesto } from '@/lib/formato';

export function useBersagli(servizio: string) {
  const catalogo = useCatalogo();
  const { selezione } = useSelezione();
  return selezione.voci
    .filter((v): v is VoceProdotto => v.tipo === 'prodotto' && Boolean(catalogo.prodotti[v.id]?.servizi.includes(servizio)))
    .map((voce) => {
      const prodotto = catalogo.prodotti[voce.id];
      const chiave = chiaveVoce({ tipo: 'servizio', id: servizio, prodotto: voce.id, variante: voce.variante, periodo: 'mese' });
      return {
        voce, prodotto, chiave,
        variante: prodotto.varianti.find((v) => v.id === voce.variante)?.etichetta,
        aggiunto: selezione.voci.some((v) => chiaveVoce(v) === chiave),
      };
    });
}

/** Il pulsante premuto sparisce: il focus passa al comando più vicino, invece di tornare a inizio pagina. */
function rimettiFocus(premuto: Element) {
  const riga = premuto.closest<HTMLElement>('[data-riga-servizio]');
  const zona = premuto.closest<HTMLElement>('[data-zona-servizi]');
  requestAnimationFrame(() => {
    const attivo = document.activeElement;
    if (attivo && attivo !== document.body && (attivo as HTMLElement).offsetParent !== null) return;
    const primo = (dove: HTMLElement | null) => [...(dove?.querySelectorAll<HTMLElement>('button:not([aria-disabled="true"])') ?? [])]
      .find((x) => x.offsetParent !== null);
    (primo(riga) ?? primo(zona) ?? document.getElementById('contenuto'))?.focus();
  });
}

/**
 * Restituisce i due pezzi della riga: il comando a destra e, sotto, l'elenco dei prodotti e l'avviso di rimozione.
 * `soloAggiunta` (nella Selezione): niente stato né «Rimuovi», e solo i prodotti che non hanno ancora il servizio.
 */
export function useAzioneServizio(servizio: { id: string; nome: string }, soloAggiunta = false) {
  const catalogo = useCatalogo();
  const { selezione, rimozione } = useSelezione();
  const bersagli = useBersagli(servizio.id);
  const [espanso, setEspanso] = useState(false);
  const idElenco = useId();
  const idMotivo = useId();
  const zonaAvviso = useRef<HTMLDivElement>(null);
  const inviata = Boolean(selezione.inviata);
  const aggiunti = bersagli.filter((b) => b.aggiunto);
  const mancanti = inviata ? bersagli : bersagli.filter((b) => !b.aggiunto);
  const rimossaQui = !soloAggiunta && rimozione?.origine === 'servizi'
    && rimozione.tolte.length > 0 && rimozione.tolte.every((t) => t.voce.tipo === 'servizio' && t.voce.id === servizio.id);
  const eraRimossa = useRef(rimossaQui);
  useEffect(() => {
    if (rimossaQui && !eraRimossa.current) zonaAvviso.current?.querySelector('button')?.focus();
    eraRimossa.current = rimossaQui;
  }, [rimossaQui]);

  const aggiungi = (b: (typeof bersagli)[number]) => {
    const { id, variante, pezzi } = b.voce;
    modifica(
      (x) => aggiungiServizio(
        x.voci.some((v) => v.tipo === 'prodotto' && chiaveVoce(v) === chiaveProdotto(id, variante)) ? x : aggiungiProdotto(x, id, pezzi, variante),
        servizio.id, id, variante),
      (x) => `Aggiunto alla selezione: ${servizio.nome}. ${vociTesto(x.voci.length)}.`);
  };
  const quantiTesto = aggiunti.length === 1 ? '1 prodotto' : `${aggiunti.length} prodotti`;
  const unoSolo = bersagli.length === 1;

  const comando = (
    <div className="flex flex-col items-start gap-1">
      {!soloAggiunta && !inviata && aggiunti.length > 0 && (
        <>
          <p className="flex items-center gap-2 text-small"><Check size={16} strokeWidth={1.5} aria-hidden="true" />Nella selezione · {quantiTesto}</p>
          <button type="button" className="btn btn-bordo btn-sm"
            onClick={() => togliMolte(aggiunti.map((b) => b.chiave), 'servizi', `${servizio.nome} rimosso dalla selezione.`)}>
            Rimuovi<span className="sr-only"> {servizio.nome}</span>
          </button>
        </>
      )}
      {(mancanti.length > 0 || bersagli.length === 0) && (
        <button type="button" className="btn btn-bordo btn-sm" aria-disabled={bersagli.length === 0 || undefined}
          aria-describedby={bersagli.length === 0 ? idMotivo : undefined}
          aria-expanded={!unoSolo && bersagli.length > 0 ? espanso : undefined}
          aria-controls={!unoSolo && bersagli.length > 0 ? idElenco : undefined}
          onClick={(e) => { if (unoSolo) { rimettiFocus(e.currentTarget); aggiungi(mancanti[0]); } else if (bersagli.length) setEspanso((x) => !x); }}>
          Aggiungi<span className="sr-only"> {servizio.nome}</span>
          <Freccia />
        </button>
      )}
      {bersagli.length === 0 && (
        // Il motivo porta ai prodotti compatibili.
        <p id={idMotivo} className="text-small">
          <Link href={`/prodotti/?servizio=${servizio.id}`} className="link inline-flex min-h-target items-center">Aggiungi prima un prodotto compatibile</Link>
        </p>
      )}
    </div>
  );

  const sotto = (
    <>
      {!unoSolo && bersagli.length > 0 && espanso && mancanti.length > 0 && (
        <ul id={idElenco} className="mt-2">
          {(soloAggiunta ? mancanti : bersagli).map((b) => {
            const a = catalogo.ambiti[b.prodotto.ambito];
            const nome = [b.prodotto.nome, b.variante].filter(Boolean).join(' · ');
            return (
              <li key={b.chiave} className="filetto flex flex-wrap items-center gap-x-4 gap-y-1 border-t py-2">
                <Chip colore={a.colore}>{a.nome}</Chip>
                <span className="min-w-0 flex-1 basis-40 break-words font-semibold">{nome}</span>
                {b.aggiunto && !inviata ? (
                  <span className="flex min-h-target items-center gap-2 text-small"><Check size={16} strokeWidth={1.5} aria-hidden="true" />Nella selezione</span>
                ) : (
                  <button type="button" className="btn btn-bordo btn-sm" onClick={(e) => { rimettiFocus(e.currentTarget); aggiungi(b); }}>
                    Aggiungi a questo prodotto<span className="sr-only">: {nome}</span>
                    <Freccia />
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}
      {rimossaQui && <div ref={zonaAvviso}><AvvisoRimozione className="mt-2" /></div>}
    </>
  );
  return { comando, sotto, bersagli, mancanti };
}
