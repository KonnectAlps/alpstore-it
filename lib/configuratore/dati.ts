// Prepara in fase di build i dati del configuratore.
import { contenuti, ambito } from '../contenuti';
import type { RigaCaso } from '../contenuti/tipi';
import type { DatiConfiguratore, RigaDati } from './tipi';

export function datiConfiguratore(): DatiConfiguratore {
  const c = contenuti();
  const conf = c.configuratore;
  const riga = (r: RigaCaso | { funzione: string } | { prodotto: string; tipo: string }): RigaDati => {
    if ('funzione' in r) {
      const f = conf.funzioni.find((x) => x.id === r.funzione)!;
      return { id: f.id, nome: f.nomeBreve ?? f.nome, sotto: f.requisiti ? `${f.requisiti} · modello scelto dal tecnico` : 'Modello scelto dal tecnico' };
    }
    const p = c.prodotti.find((x) => x.slug === r.prodotto)!;
    return { id: p.id, nome: p.nome, sotto: r.tipo };
  };
  return {
    casi: conf.casi.map((x) => ({ ...x, colore: ambito(x.ambito).colore, righe: x.righe.map((r) => ({ ...riga(r), perUnita: r.perUnita })) })),
    casoDiverso: conf.casoDiverso,
    famiglie: conf.famiglie.map((f) => ({ id: f.id, nome: f.nome, testo: f.testo, riga: riga(f) })),
    calcolatore: conf.calcolatore,
    testiServizi: Object.fromEntries(c.servizi.map((s) => [s.id, conf.testiServizi[s.id] ?? { testo: s.descrizione, linea: false }])),
    inEvidenza: c.vociSpeciali.filter((v) => v.suRichiesta).map((v) => v.id),
    esempi: Object.fromEntries(c.esempi.filter((e) => e.configuratore).map((e) => [e.slug, { titolo: e.titoloScheda, caso: e.configuratore!, quantita: e.configuratoreQuantita ?? null }])),
  };
}
