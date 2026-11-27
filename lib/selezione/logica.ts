// Regole della Selezione: funzioni pure, senza browser.
// Si salvano solo identificativi, quantità e date: mai prezzi e mai dati di contatto.

export const GIORNI_DI_VALIDITA = 30;
export const PEZZI_MASSIMI = 999;

export type Periodo = 'mese' | 'anno';
export type VoceProdotto = { tipo: 'prodotto'; id: string; variante?: string; pezzi: number };
export type VoceServizio = { tipo: 'servizio'; id: string; prodotto: string; variante?: string; periodo: Periodo };
export type VoceDaValutare = { tipo: 'da-valutare'; id: string; pezzi?: number };
export type Voce = VoceProdotto | VoceServizio | VoceDaValutare;
/** Quanti apparati vanno posizionati in una zona della pianta. */
export type ZonaSegnata = { caso: string; zona: string; pezzi: number };
export interface Selezione { versione: 1; voci: Voce[]; zone: ZonaSegnata[]; inviata: string | null; aggiornata: string }

export const vuota = (): Selezione => ({ versione: 1, voci: [], zone: [], inviata: null, aggiornata: new Date(0).toISOString() });

/** La prima voce di una selezione vuota non si porta dietro le zone di quella precedente. */
const daCapo = (s: Selezione): Selezione => (s.voci.length ? s : { ...s, zone: [] });

/** Le zone di un caso sostituiscono quelle segnate prima per lo stesso caso. */
export function segnaZone(s: Selezione, caso: string, zone: { zona: string; pezzi: number }[]): Selezione {
  return { ...s, zone: [...s.zone.filter((z) => z.caso !== caso), ...zone.filter((z) => z.pezzi > 0).map((z) => ({ caso, ...z }))] };
}
export const togliZone = (s: Selezione, caso: string): Selezione => ({ ...s, zone: s.zone.filter((z) => z.caso !== caso) });

export const chiaveProdotto = (id: string, variante?: string) => (variante ? `${id}:${variante}` : id);
export const chiaveVoce = (v: Voce) =>
  v.tipo === 'prodotto' ? chiaveProdotto(v.id, v.variante)
    : v.tipo === 'servizio' ? `${chiaveProdotto(v.prodotto, v.variante)}+${v.id}`
      : `?${v.id}`;

export function aggiungiProdotto(prima: Selezione, id: string, pezzi: number, variante?: string): Selezione {
  const s = daCapo(prima);
  const chiave = chiaveProdotto(id, variante);
  const gia = s.voci.find((v) => v.tipo === 'prodotto' && chiaveVoce(v) === chiave);
  const voci: Voce[] = gia
    ? s.voci.map((v) => (v === gia ? { ...(gia as VoceProdotto), pezzi: Math.min(PEZZI_MASSIMI, (gia as VoceProdotto).pezzi + pezzi) } : v))
    : [...s.voci, { tipo: 'prodotto', id, ...(variante ? { variante } : {}), pezzi: Math.min(PEZZI_MASSIMI, pezzi) }];
  return { ...s, voci };
}

/** Un servizio esiste solo agganciato a un prodotto presente nella selezione. */
export function aggiungiServizio(s: Selezione, servizio: string, prodotto: string, variante?: string): Selezione {
  const chiaveP = chiaveProdotto(prodotto, variante);
  const posizione = s.voci.findIndex((v) => v.tipo === 'prodotto' && chiaveVoce(v) === chiaveP);
  if (posizione < 0) return s;
  const nuova: VoceServizio = { tipo: 'servizio', id: servizio, prodotto, ...(variante ? { variante } : {}), periodo: 'mese' };
  if (s.voci.some((v) => chiaveVoce(v) === chiaveVoce(nuova))) return s;
  let fine = posizione + 1;
  while (fine < s.voci.length && s.voci[fine].tipo === 'servizio') fine++;
  return { ...s, voci: [...s.voci.slice(0, fine), nuova, ...s.voci.slice(fine)] };
}

export function aggiungiDaValutare(prima: Selezione, id: string, pezzi?: number): Selezione {
  const s = daCapo(prima);
  if (s.voci.some((v) => v.tipo === 'da-valutare' && v.id === id)) return s;
  return { ...s, voci: [...s.voci, { tipo: 'da-valutare', id, ...(pezzi ? { pezzi } : {}) }] };
}

export function cambiaPezzi(s: Selezione, chiave: string, pezzi: number): Selezione {
  const n = Math.min(PEZZI_MASSIMI, Math.max(1, Math.trunc(pezzi) || 1));
  return { ...s, voci: s.voci.map((v) => (v.tipo === 'prodotto' && chiaveVoce(v) === chiave ? { ...v, pezzi: n } : v)) };
}

/**
 * Sostituisce la lunghezza di una riga, nello stesso posto: pezzi e servizi restano.
 * Se quella lunghezza ha già una riga, le due si uniscono e i pezzi si sommano.
 */
export function cambiaVariante(s: Selezione, chiave: string, variante: string): Selezione {
  const vecchia = s.voci.find((v): v is VoceProdotto => v.tipo === 'prodotto' && chiaveVoce(v) === chiave);
  if (!vecchia || vecchia.variante === variante) return s;
  const nuovaChiave = chiaveProdotto(vecchia.id, variante);
  const gia = s.voci.find((v): v is VoceProdotto => v.tipo === 'prodotto' && chiaveVoce(v) === nuovaChiave);
  const suo = (v: Voce): v is VoceServizio => v.tipo === 'servizio' && chiaveProdotto(v.prodotto, v.variante) === chiave;
  if (!gia) return { ...s, voci: s.voci.map((v) => (v === vecchia || suo(v) ? { ...v, variante } : v)) };
  let unita: Selezione = {
    ...s,
    voci: s.voci.filter((v) => v !== vecchia && !suo(v))
      .map((v) => (v === gia ? { ...gia, pezzi: Math.min(PEZZI_MASSIMI, gia.pezzi + vecchia.pezzi) } : v)),
  };
  for (const servizio of s.voci.filter(suo)) {
    unita = aggiungiServizio(unita, servizio.id, vecchia.id, variante);
    // Se la riga che resta aveva già quel servizio, vale il suo periodo.
    if (!s.voci.some((v) => v.tipo === 'servizio' && v.id === servizio.id && chiaveProdotto(v.prodotto, v.variante) === nuovaChiave))
      unita = cambiaPeriodo(unita, `${nuovaChiave}+${servizio.id}`, servizio.periodo);
  }
  return unita;
}

export function cambiaPeriodo(s: Selezione, chiave: string, periodo: Periodo): Selezione {
  return { ...s, voci: s.voci.map((v) => (v.tipo === 'servizio' && chiaveVoce(v) === chiave ? { ...v, periodo } : v)) };
}

/** Toglie più voci insieme (un servizio agganciato a più prodotti). */
export function rimuoviMolte(s: Selezione, chiavi: string[]): { selezione: Selezione; tolte: { posizione: number; voce: Voce }[] } {
  const tolte = s.voci.map((voce, posizione) => ({ voce, posizione })).filter((x) => chiavi.includes(chiaveVoce(x.voce)));
  return { selezione: { ...s, voci: s.voci.filter((v) => !chiavi.includes(chiaveVoce(v))) }, tolte };
}

/** Due selezioni hanno lo stesso contenuto, qualunque sia l'ordine. */
export function stessoContenuto(a: Selezione, b: Selezione): boolean {
  const impronta = (s: Selezione) => [
    ...s.voci.map((v) => JSON.stringify([chiaveVoce(v), 'pezzi' in v ? v.pezzi ?? null : null, v.tipo === 'servizio' ? v.periodo : null])),
    ...s.zone.map((z) => JSON.stringify([z.caso, z.zona, z.pezzi])),
  ].sort().join('|');
  return impronta(a) === impronta(b);
}

/** Toglie una voce; se è un prodotto toglie anche i suoi servizi. */
export function rimuovi(s: Selezione, chiave: string): { selezione: Selezione; tolte: { posizione: number; voce: Voce }[] } {
  const bersaglio = s.voci.find((v) => chiaveVoce(v) === chiave);
  if (!bersaglio) return { selezione: s, tolte: [] };
  const daTogliere = (v: Voce) => v === bersaglio
    || (bersaglio.tipo === 'prodotto' && v.tipo === 'servizio' && chiaveProdotto(v.prodotto, v.variante) === chiave);
  const tolte = s.voci.map((voce, posizione) => ({ voce, posizione })).filter((x) => daTogliere(x.voce));
  return { selezione: { ...s, voci: s.voci.filter((v) => !daTogliere(v)) }, tolte };
}

export function ripristina(s: Selezione, tolte: { posizione: number; voce: Voce }[]): Selezione {
  const voci = [...s.voci];
  for (const { posizione, voce } of tolte) {
    if (!voci.some((v) => chiaveVoce(v) === chiaveVoce(voce))) voci.splice(Math.min(posizione, voci.length), 0, voce);
  }
  return { ...s, voci };
}

/** Legge quello che c'è nel browser. Se è scaduto o rovinato restituisce null. */
export function interpreta(testo: string, adesso = Date.now()): Selezione | null {
  let d: unknown;
  try { d = JSON.parse(testo); } catch { return null; }
  const s = d as Partial<Selezione> | null;
  if (!s || s.versione !== 1 || !Array.isArray(s.voci) || typeof s.aggiornata !== 'string') return null;
  const quando = Date.parse(s.aggiornata);
  if (!Number.isFinite(quando) || adesso - quando > GIORNI_DI_VALIDITA * 86_400_000) return null;
  // Si ricostruisce ogni voce tenendo solo i campi previsti.
  const voci: Voce[] = [];
  for (const v of s.voci as unknown[]) {
    const x = v as Record<string, unknown>;
    if (!x || typeof x.id !== 'string') continue;
    const variante = typeof x.variante === 'string' ? { variante: x.variante } : {};
    if (x.tipo === 'prodotto' && Number.isInteger(x.pezzi) && (x.pezzi as number) > 0)
      voci.push({ tipo: 'prodotto', id: x.id, ...variante, pezzi: Math.min(PEZZI_MASSIMI, x.pezzi as number) });
    else if (x.tipo === 'servizio' && typeof x.prodotto === 'string')
      voci.push({ tipo: 'servizio', id: x.id, prodotto: x.prodotto, ...variante, periodo: x.periodo === 'anno' ? 'anno' : 'mese' });
    else if (x.tipo === 'da-valutare')
      voci.push({ tipo: 'da-valutare', id: x.id, ...(Number.isInteger(x.pezzi) ? { pezzi: x.pezzi as number } : {}) });
  }
  const senzaOrfani = voci.filter((v) => v.tipo !== 'servizio'
    || voci.some((p) => p.tipo === 'prodotto' && chiaveVoce(p) === chiaveProdotto(v.prodotto, v.variante)));
  const zone: ZonaSegnata[] = [];
  for (const z of (Array.isArray(s.zone) ? s.zone : []) as unknown[]) {
    const x = z as Record<string, unknown>;
    if (x && typeof x.caso === 'string' && typeof x.zona === 'string' && Number.isInteger(x.pezzi) && (x.pezzi as number) > 0)
      zone.push({ caso: x.caso, zona: x.zona, pezzi: Math.min(PEZZI_MASSIMI, x.pezzi as number) });
  }
  return { versione: 1, voci: senzaOrfani, zone, inviata: typeof s.inviata === 'string' ? s.inviata : null, aggiornata: s.aggiornata };
}
