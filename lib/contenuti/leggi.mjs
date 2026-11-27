// Lettura e controllo dei contenuti. Usato da scripts/prepara.mjs (build e anteprima)
// e dal sito (lib/contenuti/index.ts).
// Ogni errore dice: file, campo, che cosa non va e come correggerlo.
import fs from 'node:fs';
import path from 'node:path';
import { controllaHtml } from './controlla-html.mjs';
import { leggiArticolo } from './leggi-articoli.mjs';
import { controllaConfiguratore, PREFISSO_FUNZIONE, PREFISSO_OLTRE } from './leggi-configuratore.mjs';

const SERVIZI_ESITI = ['confermato', 'documentato', 'dedotto', 'da-verificare'];
const COLORI = ['iot', 'conn', 'wireless', 'cyber', 'neutro'];
const NOMI_RISERVATI = ['pagina', 'ambito'];
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const ID_NEI_LINK = /^[A-Za-z0-9._-]+$/;

/** Cerca la posizione del primo errore di sintassi in un testo JSON. */
function posizioneErroreJson(testo) {
  let i = 0;
  const spazi = () => { while (/\s/.test(testo[i] ?? '')) i++; };
  const errore = (motivo) => { throw { posizione: i, motivo }; };
  const stringa = () => {
    if (testo[i] !== '"') errore('qui serve un testo tra virgolette dritte "');
    i++;
    while (i < testo.length && testo[i] !== '"') {
      if (testo[i] === '\n') errore('virgolette non chiuse (o a capo dentro un testo)');
      if (testo[i] === '\\') i++;
      i++;
    }
    if (testo[i] !== '"') errore('virgolette non chiuse');
    i++;
  };
  const valore = () => {
    spazi();
    const c = testo[i];
    if (c === '{' || c === '[') {
      const fine = c === '{' ? '}' : ']';
      i++; spazi();
      if (testo[i] === fine) { i++; return; }
      for (;;) {
        spazi();
        if (c === '{') {
          stringa(); spazi();
          if (testo[i] !== ':') errore('dopo il nome del campo servono i due punti :');
          i++;
        }
        valore(); spazi();
        if (testo[i] === ',') {
          i++; spazi();
          if (testo[i] === fine) errore(`c'è una virgola di troppo prima di ${fine}`);
          continue;
        }
        if (testo[i] === fine) { i++; return; }
        errore(`qui manca una virgola oppure la parentesi ${fine}`);
      }
    }
    if (c === '"') return stringa();
    const m = /^(true|false|null|-?\d+(\.\d+)?([eE][+-]?\d+)?)/.exec(testo.slice(i));
    if (!m) errore('valore non valido: i testi vanno tra virgolette dritte ", i numeri usano il punto (3.5)');
    i += m[0].length;
  };
  try {
    valore(); spazi();
    if (i < testo.length) errore('c\'è del testo dopo la fine del contenuto');
  } catch (e) {
    if (e.posizione === undefined) throw e;
    const prima = testo.slice(0, e.posizione).split('\n');
    return { riga: prima.length, colonna: prima.at(-1).length + 1, motivo: e.motivo };
  }
  return null;
}

function simile(a, elenco) {
  const dist = (x, y) => {
    const d = Array.from({ length: x.length + 1 }, (_, r) => [r, ...Array(y.length).fill(0)]);
    for (let c = 0; c <= y.length; c++) d[0][c] = c;
    for (let r = 1; r <= x.length; r++)
      for (let c = 1; c <= y.length; c++)
        d[r][c] = Math.min(d[r - 1][c] + 1, d[r][c - 1] + 1, d[r - 1][c - 1] + (x[r - 1] === y[c - 1] ? 0 : 1));
    return d[x.length][y.length];
  };
  return elenco.map((e) => [e, dist(a.toLowerCase(), e.toLowerCase())]).filter(([, n]) => n <= 3).sort((p, q) => p[1] - q[1])[0]?.[0];
}

/** Elenco dei file di una cartella con il nome esatto (maiuscole comprese). */
function elencoFile(cartella) {
  try {
    return fs.readdirSync(cartella, { withFileTypes: true }).filter((d) => d.isFile()).map((d) => d.name);
  } catch { return []; }
}

export function leggiContenuti(radice = process.cwd()) {
  const errori = [];
  const base = path.join(radice, 'content');
  const err = (file, campo, problema, rimedio) => errori.push({ file, campo, problema, rimedio });

  function leggiJson(relativo) {
    const file = `content/${relativo}`;
    let testo;
    try { testo = fs.readFileSync(path.join(base, relativo), 'utf8'); }
    catch { err(file, '—', 'il file non c\'è', 'rimettilo al suo posto (controlla anche maiuscole e minuscole nel nome)'); return undefined; }
    testo = testo.replace(/^﻿/, '');
    try { return JSON.parse(testo); }
    catch {
      const p = posizioneErroreJson(testo);
      err(file, p ? `riga ${p.riga}, colonna ${p.colonna}` : '—', 'il file non è scritto in modo valido (JSON)',
        p ? p.motivo : 'confrontalo con un file simile che funziona');
      return undefined;
    }
  }

  // Controlli di base riutilizzati ----------------------------------------
  const oggetto = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
  function campi(file, o, richiesti, facoltativi = [], dove = '') {
    if (!oggetto(o)) { err(file, dove || '—', 'qui serve un blocco tra parentesi graffe { }', 'copia il modello dalla guida'); return false; }
    const ammessi = [...richiesti, ...facoltativi];
    for (const k of Object.keys(o)) if (!ammessi.includes(k)) {
      const s = simile(k, ammessi);
      err(file, dove + k, 'campo sconosciuto', s ? `forse intendevi "${s}"` : `i campi ammessi sono: ${ammessi.join(', ')}`);
    }
    let ok = true;
    for (const k of richiesti) if (!(k in o)) { err(file, dove + k, 'campo mancante', `aggiungi il campo "${k}"`); ok = false; }
    return ok;
  }
  const testo = (file, o, k, dove = '') => {
    if (k in o && (typeof o[k] !== 'string' || !o[k].trim())) err(file, dove + k, 'deve essere un testo non vuoto', 'scrivi il testo tra virgolette');
  };
  const prezzo = (file, v, campo) => {
    if (v !== null && !(typeof v === 'number' && v > 0 && Number.isFinite(v)))
      err(file, campo, `prezzo non valido: ${JSON.stringify(v)}`, 'scrivi un numero senza virgolette e con il punto (179 oppure 3.5), oppure null per «Su richiesta»');
  };
  const lista = (file, v, campo) => {
    if (!Array.isArray(v)) { err(file, campo, 'deve essere un elenco tra parentesi quadre [ ]', 'se è vuoto scrivi []'); return []; }
    return v;
  };
  const tra = (file, v, ammessi, campo, cosa) => {
    if (!ammessi.includes(v)) {
      const s = typeof v === 'string' ? simile(v, ammessi) : undefined;
      err(file, campo, `${cosa} che non esiste: ${JSON.stringify(v)}`, s ? `forse intendevi "${s}"` : `valori ammessi: ${ammessi.join(', ')}`);
    }
  };

  // File di supporto -------------------------------------------------------
  const ambiti = leggiJson('ambiti.json') ?? [];
  const tipi = leggiJson('tipi.json') ?? [];
  const servizi = leggiJson('servizi.json') ?? [];
  const avvisi = leggiJson('avvisi.json') ?? {};
  const recapiti = leggiJson('recapiti.json') ?? {};
  const impostazioni = leggiJson('impostazioni.json') ?? {};

  const ambitiOk = lista('content/ambiti.json', ambiti, '—').filter((a, i) => {
    const ok = campi('content/ambiti.json', a, ['id', 'nome', 'colore', 'testoHome', 'testoVista', 'titoloPagina', 'descrizionePagina'], [], `[${i + 1}].`);
    if (ok) {
      testo('content/ambiti.json', a, 'nome', `[${i + 1}].`);
      for (const k of ['testoHome', 'testoVista', 'titoloPagina', 'descrizionePagina']) if (a[k] !== null) testo('content/ambiti.json', a, k, `[${i + 1}].`);
      tra('content/ambiti.json', a.colore, COLORI, `[${i + 1}].colore`, 'colore');
    }
    return ok;
  });
  const idAmbiti = ambitiOk.map((a) => a.id);
  const tipiOk = lista('content/tipi.json', tipi, '—');

  const serviziOk = lista('content/servizi.json', servizi, '—').filter((s, i) => {
    const f = 'content/servizi.json';
    const ok = campi(f, s, ['id', 'nome', 'ambito', 'descrizione', 'canoneMensile'], [], `[${i + 1}].`);
    if (ok) {
      testo(f, s, 'nome', `[${i + 1}].`); testo(f, s, 'descrizione', `[${i + 1}].`);
      if (typeof s.id !== 'string' || !SLUG.test(s.id)) err(f, `[${i + 1}].id`, 'id non valido', 'usa minuscole, numeri e trattini');
      tra(f, s.ambito, idAmbiti, `[${i + 1}].ambito`, 'ambito');
      prezzo(f, s.canoneMensile, `[${i + 1}].canoneMensile`);
    }
    return ok;
  });
  const idServizi = serviziOk.map((s) => s.id);
  for (const [i, id] of idServizi.entries()) if (idServizi.indexOf(id) !== i)
    err('content/servizi.json', `[${i + 1}].id`, `id ripetuto: "${id}"`, 'ogni servizio ha un id diverso');

  for (const [chiave, a] of Object.entries(avvisi)) {
    const f = 'content/avvisi.json';
    if (campi(f, a, ['testo', 'link'], ['riepilogo'], `${chiave}.`)) {
      testo(f, a, 'testo', `${chiave}.`);
      testo(f, a, 'riepilogo', `${chiave}.`);
      if (a.link !== null && campi(f, a.link, ['testo', 'indirizzo'], [], `${chiave}.link.`)) {
        testo(f, a.link, 'testo', `${chiave}.link.`); testo(f, a.link, 'indirizzo', `${chiave}.link.`);
      }
    }
  }

  const speciali = leggiJson('voci-speciali.json') ?? [];
  const specialiOk = lista('content/voci-speciali.json', speciali, '—').filter((v, i) => {
    const f = 'content/voci-speciali.json';
    const ok = campi(f, v, ['id', 'nome', 'nota', 'ambito'], ['suRichiesta'], `[${i + 1}].`);
    if (ok) {
      for (const k of ['nome', 'nota']) testo(f, v, k, `[${i + 1}].`);
      if ('suRichiesta' in v && typeof v.suRichiesta !== 'boolean') err(f, `[${i + 1}].suRichiesta`, 'deve essere true oppure false', 'scrivi true o false senza virgolette');
      if (typeof v.id === 'string' && v.id.startsWith(PREFISSO_OLTRE)) err(f, `[${i + 1}].id`, `gli id che iniziano con "${PREFISSO_OLTRE}" sono usati dal sito`, 'scegli un altro id');
      if (typeof v.id !== 'string' || !SLUG.test(v.id)) err(f, `[${i + 1}].id`, 'id non valido', 'usa minuscole, numeri e trattini');
      tra(f, v.ambito, idAmbiti, `[${i + 1}].ambito`, 'ambito');
    }
    return ok;
  });

  const campiRecapiti = ['ragioneSociale', 'via', 'citta', 'partitaIva', 'telefono', 'email', 'emailAssistenza', 'accediUrl'];
  if (campi('content/recapiti.json', recapiti, campiRecapiti)) {
    for (const k of campiRecapiti) testo('content/recapiti.json', recapiti, k);
    if (typeof recapiti.accediUrl === 'string' && !recapiti.accediUrl.startsWith('https://'))
      err('content/recapiti.json', 'accediUrl', 'l\'indirizzo deve iniziare con https://', 'scrivi l\'indirizzo completo');
  }
  if (campi('content/impostazioni.json', impostazioni, ['compatibilitaDedotteAttive'])
    && typeof impostazioni.compatibilitaDedotteAttive !== 'boolean')
    err('content/impostazioni.json', 'compatibilitaDedotteAttive', 'deve essere true oppure false', 'scrivi true o false senza virgolette');

  // Prodotti ---------------------------------------------------------------
  const prodotti = [];
  const idVisti = new Map();
  const marche = new Map();
  const nomiImmagini = elencoFile(path.join(radice, 'immagini', 'prodotti'));
  // Immagini con diritti non confermati: stanno in una cartella esclusa da git, si chiamano come il file
  // del prodotto e valgono solo se il prodotto non ne ha una sua. Se la cartella manca, resta il segnaposto.
  const provvisorie = new Map(elencoFile(path.join(radice, 'immagini', 'prodotti-provvisorie'))
    .filter((n) => /\.(jpe?g|png|webp)$/i.test(n)).sort()
    .map((n) => [n.replace(/\.[^.]+$/, ''), n]));
  const fileProdotti = elencoFile(path.join(base, 'prodotti')).filter((n) => !n.startsWith('.')).sort();

  for (const nomeFile of fileProdotti) {
    const f = `content/prodotti/${nomeFile}`;
    const slug = nomeFile.replace(/\.json$/, '');
    if (!nomeFile.endsWith('.json')) { err(f, '—', 'in questa cartella vanno solo file .json', 'sposta il file altrove o correggi l\'estensione'); continue; }
    if (!SLUG.test(slug)) err(f, 'nome del file', 'il nome del file diventa l\'indirizzo della pagina',
      'usa solo lettere minuscole senza accenti, numeri e trattini, per esempio unifi-g6-bullet.json');
    if (NOMI_RISERVATI.includes(slug)) err(f, 'nome del file', `"${slug}" è un nome usato dal sito`, 'scegli un altro nome per il file');
    const p = leggiJson(`prodotti/${nomeFile}`);
    if (p === undefined) continue;
    const richiesti = ['id', 'nome', 'marca', 'ambito', 'ambitiSecondari', 'descrizione', 'prezzo', 'varianti',
      'primaDellaConsegna', 'compatibilita', 'specifiche', 'immagine', 'tipo'];
    if (!campi(f, p, richiesti, ['testoAlternativo', 'ruolo'])) continue;
    testo(f, p, 'ruolo');
    const prima = errori.length;

    for (const k of ['id', 'nome', 'marca', 'descrizione']) testo(f, p, k);
    if (typeof p.id === 'string' && p.id.startsWith(PREFISSO_FUNZIONE))
      err(f, 'id', `gli id che iniziano con "${PREFISSO_FUNZIONE}" sono usati dal configuratore`, 'scegli un altro id');
    if (typeof p.id === 'string' && !ID_NEI_LINK.test(p.id))
      err(f, 'id', `id non valido: "${p.id}"`, 'usa solo lettere senza accenti, numeri, punti e trattini: l\'id finisce nel link che riapre la selezione');
    if (typeof p.id === 'string') {
      if (idVisti.has(p.id)) err(f, 'id', `id ripetuto: "${p.id}" è già usato in ${idVisti.get(p.id)}`, 'scegli un id che nessun altro prodotto usa');
      else idVisti.set(p.id, f);
    }
    if (typeof p.marca === 'string') {
      const chiave = p.marca.trim().toLowerCase();
      const gia = marche.get(chiave);
      if (gia && gia !== p.marca) err(f, 'marca', `"${p.marca}" è scritta in modo diverso da "${gia}"`, `scrivi "${gia}", altrimenti il filtro mostra due marche`);
      else marche.set(chiave, p.marca);
    }
    tra(f, p.ambito, idAmbiti, 'ambito', 'ambito');
    const secondari = lista(f, p.ambitiSecondari, 'ambitiSecondari');
    for (const a of secondari) tra(f, a, idAmbiti, 'ambitiSecondari', 'ambito');
    if (secondari.includes(p.ambito)) err(f, 'ambitiSecondari', 'ripete l\'ambito principale', `togli "${p.ambito}" da ambitiSecondari`);
    if (new Set(secondari).size !== secondari.length) err(f, 'ambitiSecondari', 'ambito ripetuto', 'lascia ogni ambito una volta sola');
    tra(f, p.tipo, tipiOk, 'tipo', 'tipo di prodotto (elenco in content/tipi.json)');
    prezzo(f, p.prezzo, 'prezzo');

    const varianti = lista(f, p.varianti, 'varianti');
    const idVar = new Set();
    varianti.forEach((v, i) => {
      const d = `varianti[${i + 1}].`;
      if (!campi(f, v, ['id', 'etichetta', 'prezzo'], [], d)) return;
      testo(f, v, 'id', d); testo(f, v, 'etichetta', d);
      if (typeof v.id === 'string' && !SLUG.test(v.id)) err(f, d + 'id', 'id non valido', 'usa minuscole, numeri e trattini, per esempio 2-m');
      if (idVar.has(v.id)) err(f, d + 'id', `variante ripetuta: "${v.id}"`, 'ogni variante ha un id diverso');
      idVar.add(v.id);
      if (!(typeof v.prezzo === 'number' && v.prezzo > 0)) err(f, d + 'prezzo', 'ogni variante ha bisogno di un prezzo', 'scrivi un numero con il punto, per esempio 6.5');
    });
    if (varianti.length) {
      const minimo = Math.min(...varianti.map((v) => v?.prezzo).filter((n) => typeof n === 'number'));
      if (Number.isFinite(minimo) && p.prezzo !== minimo)
        err(f, 'prezzo', 'con le varianti, "prezzo" è il più basso tra i loro prezzi', `scrivi "prezzo": ${minimo}`);
    }

    for (const a of lista(f, p.primaDellaConsegna, 'primaDellaConsegna'))
      tra(f, a, Object.keys(avvisi), 'primaDellaConsegna', 'avviso (elenco in content/avvisi.json)');

    const serviziVisti = new Set();
    lista(f, p.compatibilita, 'compatibilita').forEach((c, i) => {
      const d = `compatibilita[${i + 1}].`;
      if (!campi(f, c, ['servizio', 'esito'], ['motivo'], d)) return;
      tra(f, c.servizio, idServizi, d + 'servizio', 'servizio');
      tra(f, c.esito, SERVIZI_ESITI, d + 'esito', 'esito');
      if (serviziVisti.has(c.servizio)) err(f, d + 'servizio', `servizio ripetuto: "${c.servizio}"`, 'lascia una sola riga per servizio');
      serviziVisti.add(c.servizio);
    });

    lista(f, p.specifiche, 'specifiche').forEach((g, i) => {
      const d = `specifiche[${i + 1}].`;
      if (!campi(f, g, ['gruppo', 'righe'], [], d)) return;
      testo(f, g, 'gruppo', d);
      lista(f, g.righe, d + 'righe').forEach((r, j) => {
        const dr = `${d}righe[${j + 1}].`;
        if (!campi(f, r, ['voce', 'valore'], ['nascosta', 'motivoNascosta'], dr)) return;
        testo(f, r, 'voce', dr); testo(f, r, 'valore', dr);
        if ('nascosta' in r && typeof r.nascosta !== 'boolean') err(f, dr + 'nascosta', 'deve essere true oppure false', 'scrivi true o false senza virgolette');
      });
    });

    if (p.immagine !== null) {
      if (typeof p.immagine !== 'string' || !/\.(jpe?g|png|webp)$/i.test(p.immagine))
        err(f, 'immagine', 'immagine non valida', 'scrivi il nome del file (jpg, png o webp) oppure null');
      else if (!nomiImmagini.includes(p.immagine)) {
        const quasi = nomiImmagini.find((n) => n.toLowerCase() === p.immagine.toLowerCase());
        err(f, 'immagine', `immagine mancante: immagini/prodotti/${p.immagine}`,
          quasi ? `il file si chiama "${quasi}": maiuscole e minuscole devono essere identiche` : 'carica il file in immagini/prodotti/ oppure scrivi null');
      } else if (p.testoAlternativo === undefined && nomeGenerico(p.immagine))
        err(f, 'immagine', `il nome "${p.immagine}" non descrive l'immagine, e il sito lo usa come testo alternativo`,
          'rinomina il file in modo descrittivo (per esempio unifi-g6-bullet-vista-frontale.jpg)');
    }
    if ('testoAlternativo' in p && typeof p.testoAlternativo !== 'string')
      err(f, 'testoAlternativo', 'deve essere un testo', 'scrivi il testo, oppure "" se l\'immagine è solo decorativa');

    if (errori.length === prima) prodotti.push({ ...p, slug, immagineProvvisoria: p.immagine === null ? provvisorie.get(slug) ?? null : null });
  }

  // Configuratore ------------------------------------------------------------
  const configuratore = leggiJson('configuratore.json');
  let idCasi = null;
  if (configuratore !== undefined) {
    idCasi = controllaConfiguratore(configuratore, {
      err, campi, testo, lista, tra, SLUG, idAmbiti, idServizi, idSpeciali: specialiOk.map((v) => v.id),
      prodotti, tipi: tipiOk, fileProdotti,
    })?.idCasi ?? null;
  }

  // Esempi di soluzione ------------------------------------------------------
  const esempi = [];
  for (const nomeFile of elencoFile(path.join(base, 'esempi')).filter((n) => n.endsWith('.json')).sort()) {
    const f = `content/esempi/${nomeFile}`;
    const slug = nomeFile.replace(/\.json$/, '');
    if (!SLUG.test(slug)) err(f, 'nome del file', 'il nome del file diventa l\'indirizzo della pagina', 'usa minuscole, numeri e trattini');
    const e = leggiJson(`esempi/${nomeFile}`);
    if (e === undefined) continue;
    const testi = ['titoloScheda', 'testoScheda', 'testoElenco', 'introduzione', 'situazione', 'soluzione', 'titoloPagina', 'descrizionePagina'];
    if (!campi(f, e, ['ordine', 'inHome', 'stato', 'ambito', ...testi, 'prodottiUsati'], ['configuratore', 'configuratoreQuantita'])) continue;
    const prima = errori.length;
    // Senza «configuratore» la pagina dell'esempio non ha il pulsante «Configura una soluzione simile».
    if ('configuratore' in e && idCasi) tra(f, e.configuratore, idCasi, 'configuratore', 'caso del configuratore');
    if ('configuratoreQuantita' in e) {
      if (!Number.isInteger(e.configuratoreQuantita) || e.configuratoreQuantita < 1 || e.configuratoreQuantita > 50)
        err(f, 'configuratoreQuantita', 'deve essere un numero intero tra 1 e 50', 'scrivi il numero senza virgolette, oppure togli il campo');
      if (!('configuratore' in e)) err(f, 'configuratoreQuantita', 'serve anche il campo "configuratore"', 'aggiungi il caso, oppure togli la quantità');
    }
    if (typeof e.ordine !== 'number') err(f, 'ordine', 'deve essere un numero', 'scrivi per esempio 5, senza virgolette');
    if (typeof e.inHome !== 'boolean') err(f, 'inHome', 'deve essere true oppure false', 'scrivi true o false senza virgolette');
    tra(f, e.stato, ['Concluso', 'In corso'], 'stato', 'stato');
    tra(f, e.ambito, idAmbiti, 'ambito', 'ambito');
    for (const k of testi) testo(f, e, k);
    const righe = lista(f, e.prodottiUsati, 'prodottiUsati');
    if (Array.isArray(e.prodottiUsati) && !righe.length) err(f, 'prodottiUsati', 'l\'elenco è vuoto', 'aggiungi almeno una riga');
    righe.forEach((r, i) => {
      const d = `prodottiUsati[${i + 1}]`;
      const chiavi = oggetto(r) ? Object.keys(r) : [];
      if (chiavi.length !== 1 || !['nome', 'servizio', 'prodotto'].includes(chiavi[0]))
        return err(f, d, 'ogni riga ha un solo campo', 'scrivi {"nome": "…"} oppure {"servizio": "id del servizio"} oppure {"prodotto": "nome del file del prodotto"}');
      if (chiavi[0] === 'nome') testo(f, r, 'nome', d + '.');
      if (chiavi[0] === 'servizio') tra(f, r.servizio, idServizi, d + '.servizio', 'servizio');
      if (chiavi[0] === 'prodotto' && !fileProdotti.includes(`${r.prodotto}.json`))
        err(f, d + '.prodotto', `prodotto che non esiste: ${JSON.stringify(r.prodotto)}`, 'scrivi il nome del file in content/prodotti/ senza .json');
    });
    if (errori.length === prima) esempi.push({ ...e, slug });
  }
  esempi.sort((a, b) => a.ordine - b.ordine);
  if (esempi.filter((e) => e.inHome).length > 3)
    err('content/esempi/', 'inHome', 'in Home ci stanno al massimo 3 esempi', 'metti "inHome": false in uno degli esempi');

  // Articoli e guide ---------------------------------------------------------
  const articoli = [];
  const immaginiArticoli = elencoFile(path.join(radice, 'immagini', 'articoli'));
  for (const nomeFile of elencoFile(path.join(base, 'articoli')).filter((n) => !n.startsWith('.')).sort()) {
    const f = `content/articoli/${nomeFile}`;
    const slug = nomeFile.replace(/\.md$/, '');
    if (!nomeFile.endsWith('.md')) { err(f, '—', 'in questa cartella vanno solo file .md', 'sposta il file altrove o correggi l\'estensione'); continue; }
    if (!SLUG.test(slug)) err(f, 'nome del file', 'il nome del file diventa l\'indirizzo della pagina',
      'usa solo lettere minuscole senza accenti, numeri e trattini, per esempio come-scegliere-un-router.md');
    const articolo = leggiArticolo(fs.readFileSync(path.join(base, 'articoli', nomeFile), 'utf8'), {
      segnala: (campo, problema, rimedio) => err(f, campo, problema, rimedio),
      idAmbiti, idServizi, idCasi, fileProdotti, immagini: immaginiArticoli, nomeGenerico,
    });
    if (articolo) articoli.push({ ...articolo, slug });
  }
  // Prima i più recenti; quelli senza data vanno in coda, in ordine di titolo.
  articoli.sort((a, b) => (b.dataIso ?? '').localeCompare(a.dataIso ?? '') || a.titolo.localeCompare(b.titolo, 'it'));

  // Documenti e condizioni ---------------------------------------------------
  const documenti = leggiJson('documenti.json') ?? [];
  const pdf = elencoFile(path.join(radice, 'public', 'documenti', 'file'));
  const idDocumenti = new Set();
  const documentiOk = lista('content/documenti.json', documenti, '—').filter((d, i) => {
    const f = 'content/documenti.json';
    const dove = `[${i + 1}].`;
    if (!campi(f, d, ['id', 'voceIndice', 'titolo', 'riassunto', 'testoCompleto'], [], dove)) return false;
    const prima = errori.length;
    for (const k of ['voceIndice', 'titolo', 'riassunto']) testo(f, d, k, dove);
    if (typeof d.id !== 'string' || !SLUG.test(d.id) || d.id === 'file') err(f, dove + 'id', 'id non valido', 'usa minuscole, numeri e trattini ("file" è riservato)');
    if (idDocumenti.has(d.id)) err(f, dove + 'id', `id ripetuto: "${d.id}"`, 'ogni documento ha un id diverso');
    idDocumenti.add(d.id);
    const t = d.testoCompleto;
    const pagina = t?.tipo === 'pagina';
    if (!campi(f, t, pagina ? ['tipo', 'file', 'titolo'] : ['tipo', 'file'], [], dove + 'testoCompleto.')) return false;
    tra(f, t.tipo, ['pagina', 'pdf'], dove + 'testoCompleto.tipo', 'tipo');
    if (pagina) {
      testo(f, t, 'titolo', dove + 'testoCompleto.');
      const cartella = path.join(base, 'testi-legali');
      if (!elencoFile(cartella).includes(t.file)) {
        err(f, dove + 'testoCompleto.file', `il testo non c'è: content/testi-legali/${t.file}`, 'controlla il nome del file, maiuscole e minuscole comprese');
      } else {
        const corpo = fs.readFileSync(path.join(cartella, t.file), 'utf8');
        for (const [campo, problema, rimedio] of controllaHtml(corpo, { pdf })) err(`content/testi-legali/${t.file}`, campo, problema, rimedio);
        if (errori.length === prima) t.html = corpo;
      }
    } else if (t.tipo === 'pdf' && !pdf.includes(t.file)) {
      err(f, dove + 'testoCompleto.file', `il PDF non c'è: public/documenti/file/${t.file}`, 'carica il PDF in public/documenti/file/, maiuscole e minuscole identiche');
    }
    return errori.length === prima;
  });
  // Il consenso del modulo e la pagina Servizi puntano a questi due indirizzi.
  for (const id of ['privacy', 'condizioni-connettivita']) if (Array.isArray(documenti) && !documenti.some((d) => d?.id === id))
    err('content/documenti.json', 'id', `manca il documento con id "${id}"`, 'altre pagine del sito collegano questo documento: non cambiare il suo id');

  return {
    errori,
    dati: { prodotti, ambiti: ambitiOk, tipi: tipiOk, servizi: serviziOk, avvisi, recapiti, impostazioni, esempi, vociSpeciali: specialiOk, documenti: documentiOk, articoli, configuratore },
  };
}

/** Nomi come IMG_1234, DSC0001, "Schermata 2026-11-26 alle 18.00.00" o solo numeri. */
export function nomeGenerico(nomeFile) {
  const resto = nomeFile.replace(/\.[^.]+$/, '').toLowerCase()
    .replace(/whatsapp|screenshot|screen shot|schermata|immagine|image|untitled|senza titolo|download|foto|photo|img|dsc[nf]?|dcim|pxl|alle|copia|copy|\bat\b|\b[ap]m\b/g, '')
    .replace(/[^a-zà-ù]/g, '');
  return resto.length < 3;
}

export function testoAlternativoDaNome(nomeFile) {
  return nomeFile.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();
}

export function descriviErrori(errori) {
  const n = errori.length;
  return [
    `Contenuti non validi: ${n} ${n === 1 ? 'errore' : 'errori'}. Il sito non viene compilato finché non sono corretti.`,
    '',
    ...errori.map((e, i) => `${i + 1}. File: ${e.file}\n   Campo: ${e.campo}\n   Problema: ${e.problema}\n   Come correggere: ${e.rimedio}\n`),
  ].join('\n');
}
