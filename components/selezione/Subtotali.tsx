import { type Riepilogo, righeSubtotali, notaEscluse } from '@/lib/selezione/riepilogo';

/** I due subtotali, mai un totale unico. I canoni partono da un minimo: anche la loro somma resta «da». */
export function Subtotali({ riepilogo, className = '' }: { riepilogo: Riepilogo; className?: string }) {
  const righe = righeSubtotali(riepilogo);
  const nota = notaEscluse(riepilogo);
  return (
    <div className={className}>
      {righe.length > 0 && (
        <dl>
          {righe.map((x) => (
            <div key={x.nome} className="filetto flex justify-between gap-4 border-b py-2">
              <dt>{x.nome}</dt><dd className="tabular text-right font-semibold">{x.valore}</dd>
            </div>
          ))}
        </dl>
      )}
      <p className="mt-2 text-small text-muted">IVA esclusa.{nota && ` ${nota}`}</p>
    </div>
  );
}
