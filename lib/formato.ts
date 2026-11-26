/** 179 → «179 €», 3.5 → «3,50 €», 1250 → «1.250 €» */
export function euro(n: number, conCentesimi = !Number.isInteger(n)): string {
  const [intero, decimali] = (conCentesimi ? n.toFixed(2) : String(n)).split('.');
  const migliaia = intero.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${migliaia}${decimali ? ',' + decimali : ''} €`;
}
export const pezziTesto = (n: number) => (n === 1 ? '1 pezzo' : `${n} pezzi`);
export const vociTesto = (n: number) => (n === 1 ? '1 voce' : `${n} voci`);

/** Prezzo nelle card e nelle righe di elenco. */
export function prezzoCard(p: { prezzo: number | null; varianti: { prezzo: number }[] }): string {
  if (p.prezzo === null) return 'Su richiesta';
  return `${p.varianti.length ? 'da ' : ''}${euro(p.prezzo)} + IVA`;
}

const due = (n: number) => String(n).padStart(2, '0');
/** «26/11» */
export const giornoMese = (iso: string) => { const d = new Date(iso); return `${due(d.getDate())}/${due(d.getMonth() + 1)}`; };
/** «26/11/2026» */
export const dataCompleta = (d: Date) => `${due(d.getDate())}/${due(d.getMonth() + 1)}/${d.getFullYear()}`;
