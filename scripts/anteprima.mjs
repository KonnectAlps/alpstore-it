// Anteprima del sito già compilato (npm run build, poi npm run anteprima).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const cartella = path.resolve('out');
const porta = Number(process.env.PORTA ?? 4173);
const TIPI = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.pdf': 'application/pdf', '.ico': 'image/x-icon',
};
if (!fs.existsSync(cartella)) {
  console.error('La cartella out/ non c\'è: lancia prima npm run build.');
  process.exit(1);
}
http.createServer((richiesta, risposta) => {
  let percorso;
  try { percorso = decodeURIComponent(new URL(richiesta.url, 'http://x').pathname); }
  catch { risposta.writeHead(400).end(); return; }
  let file = path.join(cartella, percorso);
  if (file !== cartella && !file.startsWith(cartella + path.sep)) { risposta.writeHead(403).end(); return; }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
    if (!percorso.endsWith('/')) { risposta.writeHead(308, { location: percorso + '/' }).end(); return; }
    file = path.join(file, 'index.html');
  }
  let stato = 200;
  if (!fs.existsSync(file)) { stato = 404; file = path.join(cartella, '404.html'); }
  risposta.writeHead(stato, { 'content-type': TIPI[path.extname(file)] ?? 'application/octet-stream' });
  fs.createReadStream(file).pipe(risposta);
}).listen(porta, '127.0.0.1', () => console.log(`Anteprima del sito compilato: http://localhost:${porta}`));
