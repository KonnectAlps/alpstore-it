import type { Metadata } from 'next';
import { ambito, ambitiDelCatalogo } from '@/lib/contenuti';
import { PaginaInPreparazione } from '@/components/PaginaInPreparazione';

export const dynamicParams = false;
export const generateStaticParams = () => ambitiDelCatalogo().map((a) => ({ id: a.id }));
type Parametri = { params: Promise<{ id: string }> };
export async function generateMetadata({ params }: Parametri): Promise<Metadata> {
  return { title: `${ambito((await params).id).nome} · AlpStore` };
}
export default async function Pagina({ params }: Parametri) {
  return <PaginaInPreparazione titolo={ambito((await params).id).nome} />;
}
