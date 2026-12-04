// Crea le pagine di reindirizzamento per gli indirizzi del vecchio negozio.
// GitHub Pages non fa redirect lato server: un meta refresh a 0 secondi con canonical
// è trattato da Google come reindirizzamento permanente.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const map = JSON.parse(fs.readFileSync(path.join(__dirname, 'redirect-vecchio-negozio.json'), 'utf8'));
let n = 0;
for (const [from, to] of Object.entries(map)) {
  if (from.startsWith('_')) continue;
  if (!/^(product|shop|page)\//.test(from) || from.includes('..')) throw new Error('percorso non ammesso: ' + from);
  if (!fs.existsSync(path.join(root, to, 'index.html'))) throw new Error('destinazione inesistente: ' + to);
  const url = 'https://alpstore.it' + to;
  const html = `<!doctype html><html lang="it"><head><meta charset="utf-8"><title>Pagina spostata · AlpStore</title>` +
    `<link rel="canonical" href="${url}"><meta http-equiv="refresh" content="0; url=${to}">` +
    `<script>location.replace(${JSON.stringify(to)})</script></head>` +
    `<body><p>Questa pagina è stata spostata: <a href="${to}">${url}</a></p></body></html>\n`;
  const dir = path.join(root, from);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  n++;
}
console.log('pagine di reindirizzamento:', n);
