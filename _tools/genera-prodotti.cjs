// Pagine dei singoli prodotti (/prodotti/<marca>-<modello>/) generate dall'elenco P di /prodotti/index.html.
// La pagina /prodotti/ resta identica: il nome nella scheda diventa solo un link alla pagina del prodotto.
// Prezzi IVA esclusa, senza mai nominare l'IVA (decisione di Ezio, 16/11/2026). Rilanciare dopo ogni modifica dei prodotti:
//   node _tools/genera-prodotti.cjs
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const src = fs.readFileSync(path.join(ROOT, 'prodotti/index.html'), 'utf8');
const pick = (name) => {
  const i = src.indexOf(`const ${name} = [`);
  const j = src.indexOf('];', i);
  return Function(`return ${src.slice(i + `const ${name} = `.length, j + 1)}`)();
};
const P = pick('P');
const CATS = Object.fromEntries(pick('CATS'));
const DOCS = (() => { const i = src.indexOf('const DOCS = {'); const j = src.indexOf('};', i); return Function(`return ${src.slice(i + 'const DOCS = '.length, j + 1)}`)(); })();
const ACC = { cam: '#ff9799', sens: '#faffa1', acc: '#c9d7ff', rete: '#a1fffc', router: '#ffcdaf', iot: '#90fd94', out: '#fcafff', pers: '#c9d7ff' };
// Vendita solo ad aziende e PA: nessun reso (Ezio, 16/11/2026). Le spese di spedizione dipendono dall'ordine: niente tariffa fissa nei dati.
const RETURNS = { '@type': 'MerchantReturnPolicy', applicableCountry: 'IT', returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted' };
const BRAND = { UNIFI: 'UniFi', TELTONIKA: 'Teltonika', MIKROTIK: 'MikroTik', ZTE: 'ZTE', 'GL.INET': 'GL.iNet', DIGITUS: 'Digitus' };
const fitDesc = (s, suffix, max = 155) => {
  if ((s + suffix).length <= max) return s + suffix;
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  const end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('; '));
  if (end > max * 0.6) return cut.slice(0, end + 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:]$/, '') + '…';
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slug = (p) => `${BRAND[p.brand] || p.brand} ${p.n}`.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const LOCALI = (() => { try { return JSON.parse(require("fs").readFileSync(require("path").join(__dirname, "immagini-locali.json"), "utf8")); } catch { return {}; } })();
const img = (u, w) => (LOCALI[u] ? "https://alpstore.it" + LOCALI[u] : LOCALI[u && /cdn\.ecomm\.ui\.com/.test(u) ? `https://images.svc.ui.com/?u=${encodeURIComponent(u)}&w=${w}&q=75` : u] ? "https://alpstore.it" + LOCALI[`https://images.svc.ui.com/?u=${encodeURIComponent(u)}&w=${w}&q=75`] : u && /cdn\.ecomm\.ui\.com/.test(u) ? `https://images.svc.ui.com/?u=${encodeURIComponent(u)}&w=${w}&q=75` : (u && u.startsWith("/") ? "https://alpstore.it" + u : u));
const price = (p) => (p.price ? (p.id === 'sens3' || p.from ? 'da ' : '') + p.price.toLocaleString('it-IT', { minimumFractionDigits: p.price % 1 ? 2 : 0 }) + ' €' : 'Su richiesta');

// Testa e coda del sito prese da una pagina esistente (stesso menu, piè di pagina, tema e statistiche).
const base = fs.readFileSync(path.join(ROOT, 'ip-statico/index.html'), 'utf8');
const headEnd = base.indexOf('</head>');
// Il modello (ip-statico) ha già i fogli di stile e lo script delle pagine nuove attorno a <main>:
// si tagliano via insieme a <main>, così la scheda prodotto non li ripete due volte.
let mainStart = base.indexOf('<main');
for (let m; (m = base.slice(0, mainStart).match(/<link rel="stylesheet" href="\/assets\/ka-[a-z-]+\.css">$/)); ) mainStart -= m[0].length;
let mainEnd = base.indexOf('</main>') + '</main>'.length;
for (const t = '<script src="/assets/ka-moto.js" defer></script>'; base.startsWith(t, mainEnd); ) mainEnd += t.length;

// Riquadro che collega la scheda ai servizi gestiti (piano del 25/12/2026).
const PONTE = JSON.parse(fs.readFileSync(path.join(__dirname, 'ponte-servizi.json'), 'utf8'));

function page(p) {
  const brand = BRAND[p.brand] || p.brand;
  const name = `${brand} ${p.n}`;
  const url = `https://alpstore.it/prodotti/${slug(p)}/`;
  const title = `${name}${p.price ? ' · prezzo' : ''} · AlpStore`;
  // Google taglia le descrizioni oltre ~155 caratteri (04/12/2026): si accorcia a fine frase o a parola intera.
  const passivo = p.c === 'acc' && !/switch/i.test(p.n); // cavi, staffe, alimentatori: niente configurazione
  const desc = fitDesc(`${name}: ${p.d}`, passivo ? '' : ' Arriva configurato e monitorato da KonnectAlps.');
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description: p.d,
    brand: { '@type': 'Brand', name: brand },
    category: CATS[p.c] || undefined,
    image: img(p.img, 1200) || 'https://alpstore.it/og.png',
    url,
    ...(p.price
      ? { offers: { '@type': 'Offer', price: String(p.price), priceCurrency: 'EUR', url, availability: 'https://schema.org/InStock', priceSpecification: { '@type': 'PriceSpecification', price: String(p.price), priceCurrency: 'EUR', valueAddedTaxIncluded: false }, seller: { '@type': 'Organization', name: 'KonnectAlps S.r.l.' }, hasMerchantReturnPolicy: RETURNS } }
      : {}),
  };
  const crumbs = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Prodotti', item: 'https://alpstore.it/prodotti/' },
    { '@type': 'ListItem', position: 2, name, item: url },
  ] };
  let head = base.slice(0, headEnd)
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(desc)}">`)
    .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(title)}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(desc)}">`)
    .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`)
    .replace(/<meta property="og:type" content="[^"]*">/, '<meta property="og:type" content="product">')
    // Immagine del prodotto per anteprime social e Google Immagini (16/11/2026); senza foto resta quella del sito.
    .replace(/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${esc(p.img ? img(p.img, 1200) : 'https://alpstore.it/og.png?v=3')}">`)
    .replace(/<meta property="og:image:alt" content="[^"]*">/, `<meta property="og:image:alt" content="${esc(name)}">`)
    .replace(/<meta name="twitter:image:alt" content="[^"]*">/, `<meta name="twitter:image:alt" content="${esc(name)}">`)
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/g, '');
  head += `<script type="application/ld+json">${JSON.stringify(ld)}</script>\n<script type="application/ld+json">${JSON.stringify(crumbs)}</script>\n`;
  // Pagina nello stile nuovo (modello delle pagine servizio, 06/12/2026): foto grande, prezzo, cosa include, stessa famiglia.
  const acc = ACC[p.c] || '#c4dfd8';
  const foto = p.img ? `<img src="${esc(img(p.img, 900))}" alt="${esc(name)}" onerror="this.style.display='none'">` : `<span class="ov">${esc(CATS[p.c] || '')}</span>`;
  const fam = P.filter((x) => x.c === p.c && x.id !== p.id).slice(0, 4).map((x) => `<a class="t pf" href="/prodotti/${slug(x)}/" data-su><span class="pi">${x.img ? `<img src="${esc(img(x.img, 360))}" alt="${esc((BRAND[x.brand] || x.brand) + ' ' + x.n)}" loading="lazy">` : ''}</span><span class="pd"><b>${esc((BRAND[x.brand] || x.brand) + ' ' + x.n)}</b><span>${esc(price(x))}</span></span></a>`).join('');
  const doc = DOCS[p.c] ? `<div class="r" data-su><h3>Documenti</h3><p>${esc(DOCS[p.c])}</p></div>` : '';
  const main = `<link rel="stylesheet" href="/assets/ka-stile.css"><main id="app" class="ks" style="--acc:${acc}">
<section><div class="w" style="padding-top:clamp(2rem,1.5rem + 2vw,3.5rem);padding-bottom:clamp(2.5rem,2rem + 3vw,5rem)">
<p><a class="indietro" href="/prodotti/">← Tutti i prodotti</a></p>
<div class="schp">
<div class="sfoto" data-su>${foto}</div>
<div data-su="2"><p style="display:flex;gap:8px;flex-wrap:wrap"><span class="chipa">${esc(CATS[p.c] || '')}</span><span class="chipa sc" style="background:#1d211f">${esc(brand)}</span></p>
<h1 style="margin-top:16px;font-size:clamp(2.6rem,2rem + 2.6vw,4.6rem)">${esc(name)}</h1>
<p class="lead" style="margin-top:16px;color:#d7dcd9">${esc(p.d)}${p.c === 'acc' && !/switch/i.test(p.n) ? '' : ' Arriva configurato, con password e aggiornamenti gestiti da noi, e nel monitoraggio.'}</p>
<div class="pzz"><div class="ov" style="color:var(--menta)">Acquisto</div>
<div class="rg"><span>Apparato</span><b class="prezzo" style="font-size:2.4rem">${esc(price(p))}</b></div>
${p.price ? '<p class="nt">Prezzo finale, nessun sovrapprezzo in fase d’ordine. Può variare con i listini dei produttori. <a href="/condizioni-generali/#in-breve">Condizioni</a></p>' : ''}
<div class="rg"><span>Configurazione</span><span class="mu">preventivo a parte</span></div>
<div class="rg"><span>Monitoraggio e assistenza</span><span class="mu">canone su richiesta</span></div></div>
<div class="pzz"><div class="ov" style="color:var(--menta)">Noleggio</div><p class="mu" style="margin-top:6px">Apparato, configurazione e monitoraggio in un unico canone mensile: su richiesta.</p></div>
<p style="display:flex;flex-wrap:wrap;gap:12px;margin-top:24px"><a class="btn btn-m" href="/prodotti/">Richiedilo dalla pagina prodotti<i aria-hidden="true">↗</i></a><a class="btn btn-b" href="/configuratore/">Progetta la tua soluzione<i aria-hidden="true">↗</i></a></p>
${p.url ? `<p style="margin-top:16px;font-size:14px"><a href="${esc(p.url)}" target="_blank" rel="noopener" class="mu">Scheda ufficiale del produttore ↗</a></p>` : ''}
</div></div></div></section>
<div class="chiaro">${PONTE[slug(p)] || ''}<section class="sez"><div class="w"><span class="chipa" data-su>Cosa include</span><h2 style="margin-top:16px;max-width:20ch" data-su>Non solo l’apparato.</h2>
<div class="righe-c" style="margin-top:clamp(2rem,1.5rem + 2vw,3.5rem)"><div class="r" data-su><h3>Configurato da noi</h3><p>Arriva pronto da accendere, oppure veniamo noi a installarlo.</p></div><div class="r" data-su><h3>Password e aggiornamenti</h3><p>Li gestiamo noi: niente lasciato con le impostazioni di fabbrica.</p></div><div class="r" data-su><h3>Nel monitoraggio</h3><p>Lo vedi nel portale insieme agli altri apparati; se va offline lo vediamo noi.</p></div>${doc}<div class="fin"><h3 style="font-size:1.9rem">Ti serve per un progetto?</h3><a class="btn btn-m" href="/configuratore/">Progetta la tua soluzione<i aria-hidden="true">↗</i></a></div></div></div></section>
${fam ? `<section class="sez" style="padding-bottom:var(--sez)"><div class="w"><span class="chipa" data-su>Stessa famiglia</span><h2 style="margin-top:16px" data-su>${esc(CATS[p.c] || 'Altri prodotti')}</h2><div class="gr pfam" style="margin-top:28px">${fam}</div><p style="margin-top:24px"><a class="btn btn-b" href="/prodotti/" style="border-color:currentColor;color:inherit">Tutti i prodotti<i aria-hidden="true">↗</i></a></p></div></section>` : ''}
</div></main><script src="/assets/ka-moto.js" defer></script>`;
  return head + base.slice(headEnd, mainStart) + main + base.slice(mainEnd);
}

const today = new Date().toISOString().slice(0, 10);
const urls = [];
for (const p of P) {
  const dir = path.join(ROOT, 'prodotti', slug(p));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), page(p));
  urls.push({ loc: `https://alpstore.it/prodotti/${slug(p)}/`, img: p.img ? img(p.img, 1200) : null, title: `${BRAND[p.brand] || p.brand} ${p.n}` });
}
// Sitemap: righe dei prodotti rigenerate da zero, il resto resta com'è.
const smPath = path.join(ROOT, 'sitemap.xml');
let sm = fs.readFileSync(smPath, 'utf8').replace(/\s*<url><loc>https:\/\/alpstore\.it\/prodotti\/[^<]+\/<\/loc>[^\n]*<\/url>/g, (m) => (/\/prodotti\/<\/loc>/.test(m) ? m : ''));
// Ogni pagina prodotto porta la sua foto nella sitemap immagini (Google Immagini).
const xml = (s) => esc(s).replace(/'/g, '&apos;');
sm = sm.replace('</urlset>', urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${today}</lastmod>${u.img ? `<image:image><image:loc>${xml(u.img.startsWith("/") ? "https://alpstore.it" + u.img : u.img)}</image:loc></image:image>` : ''}</url>`).join('\n') + '\n</urlset>');
fs.writeFileSync(smPath, sm);
console.log(`${P.length} pagine prodotto, sitemap aggiornata`);

// Elenco prodotti nei dati strutturati di /prodotti/ (ItemList) rigenerato dall'elenco P: prezzi, foto e pagina giusti.
{
  const listPath = path.join(ROOT, 'prodotti/index.html');
  let html = fs.readFileSync(listPath, 'utf8');
  const list = {
    '@context': 'https://schema.org', '@type': 'ItemList', name: 'Prodotti AlpStore',
    itemListElement: P.map((p, i) => {
      const brand = BRAND[p.brand] || p.brand;
      const url = `https://alpstore.it/prodotti/${slug(p)}/`;
      return { '@type': 'ListItem', position: i + 1, url, item: {
        '@type': 'Product', name: `${brand} ${p.n}`, description: p.d, brand: { '@type': 'Brand', name: brand }, image: p.img ? img(p.img, 900) : 'https://alpstore.it/og.png', url,
        ...(p.price ? { offers: { '@type': 'Offer', price: String(p.price), priceCurrency: 'EUR', url, priceSpecification: { '@type': 'PriceSpecification', price: String(p.price), priceCurrency: 'EUR', valueAddedTaxIncluded: false }, seller: { '@type': 'Organization', name: 'KonnectAlps S.r.l.' } } } : {}),
      } };
    }),
  };
  html = html.replace(/<script type="application\/ld\+json">\{"@context": ?"https:\/\/schema\.org", ?"@type": ?"ItemList"[\s\S]*?<\/script>/, `<script type="application/ld+json">${JSON.stringify(list)}</script>`);
  fs.writeFileSync(listPath, html);
}
