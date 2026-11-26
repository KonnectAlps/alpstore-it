'use client';
import { createContext, useContext } from 'react';
import type { CatalogoBrowser } from '@/lib/catalogo-browser';

const Contesto = createContext<CatalogoBrowser | null>(null);

export function ContestoCatalogo({ dati, children }: { dati: CatalogoBrowser; children: React.ReactNode }) {
  return <Contesto.Provider value={dati}>{children}</Contesto.Provider>;
}
export function useCatalogo(): CatalogoBrowser {
  const c = useContext(Contesto);
  if (!c) throw new Error('Manca il catalogo');
  return c;
}
