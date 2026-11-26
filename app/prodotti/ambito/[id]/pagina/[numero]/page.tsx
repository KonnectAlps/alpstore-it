import { notFound } from 'next/navigation';
import { ambitiDelCatalogo } from '@/lib/contenuti';
import { PaginaCatalogo } from '@/components/catalogo/PaginaCatalogo';
import { metaAmbito } from '@/components/catalogo/meta';
import { numeroPagine } from '@/components/catalogo/dati';

export const dynamicParams = false;
// L'esportazione statica vuole almeno un indirizzo: se nessun ambito ha una seconda pagina,
// si prepara comunque quella del primo, che risponde «pagina non trovata».
export function generateStaticParams() {
  const ambiti = ambitiDelCatalogo();
  const tutti = ambiti.flatMap((a) => Array.from({ length: numeroPagine(a.id) - 1 }, (_, i) => ({ id: a.id, numero: String(i + 2) })));
  return tutti.length ? tutti : [{ id: ambiti[0].id, numero: '2' }];
}

type Parametri = { params: Promise<{ id: string; numero: string }> };
export async function generateMetadata({ params }: Parametri) {
  const { id, numero } = await params;
  return metaAmbito(id, Number(numero));
}
export default async function Pagina({ params }: Parametri) {
  const { id, numero } = await params;
  const n = Number(numero);
  if (n > numeroPagine(id)) notFound();
  return <PaginaCatalogo pagina={n} idAmbito={id} />;
}
