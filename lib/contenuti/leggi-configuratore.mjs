// Controllo di content/configuratore.json: casi, famiglie, funzioni e calcolatore.
// Gli strumenti di controllo (err, campi, testo …) arrivano da leggi.mjs.

/** Le funzioni sono righe senza un modello preciso. Il prefisso le distingue dai prodotti nella Selezione. */
export const PREFISSO_FUNZIONE = 'f-';
/** Voci «da valutare» create dal sito quando le quantità superano il limite. */
export const PREFISSO_OLTRE = 'oltre-50-';

const FILE = 'content/configuratore.json';

export function controllaConfiguratore(dati, { err, campi, testo, lista, tra, SLUG, idAmbiti, idServizi, idSpeciali, prodotti, tipi, fileProdotti }) {
  if (!campi(FILE, dati, ['casi', 'casoDiverso', 'funzioni', 'famiglie', 'calcolatore', 'testiServizi'])) return null;
  const slugEsistenti = new Set(fileProdotti.map((n) => n.replace(/\.json$/, '')));

  const unico = (visti, id, campo) => {
    if (typeof id !== 'string' || !SLUG.test(id)) return err(FILE, campo, `id non valido: ${JSON.stringify(id)}`, 'usa minuscole, numeri e trattini');
    if (visti.has(id)) err(FILE, campo, `id ripetuto: "${id}"`, 'ogni voce ha un id diverso');
    visti.add(id);
  };
  const prodottoEsiste = (slug, campo) => {
    if (!slugEsistenti.has(slug))
      err(FILE, campo, `prodotto che non esiste: ${JSON.stringify(slug)}`, 'scrivi il nome del file in content/prodotti/ senza .json, oppure togli la riga');
  };
  /** Una riga di soluzione non può chiedere la lunghezza: i prodotti con varianti non ci stanno. */
  const rigaProdotto = (slug, campo) => {
    prodottoEsiste(slug, campo);
    if (prodotti.find((p) => p.slug === slug)?.varianti.length)
      err(FILE, campo, `"${slug}" ha delle varianti: il configuratore non sa quale scegliere`, 'togli la riga oppure usa un prodotto senza varianti');
  };
  const siNo = (v, campo) => { if (typeof v !== 'boolean') err(FILE, campo, 'deve essere true oppure false', 'scrivi true o false senza virgolette'); };

  // Funzioni ---------------------------------------------------------------
  const idFunzioni = new Set();
  lista(FILE, dati.funzioni, 'funzioni').forEach((f, i) => {
    const d = `funzioni[${i + 1}].`;
    if (!campi(FILE, f, ['id', 'nome', 'ambito', 'candidati'], ['nomeBreve', 'requisiti'], d)) return;
    for (const k of ['nome', 'nomeBreve', 'requisiti']) testo(FILE, f, k, d);
    unico(idFunzioni, f.id, d + 'id');
    if (typeof f.id === 'string' && !f.id.startsWith(PREFISSO_FUNZIONE)) err(FILE, d + 'id', `l'id di una funzione inizia con "${PREFISSO_FUNZIONE}"`, `scrivi per esempio ${PREFISSO_FUNZIONE}switch`);
    tra(FILE, f.ambito, idAmbiti, d + 'ambito', 'ambito');
    const c = f.candidati;
    if (!campi(FILE, c, [], ['prodotti', 'tipi', 'esclusi'], d + 'candidati.')) return;
    const nominati = lista(FILE, c.prodotti ?? [], d + 'candidati.prodotti');
    const perTipo = lista(FILE, c.tipi ?? [], d + 'candidati.tipi');
    const esclusi = lista(FILE, c.esclusi ?? [], d + 'candidati.esclusi');
    for (const s of nominati) prodottoEsiste(s, d + 'candidati.prodotti');
    for (const s of esclusi) prodottoEsiste(s, d + 'candidati.esclusi');
    for (const t of perTipo) tra(FILE, t, tipi, d + 'candidati.tipi', 'tipo di prodotto (elenco in content/tipi.json)');
    const trovati = prodotti.filter((p) => (nominati.includes(p.slug) || perTipo.includes(p.tipo)) && !esclusi.includes(p.slug));
    // Se un file di prodotto è rovinato l'errore è già segnalato: qui non si ripete.
    if (!trovati.length && prodotti.length === slugEsistenti.size)
      err(FILE, d + 'candidati', 'nessun prodotto corrisponde: la riga non avrebbe modelli tra cui scegliere', 'indica almeno un prodotto o un tipo che ha prodotti, oppure togli la funzione');
  });

  // Calcolatore --------------------------------------------------------------
  const idRighe = new Set();
  lista(FILE, dati.calcolatore, 'calcolatore').forEach((r, i) => {
    const d = `calcolatore[${i + 1}].`;
    if (!campi(FILE, r, ['id', 'etichetta', 'gbAlMese', 'genere'], [], d)) return;
    testo(FILE, r, 'etichetta', d); unico(idRighe, r.id, d + 'id');
    if (!(typeof r.gbAlMese === 'number' && r.gbAlMese > 0)) err(FILE, d + 'gbAlMese', 'deve essere un numero maggiore di zero', 'scrivi i GB al mese con il punto, per esempio 0.5');
    tra(FILE, r.genere, ['ciascuno', 'ciascuna'], d + 'genere', 'genere');
  });

  // Testi brevi dei servizi: chi non ce l'ha usa la descrizione di content/servizi.json.
  if (campi(FILE, dati.testiServizi, [], idServizi, 'testiServizi.')) {
    for (const [id, t] of Object.entries(dati.testiServizi)) {
      if (campi(FILE, t, ['testo', 'linea'], [], `testiServizi.${id}.`)) { testo(FILE, t, 'testo', `testiServizi.${id}.`); siNo(t.linea, `testiServizi.${id}.linea`); }
    }
  }

  // Casi ----------------------------------------------------------------------
  const idCasi = new Set();
  const casi = lista(FILE, dati.casi, 'casi');
  casi.forEach((c, i) => {
    const d = `casi[${i + 1}].`;
    const richiesti = ['id', 'chip', 'ambito', 'titolo', 'nome', 'testo', 'domanda', 'unita', 'righe', 'servizi', 'daValutare', 'calcolatore', 'zone'];
    if (!campi(FILE, c, richiesti, [], d)) return;
    unico(idCasi, c.id, d + 'id');
    for (const k of ['chip', 'titolo', 'nome', 'testo', 'domanda']) testo(FILE, c, k, d);
    tra(FILE, c.ambito, idAmbiti, d + 'ambito', 'ambito');
    if (!Array.isArray(c.unita) || c.unita.length !== 2 || c.unita.some((u) => typeof u !== 'string' || !u.trim()))
      err(FILE, d + 'unita', 'servono singolare e plurale', 'scrivi per esempio ["cella", "celle"]');
    lista(FILE, c.righe, d + 'righe').forEach((r, j) => {
      const dr = `${d}righe[${j + 1}].`;
      const funzione = r && typeof r === 'object' && 'funzione' in r;
      if (!campi(FILE, r, funzione ? ['funzione', 'perUnita'] : ['prodotto', 'tipo', 'perUnita'], [], dr)) return;
      if (funzione) tra(FILE, r.funzione, [...idFunzioni], dr + 'funzione', 'funzione');
      else { rigaProdotto(r.prodotto, dr + 'prodotto'); testo(FILE, r, 'tipo', dr); }
      siNo(r.perUnita, dr + 'perUnita');
    });
    if (campi(FILE, c.servizi, ['preselezionati', 'facoltativi'], ['alternativi'], d + 'servizi.')) {
      const pre = lista(FILE, c.servizi.preselezionati, d + 'servizi.preselezionati');
      const fac = lista(FILE, c.servizi.facoltativi, d + 'servizi.facoltativi');
      for (const s of [...pre, ...fac]) tra(FILE, s, idServizi, d + 'servizi', 'servizio');
      if (new Set([...pre, ...fac]).size !== pre.length + fac.length) err(FILE, d + 'servizi', 'servizio ripetuto', 'ogni servizio sta in un solo elenco, una volta sola');
      lista(FILE, c.servizi.alternativi ?? [], d + 'servizi.alternativi').forEach((gruppo) => {
        for (const s of lista(FILE, gruppo, d + 'servizi.alternativi')) tra(FILE, s, [...pre, ...fac], d + 'servizi.alternativi', 'servizio del caso');
        if (Array.isArray(gruppo) && gruppo.filter((s) => pre.includes(s)).length > 1)
          err(FILE, d + 'servizi.alternativi', 'due servizi alternativi sono entrambi preselezionati', 'lasciane uno solo in "preselezionati"');
      });
    }
    for (const v of lista(FILE, c.daValutare, d + 'daValutare')) tra(FILE, v, idSpeciali, d + 'daValutare', 'voce da valutare (elenco in content/voci-speciali.json)');
    if (c.calcolatore !== null && campi(FILE, c.calcolatore, ['precompila'], [], d + 'calcolatore.') && c.calcolatore.precompila !== null)
      tra(FILE, c.calcolatore.precompila, [...idRighe], d + 'calcolatore.precompila', 'riga del calcolatore');
    const idZone = new Set();
    lista(FILE, c.zone, d + 'zone').forEach((z, j) => {
      const dz = `${d}zone[${j + 1}].`;
      if (campi(FILE, z, ['id', 'nome'], [], dz)) { testo(FILE, z, 'nome', dz); unico(idZone, z.id, dz + 'id'); }
    });
  });
  if (Array.isArray(dati.casi) && !casi.length) err(FILE, 'casi', 'l\'elenco è vuoto', 'lascia almeno un caso');
  if (campi(FILE, dati.casoDiverso, ['chip', 'titolo', 'testo'], [], 'casoDiverso.'))
    for (const k of ['chip', 'titolo', 'testo']) testo(FILE, dati.casoDiverso, k, 'casoDiverso.');

  // Famiglie del percorso «da zero» ----------------------------------------
  const idFamiglie = new Set();
  lista(FILE, dati.famiglie, 'famiglie').forEach((g, i) => {
    const d = `famiglie[${i + 1}].`;
    const funzione = g && typeof g === 'object' && 'funzione' in g;
    if (!campi(FILE, g, funzione ? ['id', 'nome', 'testo', 'funzione'] : ['id', 'nome', 'testo', 'prodotto', 'tipo'], [], d)) return;
    unico(idFamiglie, g.id, d + 'id');
    if (idCasi.has(g.id)) err(FILE, d + 'id', `"${g.id}" è già l'id di un caso`, 'scegli un id diverso per la famiglia');
    for (const k of ['nome', 'testo']) testo(FILE, g, k, d);
    if (funzione) tra(FILE, g.funzione, [...idFunzioni], d + 'funzione', 'funzione');
    else { rigaProdotto(g.prodotto, d + 'prodotto'); testo(FILE, g, 'tipo', d); }
  });

  return { idCasi: [...idCasi] };
}
