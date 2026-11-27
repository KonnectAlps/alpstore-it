'use client';
// Foglio di stampa della Selezione («Salva come PDF»). Nel wireframe il documento non è disegnato:
// impaginazione e frasi di questo foglio sono una proposta (vedi DECISIONI-DA-RIVEDERE.md).
import { useEffect, useMemo, useState } from 'react';
import qrcode from '@/lib/vendor/qrcode.min.js';
import { useCatalogo } from '../ContestoCatalogo';
import { useSelezione } from '@/lib/selezione/store';
import { riepiloga, nomeRiga, prezzoRiga, righeSubtotali, notaEscluse } from '@/lib/selezione/riepilogo';
import { codifica } from '@/lib/selezione/collegamento';
import { dettaglioRiga } from './RigheSolaLettura';
import { dataCompleta, giornoMese, pezziTesto } from '@/lib/formato';

/** Apre la finestra di stampa con il solo documento. Stampando in altro modo si stampa la pagina com'è. */
export function stampaDocumento() {
  const radice = document.documentElement;
  radice.dataset.stampa = 'documento';
  window.addEventListener('afterprint', () => { delete radice.dataset.stampa; }, { once: true });
  window.print();
}

function Qr({ testo }: { testo: string }) {
  const disegno = useMemo(() => {
    try {
      const qr = qrcode(0, 'M');
      qr.addData(testo);
      qr.make();
      const n = qr.getModuleCount();
      let d = '';
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`;
      return { n, d };
    } catch { return null; } // testo troppo lungo per un QR
  }, [testo]);
  if (!disegno) return null;
  const m = 4; // margine bianco richiesto dai lettori
  return (
    <svg viewBox={`${-m} ${-m} ${disegno.n + 2 * m} ${disegno.n + 2 * m}`} className="documento-qr" role="img" aria-label="Codice QR che riapre la selezione" shapeRendering="crispEdges">
      <rect x={-m} y={-m} width={disegno.n + 2 * m} height={disegno.n + 2 * m} fill="#ffffff" />
      <path d={disegno.d} fill="#000000" />
    </svg>
  );
}

export function Documento() {
  const catalogo = useCatalogo();
  const { selezione, pronta } = useSelezione();
  const [origine, setOrigine] = useState('');
  useEffect(() => setOrigine(window.location.origin), []);
  if (!pronta || !selezione.voci.length) return null;
  const r = riepiloga(selezione, catalogo);
  const link = origine ? `${origine}/${codifica(selezione)}` : '';
  const { recapiti } = catalogo;
  return (
    <div className="documento" aria-hidden="true">
      <p className="documento-marchio font-display">AlpStore</p>
      <p className="documento-titolo">Selezione e richiesta</p>
      <p>Prezzi aggiornati al {dataCompleta(new Date())}.{selezione.inviata && ` Richiesta inviata il ${giornoMese(selezione.inviata)}.`}</p>
      <p>Versione di prova: nessuna richiesta viene inviata.</p>

      <table>
        <thead><tr><th scope="col">Voce</th><th scope="col">Prezzo</th></tr></thead>
        <tbody>
          {r.righe.map((x) => (
            <tr key={x.chiave}>
              <td className={x.genere === 'servizio' ? 'documento-rientro' : ''}><strong>{nomeRiga(x)}</strong><br />{dettaglioRiga(x)}</td>
              <td>{prezzoRiga(x)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <table className="documento-totali">
        <tbody>{righeSubtotali(r).map((x) => <tr key={x.nome}><td>{x.nome}</td><td>{x.valore}</td></tr>)}</tbody>
      </table>
      <p>IVA esclusa.{notaEscluse(r) && ` ${notaEscluse(r)}`}</p>

      {r.zone.length > 0 && (
        <div className="documento-blocco">
          <p className="documento-sezione">Zone segnate</p>
          {r.zone.map((g) => <p key={g.caso}>{g.nome}: {g.righe.map((z) => `${z.nome} ${pezziTesto(z.pezzi)}`).join(', ')}</p>)}
        </div>
      )}

      {r.consegna.length > 0 && (
        <div className="documento-blocco">
          <p className="documento-sezione">Prima della consegna</p>
          {r.consegna.map((g) => <p key={g.id}>{g.testo}<br /><span className="documento-piccolo">{g.prodotti.join(', ')}</span></p>)}
        </div>
      )}

      {link && (
        <div className="documento-blocco documento-riapri">
          <Qr testo={link} />
          <div>
            <p className="documento-sezione">Riapri la selezione</p>
            <p>Inquadra il codice o apri il collegamento: i prezzi saranno quelli del giorno in cui lo apri.</p>
            <p><a href={link} className="documento-link">{link}</a></p>
          </div>
        </div>
      )}

      <p className="documento-blocco documento-piccolo">
        {recapiti.ragioneSociale} · {recapiti.via}, {recapiti.citta} · {recapiti.telefono} · {recapiti.email}
      </p>
    </div>
  );
}
