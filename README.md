# AlpStore, sito di prova

Sito statico (Next.js, esportazione in `out/`). È una versione di prova: non invia richieste e tutte le pagine sono escluse dai motori di ricerca.

**Stato:** fase 4, configuratore, più le correzioni del 27/11 (foto provvisorie, cambio lunghezza dei cavi, documento PDF). Tutte le pagine ci sono, compresi i due percorsi del configuratore e il calcolatore. Manca la verifica finale.

`GUIDA-CONTENUTI.md`, la guida per il titolare, **non è ancora scritta**: arriva prima della verifica finale.

## Comandi sul Mac

Serve Node 22 (`node -v`; la versione è indicata in `package.json` e `.nvmrc`). Dalla cartella `11-sito/sito/`:

```bash
npm install        # la prima volta, e quando cambia package-lock.json (è cambiato il 27/11)
npm run dev        # anteprima mentre lavori: http://localhost:3000
npm run build      # controlla i contenuti e crea il sito in out/
npm run anteprima  # mostra il sito compilato: http://localhost:4173
npm run controlla  # solo controllo dei contenuti
npm run tipi       # controllo TypeScript
```

Il sito è stato compilato e provato in un ambiente Linux separato. **Non è stato provato sul Mac.**

## Come si lavora

Il repository è la cartella `sito/`: la build non legge nulla al di fuori.

1. Prima di toccare qualcosa: `git pull` (quando ci sarà il collegamento a GitHub).
2. `npm run dev`, poi modifica i file.
3. `npm run build`. **`npm run dev` da solo non basta.** In anteprima un contenuto sbagliato compare come errore nel terminale e nel browser, ma solo la build conferma che l'intero sito si compila.
4. `git add`, `git commit`, `git push`.

**Maiuscole e minuscole nei nomi dei file contano.** Il Mac di solito le ignora, un server Linux no: `Foto.jpg` e `foto.jpg` sono due file diversi. La build controlla che i nomi scritti nei contenuti siano identici a quelli dei file.

### Se anche il titolare modifica i file su GitHub

- Fai sempre `git pull` prima di iniziare, e di nuovo prima del `push`.
- `Updates were rejected` al `push`: su GitHub ci sono modifiche che non hai. Fai `git pull`.
- `CONFLICT` al `pull`: la stessa riga è stata cambiata in due posti. Nel file trovi `<<<<<<<`, `=======`, `>>>>>>>`. Tieni il testo giusto, cancella i tre segni, esegui `npm run build`, poi `git add` e `git commit`.
- Per annullare il tentativo: `git merge --abort` (oppure `git rebase --abort`).

## Dove stanno le cose

| Cartella o file | Contenuto |
|---|---|
| `content/prodotti/` | un file JSON per prodotto |
| `content/*.json` | ambiti, tipi, servizi, avvisi, recapiti, impostazioni, voci speciali della selezione (voci da valutare, satellitare compreso) |
| `content/configuratore.json` | casi, righe di ogni soluzione, famiglie del percorso «da zero», stime del calcolatore, testi brevi dei servizi, zone della pianta |
| `content/esempi/` | un file per esempio di soluzione. Con il campo `configuratore` (l'`id` di un caso) la pagina mostra «Configura una soluzione simile»; senza, il pulsante non c'è |
| `content/articoli/` | un file Markdown per articolo o guida: i dati tra le righe `---`, sotto il testo. Il nome del file diventa l'indirizzo |
| `content/documenti.json`, `content/testi-legali/` | elenco dei documenti con i riassunti; testi legali completi in HTML. I testi legali non si riscrivono |
| `public/documenti/file/` | i PDF scaricabili |
| `immagini/prodotti/`, `immagini/articoli/` | immagini originali. La build le ridimensiona, le converte in WebP e ricava il testo alternativo dal nome del file |
| `immagini/prodotti-provvisorie/` | foto con diritti non confermati, **escluse da git** (vedi sotto) |
| `public/pdf/` | i tre font usati dentro il documento PDF, con la loro licenza |
| `components/selezione/documentoPdf.ts` | contenuto e impaginazione del documento PDF |
| `lib/contenuti/` | regole di controllo dei contenuti (`leggi.mjs`, `leggi-articoli.mjs`, `leggi-configuratore.mjs`, `controlla-html.mjs`) |
| `lib/configuratore/`, `components/configuratore/` | logica e schermate del configuratore. La regola del pool, da verificare, sta solo in `calcolatore.ts` |
| `scripts/importazione/` | importazione iniziale dei dati e relativo rapporto |
| `SPECIFICHE-DA-RIVEDERE.csv` | specifiche nascoste, da controllare (si apre con Excel o Numbers). La build non lo legge e non si aggiorna da solo |

L'`id` di prodotti e servizi finisce nei link che riaprono una selezione: non va cambiato dopo la pubblicazione. Aggiungendo un file in `content/prodotti/`, catalogo, filtri, pagine e conteggi si aggiornano da soli. Un file non valido ferma la build con un messaggio che indica file, campo e correzione.

In `content/impostazioni.json`, `compatibilitaDedotteAttive` accende o spegne in un colpo le compatibilità **dedotte**. Non sono confermate dall'azienda: vanno validate prima dell'uso pubblico.

### Foto provvisorie dei prodotti

Il 27/11 sono state scaricate 51 foto collegate dal vecchio sito. **I diritti d'uso non sono confermati.** Stanno solo in `immagini/prodotti-provvisorie/` sul computer.

- Il nome del file è quello del file del prodotto: `content/prodotti/unifi-g6-bullet.json` → `unifi-g6-bullet.png` (vanno bene `.png`, `.jpg`, `.webp`).
- La foto vale solo se nel file del prodotto `"immagine"` è `null`. Un'immagine in `immagini/prodotti/` ha sempre la precedenza.
- Un file con un nome che non corrisponde a nessun prodotto viene ignorato **senza messaggio**.
- Se cancelli la cartella tornano i segnaposto: non va modificato altro.
- La cartella è in `.gitignore`: un clone del repository, e quindi una futura build online partita da GitHub, **mostrerebbe i segnaposto**. È voluto.
- La cartella `out/` creata sul computer **contiene invece le foto**: non va caricata online a mano finché i diritti non sono confermati.

### Documento PDF

«Scarica documento» crea il PDF nel browser con `jspdf` 4.2.1 (licenza MIT). Nessun dato viene inviato e il documento non contiene i contatti del modulo. La libreria e i font si caricano solo quando si preme il pulsante.

### Importazione iniziale

La build **non** esegue lo script. Serve solo a creare i dati di partenza e, senza `--sovrascrivi`, non riscrive i file già presenti. Con `--sovrascrivi` cancella le modifiche fatte a mano. Legge le fonti in `alpstore/`, fuori dal repository.

## Scelte tecniche

- **PDF** generato nel browser: funziona con l'esportazione statica, senza server.
- **Tailwind 4** carica con `@config` il file `tailwind.config.ts` (formato versione 3), copiato senza modifiche. `styles/tokens.css` è una copia identica del file del design system.
- **Font** con `next/font/local` sui file dei pacchetti `@fontsource`: vengono serviti dal sito, senza richieste a servizi esterni, e la build non ha bisogno di scaricarli.
- `"type": "module"` in `package.json` evita un avviso di Node quando legge `tailwind.config.ts`.
- `agentRules: false` in `next.config.ts` evita che `npm run dev` crei da solo `AGENTS.md`.

## Aspetto: prova in nero

Il sito è ora in **nero prevalente con pause bianche**, come prova da approvare. Per tornare al bianco, in `lib/aspetto.ts` cambia `'nero'` in `'bianco'` (l'ultimo valore della riga `FONDO`) e ricompila. I colori della prova stanno in `styles/fondo-nero.css`; `styles/tokens.css` è invariato. Il fondo delle foto dei prodotti (`--color-foto-fondo`, in fondo a `app/globals.css`) non cambia con l'aspetto. Per rendere bianca una sezione nella versione nera si usa la classe `pausa`.

## Motori di ricerca

- **Prova:** tutte le pagine hanno `noindex` e `robots.txt` blocca la scansione.
- **Produzione:** restano escluse solo Selezione, Richiesta inviata e pagina 404. Vanno cambiati `app/layout.tsx` e `app/robots.ts`.
- Nota: se `robots.txt` blocca la scansione, un motore di ricerca non legge il `noindex`, e un indirizzo linkato da fuori può comparire comunque. Per tenere privata la prova è più sicuro proteggere l'accesso.

## Invio della richiesta

Non è implementato: il modulo controlla i campi e non trasmette né salva i contatti. Con un servizio di posta (per esempio Resend) servirà codice sul server: la scelta `output: "export"` andrà rivista.

## Prima di pubblicare con Vercel: da controllare

Il progetto è solo preparato. Nessun collegamento a GitHub o Vercel è stato fatto né provato. I punti seguenti vengono dalla documentazione consultata il 26/11 e vanno ricontrollati al momento del collegamento.

- Il piano Hobby non consente l'uso commerciale: serve Pro o Enterprise.
- Con un repository privato, chi firma un commit deve essere membro del team Vercel e avere GitHub collegato. Vale anche per il titolare.
- Il team esiste. Piano e membri non sono verificati.
- Il proprietario del repository non è deciso. Proposta: l'azienda.
