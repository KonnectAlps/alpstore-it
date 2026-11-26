// Anteprima sul computer (npm run dev): controlla i contenuti a ogni salvataggio.
import fs from 'node:fs';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { prepara } from './prepara.mjs';

await prepara(); // se ci sono errori li stampa qui, e il sito li mostra nel browser

let attesa;
let inCorso = Promise.resolve();
for (const cartella of ['content', 'immagini']) {
  if (!fs.existsSync(cartella)) continue;
  fs.watch(cartella, { recursive: true }, () => {
    clearTimeout(attesa);
    attesa = setTimeout(() => { inCorso = inCorso.then(prepara).catch((e) => console.error(e)); }, 300);
  });
}

const next = createRequire(import.meta.url).resolve('next/dist/bin/next');
const processo = spawn(process.execPath, [next, 'dev', ...process.argv.slice(2)], { stdio: 'inherit' });
processo.on('exit', (codice) => process.exit(codice ?? 0));
