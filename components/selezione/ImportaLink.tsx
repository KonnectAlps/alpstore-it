'use client';
// Riceve il collegamento che riapre una Selezione: quello che sta dopo il «#».
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { PREFISSO, decodifica } from '@/lib/selezione/collegamento';
import { riceviDaLink } from '@/lib/selezione/store';
import { riepiloga } from '@/lib/selezione/riepilogo';
import { useCatalogo } from '../ContestoCatalogo';

export function ImportaLink() {
  const router = useRouter();
  const catalogo = useCatalogo();
  useEffect(() => {
    const controlla = () => {
      const hash = window.location.hash;
      if (!hash.startsWith(PREFISSO)) return;
      const arrivo = decodifica(hash);
      // Il collegamento si toglie dall'indirizzo: ricaricando la pagina non si ripete la domanda.
      window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
      // Un link senza nessuna voce ancora a catalogo non sostituisce niente.
      if (arrivo && riepiloga(arrivo, catalogo).quanteVoci > 0 && riceviDaLink(arrivo) === 'aperta') router.push('/selezione/');
    };
    controlla();
    window.addEventListener('hashchange', controlla);
    return () => window.removeEventListener('hashchange', controlla);
  }, [router, catalogo]);
  return null;
}
