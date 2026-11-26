import { contenuti } from '@/lib/contenuti';
import { BarraAmbiti } from './BarraAmbiti';
import { Catalogo } from './Catalogo';
import { schedeCatalogo } from './dati';

// Ordine dei chip come nel lotto 2; le marche nuove si aggiungono in coda da sole.
const ORDINE_CHIP = ['ZTE', 'Teltonika', 'MikroTik', 'UniFi'];

export function PaginaCatalogo({ pagina }: { pagina: number }) {
  const schede = schedeCatalogo();
  const { tipi, servizi } = contenuti();
  const posto = (m: string) => { const i = ORDINE_CHIP.indexOf(m); return i < 0 ? ORDINE_CHIP.length : i; };
  const opzioni = {
    marche: [...new Set(schede.map((s) => s.marca))].sort((a, b) => posto(a) - posto(b) || a.localeCompare(b, 'it')),
    tipi: tipi.filter((t) => schede.some((s) => s.tipo === t)),
    servizi: servizi.filter((v) => schede.some((s) => s.servizi.includes(v.id))).map(({ id, nome }) => ({ id, nome })),
  };
  return (
    <>
      <div className="contenitore pt-section-tight desktop:pt-section">
        <h1 className="text-h1">Catalogo prodotti</h1>
      </div>
      <BarraAmbiti attivo="tutti" className="mt-6 desktop:mt-16" />
      <div className="contenitore pb-section pt-6 tablet:pt-8">
        <Catalogo schede={schede} opzioni={opzioni} paginaIniziale={pagina} />
      </div>
    </>
  );
}
