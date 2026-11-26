import { PaginaCatalogo } from '@/components/catalogo/PaginaCatalogo';
import { metaCatalogo } from '@/components/catalogo/meta';

export const generateMetadata = () => metaCatalogo(1);
export default function Pagina() {
  return <PaginaCatalogo pagina={1} />;
}
