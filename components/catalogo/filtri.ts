import type { Scheda } from './tipi';

export type Disposizione = '' | 'nome' | 'prezzo-su' | 'prezzo-giu';
export interface Filtri { marca: string; tipo: string; servizio: string; disponi: Disposizione }
export const NESSUNO: Filtri = { marca: '', tipo: '', servizio: '', disponi: '' };
export const DISPOSIZIONI: [Disposizione, string][] = [
  ['', 'Disponi per: catalogo'], ['nome', 'Nome, dalla A alla Z'], ['prezzo-su', 'Prezzo crescente'], ['prezzo-giu', 'Prezzo decrescente'],
];

export const filtriAttivi = (f: Filtri) => Boolean(f.marca || f.tipo || f.servizio || f.disponi);

export function leggiIndirizzo(ricerca: string): { filtri: Filtri; pagina: number | null } {
  const q = new URLSearchParams(ricerca);
  const disponi = q.get('disponi') ?? '';
  const pagina = Number(q.get('pagina'));
  return {
    filtri: {
      marca: q.get('marca') ?? '', tipo: q.get('tipo') ?? '', servizio: q.get('servizio') ?? '',
      disponi: (DISPOSIZIONI.some(([v]) => v === disponi) ? disponi : '') as Disposizione,
    },
    pagina: Number.isInteger(pagina) && pagina > 0 ? pagina : null,
  };
}

export function scriviIndirizzo(f: Filtri, pagina: number): string {
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(f)) if (v) q.set(k, v);
  if (pagina > 1) q.set('pagina', String(pagina));
  const testo = q.toString();
  return testo ? `?${testo}` : '';
}

export function applica(schede: Scheda[], f: Filtri): Scheda[] {
  const scelte = schede.filter((s) =>
    (!f.marca || s.marca === f.marca) && (!f.tipo || s.tipo === f.tipo) && (!f.servizio || s.servizi.includes(f.servizio)));
  if (!f.disponi) return scelte;
  const nome = new Intl.Collator('it', { numeric: true }).compare;
  if (f.disponi === 'nome') return [...scelte].sort((a, b) => nome(a.nome, b.nome));
  const verso = f.disponi === 'prezzo-su' ? 1 : -1;
  // «Su richiesta» va in fondo in entrambi i versi.
  return [...scelte].sort((a, b) => {
    if (a.prezzo === null || b.prezzo === null) return Number(a.prezzo === null) - Number(b.prezzo === null) || nome(a.nome, b.nome);
    return (a.prezzo - b.prezzo) * verso || nome(a.nome, b.nome);
  });
}
