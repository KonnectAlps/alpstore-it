import { ambitiDelCatalogo } from '@/lib/contenuti';
import { PaginaCatalogo } from '@/components/catalogo/PaginaCatalogo';
import { metaAmbito } from '@/components/catalogo/meta';

export const dynamicParams = false;
export const generateStaticParams = () => ambitiDelCatalogo().map((a) => ({ id: a.id }));
type Parametri = { params: Promise<{ id: string }> };
export async function generateMetadata({ params }: Parametri) {
  return metaAmbito((await params).id, 1);
}
export default async function Pagina({ params }: Parametri) {
  return <PaginaCatalogo pagina={1} idAmbito={(await params).id} />;
}
