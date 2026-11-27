import { contenuti, serviziCompatibili, serviziCerti } from './index';
import { PREFISSO_OLTRE } from './leggi-configuratore.mjs';
import type { CatalogoBrowser, ProdottoBrowser, VoceSpecialeBrowser } from '../catalogo-browser';
import type { FunzioneConfiguratore } from './tipi';

/** Quello che hanno in comune tutti i modelli: vale qualunque sia il modello scelto. */
const comuni = (elenchi: string[][]) => (elenchi.length ? elenchi[0].filter((x) => elenchi.every((e) => e.includes(x))) : []);

export function candidati(f: FunzioneConfiguratore) {
  const { prodotti = [], tipi = [], esclusi = [] } = f.candidati;
  return contenuti().prodotti.filter((p) => (prodotti.includes(p.slug) || tipi.includes(p.tipo)) && !esclusi.includes(p.slug));
}

/** Una funzione viaggia nella Selezione come un prodotto senza pagina e senza prezzo. */
function comeProdotto(f: FunzioneConfiguratore): ProdottoBrowser {
  const modelli = candidati(f);
  return {
    id: f.id, slug: null, nome: f.nome, ambito: f.ambito, prezzo: null, varianti: [], funzione: true,
    avvisi: comuni(modelli.map((p) => p.primaDellaConsegna)),
    servizi: comuni(modelli.map((p) => serviziCompatibili(p).map((s) => s.id))),
    certi: comuni(modelli.map(serviziCerti)),
  };
}

export function catalogoPerIlBrowser(): CatalogoBrowser {
  const c = contenuti();
  const { casi, famiglie, funzioni } = c.configuratore;
  const oltre: [string, VoceSpecialeBrowser][] = [
    ...casi.map((x) => ({ id: x.id, nome: x.nome, ambito: x.ambito })),
    ...famiglie.map((x) => ({
      id: x.id, nome: x.nome,
      ambito: 'funzione' in x ? funzioni.find((f) => f.id === x.funzione)!.ambito : c.prodotti.find((p) => p.slug === x.prodotto)!.ambito,
    })),
  ].map((x) => [PREFISSO_OLTRE + x.id, { nome: `${x.nome} · oltre 50`, nota: 'Da valutare con un tecnico', ambito: x.ambito }]);
  return {
    prodotti: Object.fromEntries([
      ...c.prodotti.map((p): ProdottoBrowser => ({
        id: p.id, slug: p.slug, nome: p.nome, ambito: p.ambito, prezzo: p.prezzo,
        varianti: p.varianti, avvisi: p.primaDellaConsegna, servizi: serviziCompatibili(p).map((s) => s.id), certi: serviziCerti(p),
      })),
      ...funzioni.map(comeProdotto),
    ].map((p) => [p.id, p])),
    servizi: Object.fromEntries(c.servizi.map((s) => [s.id, { id: s.id, nome: s.nome, descrizione: s.descrizione, ambito: s.ambito, canoneMensile: s.canoneMensile }])),
    ambiti: Object.fromEntries(c.ambiti.map((a) => [a.id, { nome: a.nome, colore: a.colore }])),
    avvisi: Object.fromEntries(Object.entries(c.avvisi).map(([id, a]) => [id, a.riepilogo ?? a.testo])),
    speciali: Object.fromEntries([...c.vociSpeciali.map((v): [string, VoceSpecialeBrowser] => [v.id, { nome: v.nome, nota: v.nota, ambito: v.ambito }]), ...oltre]),
    zone: Object.fromEntries(casi.filter((x) => x.zone.length).map((x) => [x.id, { nome: x.nome, zone: Object.fromEntries(x.zone.map((z) => [z.id, z.nome])) }])),
    recapiti: (({ ragioneSociale, via, citta, telefono, email }) => ({ ragioneSociale, via, citta, telefono, email }))(c.recapiti),
  };
}
