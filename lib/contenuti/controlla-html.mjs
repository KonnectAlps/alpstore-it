// I testi legali sono pezzi di HTML semplice. Qui si controlla che contengano solo i tag ammessi,
// che i tag siano chiusi nell'ordine giusto e che i link portino a qualcosa che esiste.
const AMMESSI = {
  p: [], h2: ['id'], ul: [], ol: [], li: ['value'], strong: [], a: ['href'], code: [],
  table: [], thead: [], tbody: [], tr: [], th: [], td: [], section: ['id'], nav: ['aria-label'],
};

export function controllaHtml(testo, { pdf = [] } = {}) {
  const problemi = [];
  const riga = (i) => `riga ${testo.slice(0, i).split('\n').length}`;
  const aperti = [];
  const ids = new Set();
  const ancore = [];
  const re = /<[^<>]*>|<|>/g;
  let m;
  while ((m = re.exec(testo))) {
    const t = /^<(\/?)([a-z0-9]+)((?:\s+[a-z-]+="[^"<>]*")*)\s*>$/.exec(m[0]);
    if (!t) {
      problemi.push([riga(m.index), `qui c'è qualcosa che non si può usare: ${m[0].slice(0, 40)}`,
        'usa solo i tag semplici della guida; i simboli < e > nel testo si scrivono &lt; e &gt;']);
      continue;
    }
    const [, chiusura, nome, attributi] = t;
    if (!(nome in AMMESSI)) {
      problemi.push([riga(m.index), `il tag <${nome}> non è ammesso`, `i tag ammessi sono: ${Object.keys(AMMESSI).join(', ')}`]);
      continue;
    }
    if (chiusura) {
      const ultimo = aperti.pop();
      if (ultimo?.nome !== nome) {
        problemi.push([riga(m.index), `</${nome}> chiude un tag diverso da quello aperto${ultimo ? ` (<${ultimo.nome}> alla ${ultimo.riga})` : ''}`,
          'chiudi i tag nell\'ordine inverso a quello in cui li hai aperti']);
        break;
      }
      continue;
    }
    aperti.push({ nome, riga: riga(m.index) });
    for (const [, k, v] of attributi.matchAll(/([a-z-]+)="([^"]*)"/g)) {
      if (!AMMESSI[nome].includes(k)) {
        problemi.push([riga(m.index), `"${k}" non è ammesso nel tag <${nome}>`, 'togli questa parte']);
      } else if (k === 'id') {
        if (ids.has(v)) problemi.push([riga(m.index), `l'id "${v}" è ripetuto`, 'ogni id si usa una volta sola']);
        ids.add(v);
      } else if (k === 'href') {
        if (v.startsWith('#')) ancore.push([riga(m.index), v.slice(1)]);
        else if (v.startsWith('/documenti/file/')) {
          const f = v.slice('/documenti/file/'.length);
          if (!pdf.includes(f)) problemi.push([riga(m.index), `il file collegato non c'è: public/documenti/file/${f}`,
            'carica il PDF in public/documenti/file/ (maiuscole e minuscole identiche) oppure correggi il link']);
        } else if (!/^(\/(?!\/)|https:\/\/|mailto:)/.test(v)) {
          problemi.push([riga(m.index), `link non valido: "${v}"`, 'un link inizia con /, https://, mailto: oppure #']);
        }
      }
    }
  }
  if (!problemi.length && aperti.length) {
    const u = aperti.at(-1);
    problemi.push([u.riga, `il tag <${u.nome}> non è chiuso`, `aggiungi </${u.nome}>`]);
  }
  for (const [dove, a] of ancore) if (!ids.has(a)) problemi.push([dove, `il link #${a} non porta a nessun id del testo`, 'correggi il link o l\'id']);
  return problemi;
}
