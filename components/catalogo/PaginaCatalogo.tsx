import { ambito, contenuti } from '@/lib/contenuti';
import { Chip } from '../ui/ChipAmbito';
import { BarraAmbiti } from './BarraAmbiti';
import { Catalogo } from './Catalogo';
import { schedeCatalogo } from './dati';

// Ordine dei chip come nel lotto 2; le marche nuove si aggiungono in coda da sole.
const ORDINE_CHIP = ['ZTE', 'Teltonika', 'MikroTik', 'UniFi'];

export function PaginaCatalogo({ pagina, idAmbito }: { pagina: number; idAmbito?: string }) {
  const schede = schedeCatalogo(idAmbito);
  const vista = idAmbito ? ambito(idAmbito) : null;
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
        {vista ? (
          <div className="grid gap-4 desktop:grid-cols-12 desktop:items-end desktop:gap-gutter">
            <div className="desktop:col-span-7">
              <Chip colore={vista.colore}>{String(schede.length)}<span className="sr-only"> {schede.length === 1 ? 'prodotto' : 'prodotti'}</span></Chip>
              <h1 className="mt-3 text-h1">{vista.nome}</h1>
            </div>
            {vista.testoVista && <p className="desktop:col-span-5">{vista.testoVista}</p>}
          </div>
        ) : (
          <h1 className="text-h1">Catalogo prodotti</h1>
        )}
      </div>
      <BarraAmbiti attivo={idAmbito ?? 'tutti'} className="mt-6 desktop:mt-16" />
      <div className="contenitore pb-section pt-6 tablet:pt-8">
        {/* La chiave azzera filtri e pagina passando da una vista all'altra. */}
        <Catalogo key={idAmbito ?? 'tutti'} schede={schede} opzioni={opzioni} paginaIniziale={pagina}
          base={idAmbito ? `/prodotti/ambito/${idAmbito}/` : '/prodotti/'} />
      </div>
    </>
  );
}
