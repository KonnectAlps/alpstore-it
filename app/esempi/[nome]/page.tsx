import type { Metadata } from 'next';
import { contenuti } from '@/lib/contenuti';
import { PaginaInPreparazione } from '@/components/PaginaInPreparazione';

export const dynamicParams = false;
export const generateStaticParams = () => contenuti().esempi.map((e) => ({ nome: e.slug }));
const trova = (nome: string) => contenuti().esempi.find((e) => e.slug === nome)!;

export async function generateMetadata({ params }: { params: Promise<{ nome: string }> }): Promise<Metadata> {
  return { title: `${trova((await params).nome).titoloScheda} · AlpStore` };
}
export default async function Pagina({ params }: { params: Promise<{ nome: string }> }) {
  return <PaginaInPreparazione titolo={trova((await params).nome).titoloScheda} />;
}
