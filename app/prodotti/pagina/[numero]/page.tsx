import { notFound } from 'next/navigation';
import { PaginaCatalogo } from '@/components/catalogo/PaginaCatalogo';
import { metaCatalogo } from '@/components/catalogo/meta';
import { numeroPagine } from '@/components/catalogo/dati';

export const dynamicParams = false;
// Almeno la pagina 2, perché l'esportazione statica vuole almeno un indirizzo.
export const generateStaticParams = () =>
  Array.from({ length: Math.max(1, numeroPagine() - 1) }, (_, i) => ({ numero: String(i + 2) }));

type Parametri = { params: Promise<{ numero: string }> };
export async function generateMetadata({ params }: Parametri) {
  return metaCatalogo(Number((await params).numero));
}
export default async function Pagina({ params }: Parametri) {
  const n = Number((await params).numero);
  if (n > numeroPagine()) notFound();
  return <PaginaCatalogo pagina={n} />;
}
