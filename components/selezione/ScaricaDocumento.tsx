'use client';
import { useRef, useState } from 'react';
import { useCatalogo } from '../ContestoCatalogo';
import { useSelezione } from '@/lib/selezione/store';
import { Freccia } from '../ui/Freccia';

const due = (n: number) => String(n).padStart(2, '0');

/** «Scarica documento»: crea il PDF della selezione e lo scarica. */
export function ScaricaDocumento({ primario = false }: { primario?: boolean }) {
  const catalogo = useCatalogo();
  const { selezione } = useSelezione();
  const [stato, setStato] = useState<'pronto' | 'creazione' | 'errore'>('pronto');
  const inCorso = useRef(false);

  const scarica = async () => {
    if (inCorso.current) return;
    inCorso.current = true;
    setStato('creazione');
    try {
      const { creaDocumentoPdf } = await import('./documentoPdf');
      const oggi = new Date();
      const file = await creaDocumentoPdf(selezione, catalogo, window.location.origin, oggi);
      const indirizzo = URL.createObjectURL(file);
      const a = document.createElement('a');
      a.href = indirizzo;
      a.download = `alpstore-selezione-${oggi.getFullYear()}-${due(oggi.getMonth() + 1)}-${due(oggi.getDate())}.pdf`;
      a.click();
      // Subito dopo il clic il browser potrebbe non aver ancora letto il file.
      window.setTimeout(() => URL.revokeObjectURL(indirizzo), 60_000);
      setStato('pronto');
    } catch (errore) {
      console.warn('Documento non creato:', errore);
      setStato('errore');
    } finally {
      inCorso.current = false;
    }
  };

  return (
    <>
      {/* Il pulsante resta attivo mentre crea il file: spegnendolo si perderebbe il fuoco. */}
      <button type="button" className={`btn ${primario ? 'btn-primario' : 'btn-bordo'}`} onClick={scarica} aria-busy={stato === 'creazione' || undefined}>
        Scarica documento{primario && <Freccia />}
      </button>
      {stato === 'errore' && <p role="alert" className="basis-full text-small text-state-error-text">Non è stato possibile creare il documento. Riprova.</p>}
    </>
  );
}
