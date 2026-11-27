// Articoli e guide: un file Markdown per articolo in content/articoli/.
// In cima al file, tra due righe «---», ci sono i dati dell'articolo; sotto, il testo.
import { marked } from 'marked';

export const CATEGORIE = ['guide', 'approfondimenti'];
const DATA_DA_INSERIRE = 'da-inserire';
const OBBLIGATORI = ['titolo', 'categoria', 'ambito', 'data', 'estratto', 'introduzione', 'copertina', 'descrizionePagina', 'collegati'];
const FACOLTATIVI = ['titoloPagina', 'notaFinale', 'configuratore'];

/** Legge la testata «campo: valore». I valori si scrivono così come sono, senza virgolette. */
export function leggiTestata(testo, segnala) {
  const righe = testo.replace(/^﻿/, '').split(/\r?\n/);
  if (righe[0].trim() !== '---') { segnala('riga 1', 'il file non inizia con la riga ---', 'la prima riga del file deve essere ---'); return null; }
  const fine = righe.findIndex((r, i) => i > 0 && r.trim() === '---');
  if (fine < 0) { segnala('testata', 'manca la riga --- che chiude i dati dell\'articolo', 'aggiungi una riga con --- tra i dati e il testo'); return null; }
  const dati = {};
  let elenco = null;
  let ok = true;
  for (let i = 1; i < fine; i++) {
    const r = righe[i];
    if (!r.trim()) continue;
    const voce = /^\s*-\s+(.*)$/.exec(r);
    if (voce) {
      if (!elenco) { segnala(`riga ${i + 1}`, 'c\'è una voce di elenco senza il nome del campo sopra', 'le righe con il trattino vanno sotto «collegati:»'); ok = false; continue; }
      dati[elenco].push({ riga: i + 1, testo: voce[1].trim() });
      continue;
    }
    const m = /^([A-Za-z]+):(.*)$/.exec(r);
    if (!m) { segnala(`riga ${i + 1}`, `riga non valida: «${r.slice(0, 50)}»`, 'scrivi «campo: valore» su una riga sola'); ok = false; continue; }
    const [, chiave, valore] = m;
    if (chiave in dati) { segnala(`riga ${i + 1}`, `il campo "${chiave}" è ripetuto`, 'lascialo una volta sola'); ok = false; }
    if (chiave === 'collegati' && !valore.trim()) { dati[chiave] = []; elenco = chiave; } else { dati[chiave] = valore.trim(); elenco = null; }
  }
  return ok ? { dati, corpo: righe.slice(fine + 1).join('\n'), primaRigaCorpo: fine + 2 } : null;
}

/** «3/11/2026» → «2026-11-03». Restituisce null se la data non esiste. */
export function dataIso(testo) {
  const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(testo);
  if (!m) return null;
  const [g, me, a] = m.slice(1).map(Number);
  const d = new Date(Date.UTC(a, me - 1, g));
  if (d.getUTCFullYear() !== a || d.getUTCMonth() !== me - 1 || d.getUTCDate() !== g) return null;
  return `${a}-${String(me).padStart(2, '0')}-${String(g).padStart(2, '0')}`;
}

const proteggi = (s) => s.replace(/&(?!#?\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ancora = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const AMMESSI = new Set(['paragraph', 'text', 'heading', 'list', 'list_item', 'table', 'space', 'strong', 'em', 'link', 'codespan', 'br', 'escape']);
const NOMI = { html: 'codice HTML', image: 'un\'immagine nel testo', code: 'un blocco di codice (controlla anche le righe che iniziano con 4 spazi)',
  blockquote: 'una citazione (riga che inizia con >)', hr: 'una riga di separazione ---', def: 'un link definito a parte', del: 'testo barrato' };

const ENTITA = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'" };
const soloTesto = (html) => html.replace(/<[^>]*>/g, '').replace(/&(amp|lt|gt|quot|#39);/g, (e) => ENTITA[e]);

/** Controlla il testo e lo trasforma in HTML. Restituisce anche i titoli delle sezioni (per il sommario). */
export function leggiCorpo(corpo, primaRiga, segnala) {
  const riga = (raw) => {
    const i = corpo.indexOf((raw ?? '').split('\n')[0]);
    return i < 0 ? 'testo' : `riga ${primaRiga + corpo.slice(0, i).split('\n').length - 1}`;
  };
  const elementi = marked.lexer(corpo, { gfm: true });
  let valido = true;
  const errore = (dove, problema, rimedio) => { valido = false; segnala(dove, problema, rimedio); };
  marked.walkTokens(elementi, (t) => {
    if (!AMMESSI.has(t.type)) errore(riga(t.raw), `elemento non previsto nel testo: ${NOMI[t.type] ?? t.type}`, 'usa paragrafi, titoli di sezione con ##, elenchi, tabelle, grassetto e link');
    if (t.type === 'heading' && t.depth !== 2) errore(riga(t.raw), `titolo con ${'#'.repeat(t.depth)}`, 'i titoli delle sezioni si scrivono con due cancelletti: ## Titolo (il titolo dell\'articolo sta nella testata)');
    if (t.type === 'link' && !/^(\/(?!\/)|https:\/\/|mailto:|#)/.test(t.href)) errore(riga(t.raw), `link non valido: "${t.href}"`, 'un link inizia con /, https://, mailto: oppure #');
  });
  if (!corpo.trim()) errore('testo', 'l\'articolo non ha testo', 'scrivi il testo sotto la seconda riga ---');
  if (!valido) return null;

  const sezioni = [];
  const resa = new marked.Renderer();
  resa.heading = function ({ tokens }) {
    const contenuto = this.parser.parseInline(tokens);
    const testo = soloTesto(contenuto); // per il sommario serve il testo, senza tag né codici
    let id = ancora(testo) || 'sezione';
    while (sezioni.some((s) => s.id === id)) id += '-2';
    sezioni.push({ id, testo });
    return `<h2 id="${id}">${contenuto}</h2>\n`;
  };
  resa.link = function ({ href, tokens }) { return `<a href="${proteggi(href)}">${this.parser.parseInline(tokens)}</a>`; };
  // Una tabella con la seconda intestazione vuota è un riquadro di parametri: «voce | valore».
  resa.table = function ({ header, rows }) {
    const cella = (c) => this.parser.parseInline(c.tokens);
    const corpoRighe = (conVoce) => rows.map((r) => `<tr>${r.map((c, i) => (conVoce && i === 0 ? `<th scope="row">${cella(c)}</th>` : `<td>${cella(c)}</td>`)).join('')}</tr>`).join('');
    if (header.length === 2 && !header[1].text.trim())
      return `<table class="parametri"><caption>${cella(header[0])}</caption><tbody>${corpoRighe(true)}</tbody></table>\n`;
    return `<table><thead><tr>${header.map((c) => `<th scope="col">${cella(c)}</th>`).join('')}</tr></thead><tbody>${corpoRighe(false)}</tbody></table>\n`;
  };
  const html = marked.parser(elementi, { renderer: resa });
  return { html, sezioni };
}

export function leggiArticolo(testo, { segnala, idAmbiti, idServizi, idCasi, fileProdotti, immagini, nomeGenerico }) {
  const t = leggiTestata(testo, segnala);
  if (!t) return null;
  const { dati: a } = t;
  let valido = true;
  const errore = (campo, problema, rimedio) => { valido = false; segnala(campo, problema, rimedio); };
  const ammessi = [...OBBLIGATORI, ...FACOLTATIVI];
  for (const k of Object.keys(a)) if (!ammessi.includes(k)) errore(k, 'campo sconosciuto', `i campi ammessi sono: ${ammessi.join(', ')} (maiuscole comprese)`);
  for (const k of OBBLIGATORI) if (!(k in a)) errore(k, 'campo mancante', `aggiungi «${k}:» nella testata`);
  for (const k of ammessi) if (k !== 'collegati' && k in a && !a[k]) errore(k, 'il campo è vuoto', FACOLTATIVI.includes(k) ? 'scrivi il valore oppure togli la riga' : 'scrivi il valore dopo i due punti');
  if (a.categoria && !CATEGORIE.includes(a.categoria)) errore('categoria', `categoria che non esiste: "${a.categoria}"`, `scrivi ${CATEGORIE.join(' oppure ')}`);
  if (a.ambito && !idAmbiti.includes(a.ambito)) errore('ambito', `ambito che non esiste: "${a.ambito}"`, `valori ammessi: ${idAmbiti.join(', ')}`);
  let iso = null;
  if (a.data && a.data !== DATA_DA_INSERIRE) {
    iso = dataIso(a.data);
    if (!iso) errore('data', `data non valida: "${a.data}"`, `scrivi giorno/mese/anno, per esempio 3/11/2026, oppure ${DATA_DA_INSERIRE}`);
  }
  // idCasi è null quando content/configuratore.json non si riesce a leggere: l'errore è già segnalato lì.
  if (a.configuratore && idCasi && !idCasi.includes(a.configuratore)) errore('configuratore', `caso del configuratore che non esiste: "${a.configuratore}"`, `casi in content/configuratore.json: ${idCasi.join(', ')}`);
  if (a.copertina && a.copertina !== 'nessuna') {
    if (!/\.(jpe?g|png|webp)$/i.test(a.copertina)) errore('copertina', 'immagine non valida', 'scrivi il nome del file (jpg, png o webp) oppure nessuna');
    else if (!immagini.includes(a.copertina)) {
      const quasi = immagini.find((n) => n.toLowerCase() === a.copertina.toLowerCase());
      errore('copertina', `immagine mancante: immagini/articoli/${a.copertina}`,
        quasi ? `il file si chiama "${quasi}": maiuscole e minuscole devono essere identiche` : 'carica il file in immagini/articoli/ oppure scrivi nessuna');
    } else if (nomeGenerico(a.copertina)) errore('copertina', `il nome "${a.copertina}" non descrive l'immagine, e il sito lo usa come testo alternativo`, 'rinomina il file in modo descrittivo');
  }
  const collegati = [];
  if ('collegati' in a) {
    if (!Array.isArray(a.collegati)) errore('collegati', 'deve essere un elenco', 'scrivi «collegati:» e sotto una riga «- prodotto: nome-del-file» o «- servizio: id» per ciascuno');
    else for (const v of a.collegati) {
      const m = /^(prodotto|servizio):\s*(\S+)$/.exec(v.testo);
      if (!m) errore(`riga ${v.riga}`, `voce non valida in collegati: «${v.testo}»`, 'scrivi «- prodotto: nome-del-file» oppure «- servizio: id-del-servizio»');
      else if (m[1] === 'prodotto' && !fileProdotti.includes(`${m[2]}.json`)) errore(`riga ${v.riga}`, `prodotto che non esiste: "${m[2]}"`, 'scrivi il nome del file in content/prodotti/ senza .json');
      else if (m[1] === 'servizio' && !idServizi.includes(m[2])) errore(`riga ${v.riga}`, `servizio che non esiste: "${m[2]}"`, `valori ammessi: ${idServizi.join(', ')}`);
      else collegati.push({ tipo: m[1], id: m[2] });
    }
  }
  const resa = leggiCorpo(t.corpo, t.primaRigaCorpo, (...x) => { valido = false; segnala(...x); });
  if (!valido || !resa) return null;
  return {
    titolo: a.titolo, categoria: a.categoria, ambito: a.ambito, data: iso ? a.data : null, dataIso: iso,
    estratto: a.estratto, introduzione: a.introduzione, copertina: a.copertina === 'nessuna' ? null : a.copertina,
    titoloPagina: a.titoloPagina ?? `${a.titolo} · AlpStore`, descrizionePagina: a.descrizionePagina,
    notaFinale: a.notaFinale ?? null, configuratore: a.configuratore ?? null, collegati, ...resa,
  };
}
