# Decisioni da rivedere

Scelte reversibili prese dove le fonti non dicevano nulla, e differenze rispetto ai disegni. Aggiornato al 27/11, dopo la fase 4.

## Già approvate da Ruggi

- Le card del catalogo hanno «Aggiungi».
- La card dei cavi ha «Scegli la lunghezza». Se un cavo è nella selezione, la card mostra lo stato e non «Rimuovi».
- Da 1024 px il catalogo ha 3 card per riga invece delle 4 del wireframe (richiesta di Ruggi, 26/11). Sotto restano 2. Una pagina da 12 prodotti passa da 3 a 4 righe. Vale anche per le viste per ambito.
- Scheda prodotto compattata (richiesta di Ruggi, 26/11: Servizi compatibili e Specifiche troppo lunghe). **La soluzione scelta è mia, da confermare:**
  - Specifiche: un gruppo apribile per voce, tutti chiusi, su due colonne da 1024 px, con «Apri tutto». Fino a 8 righe restano aperte. Il testo è sempre nella pagina. La ricerca nella pagina dentro i gruppi chiusi dipende dal browser e non è verificata.
  - Servizi: una riga per servizio. Sotto 1024 px la descrizione si apre toccando il nome e l'etichetta dell'ambito compare solo alla prima riga di ogni ambito.
  - L'avviso del servizio non aggiungibile compare una volta sola, con un testo scritto da me: «Per aggiungere un servizio, aggiungi prima questo prodotto.»
  - I due titoli di sezione sono un livello più piccoli.

## Prova in corso: nero prevalente con pause bianche

Richiesta di Ruggi del 26/11. **Da approvare.** Contraddice due decisioni precedenti: «prevalente bianco con pause nere» e «niente tema scuro» nel perimetro del sito di prova.

- Si accende e si spegne con una riga in `lib/aspetto.ts`. `tokens.css` è invariato: lo scambio dei colori sta in `styles/fondo-nero.css` e usa colori già presenti nel design system. La stampa resta bianca.
- Il piè di pagina era già nero. Ora lo separa un filetto.
- Nei disegni non c'erano sezioni nere da invertire, quindi **le pause bianche le ho scelte io**: «Come funziona» nella Home e «Servizi compatibili» nella scheda. Catalogo e schede senza servizi sono interamente neri.
- Pannello e pillola della selezione sono grigio scuro, perché sul nero l'ombra non si vede.
- Il nero è `#111311`, quello del design system, non il nero assoluto.
- **Fondo delle foto, approvato da Ruggi il 27/11: `#DCDEDC`** in catalogo e schede, uguale con il sito nero o bianco. Segnaposto dei prodotti: stesso fondo, icona `#4A4A4A`. Copertine degli articoli e loro segnaposto invariati. Il grigio `#F0F0F0` del design system è stato scartato perché diversi apparati bianchi ci si confondono. La scelta è visiva. Il colore è nuovo: **da aggiungere al design system.**
- Se approvata: aggiornare `DESIGN-SYSTEM.md` (non l'ho modificato) e ricontrollare ogni pagina nuova in nero.

## Pulsanti come KonnectAlps

Richiesta di Ruggi del 26/11: pulsanti verdi e secondari uguali a quelli di KonnectAlps, con i secondari con il bordo e non «ghost». Valori copiati dal codice di KonnectAlps (`components/ui/button.tsx`, `app/globals.css`) e confrontati in Chrome headless con il loro CSS compilato: angoli 16 px, bordo 1 px, larghezza pari al contenuto (anche su mobile), freccia in un tondo pieno, al passaggio del mouse ingrandimento e rotazione della freccia. Lo stile sta in `app/globals.css` (`.btn`, `.btn-primario`, `.btn-bordo`, `.btn-sm`); la freccia in `components/ui/Freccia.tsx`.

**Approvati da Ruggi il 26/11**, spessore 700 compreso.

**Spessore del testo 700, non 600.** Il loro CSS dichiara 600, ma il sito carica Roboto solo in 400, 500 e 700: il browser disegna i pulsanti a 700. AlpStore usa 700 per avere lo stesso aspetto e carica un file di font in più. Per tornare a 600 basta `font-weight` in `.btn`. Se KonnectAlps caricherà il 600, andrà ricontrollato.

**Cosa contraddice:** il design system dice «nessun bordo sui componenti» e prevede il secondario «ghost». `DESIGN-SYSTEM.md` non è stato modificato: **va aggiornato.**

**Effetto da valutare:** le azioni ripetute pesano di più (12 riquadri per pagina di catalogo, fino a 6 nei servizi) e il verde si distingue meno dal resto.

Scelte mie, da confermare:

- Due misure, come su KonnectAlps: grande (testo 20 px, alta 50 px) per le azioni principali; piccola (14 px, 44 px) per card, righe dei servizi, pannello e comandi secondari.
- Freccia solo sulle azioni che portano avanti o aggiungono. Senza freccia: Rimuovi, Annulla, Azzera, Apri tutto, Precedente, Successiva, Mostra tutti i tipi.
- «Accedi» è un link di testo, come nella testata di KonnectAlps. Resta l'icona del link esterno (apre una nuova scheda) al posto della loro icona di accesso.
- **Focus non copiato:** resta quello di AlpStore. L'anello verde di KonnectAlps sul bianco ha un contrasto di circa 1,3:1.
- Pulsante non attivo: sbiadito al 50%, ma resta raggiungibile da tastiera dove serve leggere il motivo.
- Con «movimento ridotto» attivo non ci sono ingrandimenti né rotazioni.
- Eccezioni per lo spazio: sotto 390 px le card hanno margini interni ridotti e «Mostra n prodotti» usa testo da 16 px; sotto 640 px «Scegli la lunghezza» va su due righe con margini ridotti.
- I pulsanti piccoli senza freccia sono alti 44 px (su KonnectAlps circa 39) per il tocco.
- Non sono pulsanti e non cambiano: filtri a pillola, numeri di pagina, schede degli ambiti, menu, pillola della selezione, scelta della lunghezza dei cavi.
- In Home e nella pagina 404 i due pulsanti vanno su due righe se non ci stanno.

## Differenze rispetto ai disegni

- Nelle schede su mobile, l'etichetta dell'ambito dei servizi sta sopra il titolo e non di fianco: i nomi per esteso non ci stanno.
- Card strette su mobile: etichetta con iniziale maiuscola e angoli da 12 px; «Video-sorveglianza» può andare a capo.
- Stato della paginazione: «Pagina 1 di 5 · 57 prodotti» non sta nello spazio disegnato. Su schermi stretti va sopra i comandi; su mobile si legge «1 di 5».
- Le tendine dei filtri sono più larghe che nel disegno.
- Pannello filtri su mobile: scelta singola con pulsanti rotondi (il disegno mostra caselle multiple).
- Righe del piè di pagina alte 44 px per il tocco: su desktop sono più distanziate.
- Home: mobile e desktop hanno nei disegni due ordini diversi dei riquadri. Da 1024 px il sito riordina anche la pagina, così il tasto Tab segue quello che si vede (corretto in fase 2).
- Selezione fra 1024 e 1439 px: in ogni riga i comandi vanno sotto il nome, perché la colonna è troppo stretta.
- «Servizi che si possono aggiungere»: invece della descrizione di esempio («Un indirizzo IP fisso per …») ogni riga ha etichetta dell'ambito, nome, «Per {prodotto} · canone». Le descrizioni per servizio con il nome del prodotto esistono solo per l'esempio.
- Selezione con richiesta già inviata: non mostra «Prima della consegna», come da stato in sola lettura. Nel documento PDF resta.
- La colonna sinistra della scheda non resta fissa durante lo scorrimento: non avrebbe avuto effetto.
- Il titolo delle card degli esempi usa Roboto 600, 18 px.

## Testi scritti da me (da approvare o sostituire)

- Ordinamento: «Disponi per» al posto di «Ordina»; «Disponi per: catalogo», «Come nel catalogo», «Nome, dalla A alla Z», «Prezzo crescente», «Prezzo decrescente».
- Filtri: «Tipo: tutti», «Compatibile con: tutti», «Tutti i tipi», «Tutti i servizi», «Mostra tutti i tipi (n)», «Mostra n prodotti», «Chiudi i filtri».
- Pannello della selezione: «Esclusa 1 voce su richiesta.», «1 voce richiede passaggi prima della consegna», «Rimossi anche i servizi collegati: …», «x €/mese» o «/anno», etichetta neutra «Servizi», «Vedi tutte».
- Servizio aggiunto dalla scheda: «Nella selezione» e «Rimuovi».
- «Apri tutto», «Chiudi tutto», «Per aggiungere un servizio, aggiungi prima questo prodotto.»
- «Vai al contenuto» (link per chi usa la tastiera).
- Segnaposto: «[Pagina in preparazione: …]» e «[Testo da definire: …]».
- Titoli delle pagine del catalogo successive alla prima con « · pagina N». Alcune descrizioni per i motori di ricerca possono superare la lunghezza consigliata.

## Comportamento

- Ordine del catalogo: prima il registro principale, poi i prodotti con un altro identificativo (altrimenti i due MikroTik senza prezzo risultavano primi).
- «Su richiesta» va in fondo quando si ordina per prezzo, in entrambi i versi.
- Un servizio aggiunto dalla scheda parte con canone mensile; la scelta mensile o annuale sarà nella pagina Selezione.
- Il numero dei canoni segue il numero di apparati.
- Filtro o lunghezza selezionati: fondo nero.
- Etichetta dell'ambito neutra: bianca sui fondi grigi.
- La voce di menu attiva è annunciata ai lettori di schermo con l'attributo standard, senza testo nascosto aggiuntivo.
- Marche nei filtri: ZTE, Teltonika, MikroTik, UniFi. Nella Home l'ordine è UniFi, Teltonika, MikroTik, ZTE.
- Tornando al catalogo da una scheda con il tasto indietro, i filtri restano.

## Fase 2: proposte mie, da approvare

**Documento PDF** (non è mai stato disegnato; stampa sostituita da un download il 27/11). Contiene: «AlpStore», titolo, data dei prezzi (e di invio, se la richiesta è inviata), avviso di prova, tabella «Voce» e «Prezzo», subtotali separati, zone segnate, «Prima della consegna», QR e link cliccabile, recapiti dell'azienda. Senza numero di richiesta e senza i contatti del modulo. Formato A4 su fondo bianco, file `alpstore-selezione-AAAA-MM-GG.pdf`. Se il documento è lungo, l'intestazione della tabella si ripete. Stampando una pagina dal browser si stampa la pagina com'è. Frasi scritte da me: «Prezzi aggiornati al …», «Riapri la selezione», «Inquadra il codice o apri il collegamento: i prezzi saranno quelli del giorno in cui lo apri.», «Voce», «Prezzo». Se la creazione non riesce: «Non è stato possibile creare il documento. Riprova.» (testo mio).

**Link per riaprire la selezione**

- Punta alla Home e porta i dati dopo il «#», che non arriva al server. Se il browser non ha voci si apre la selezione; se ne ha di diverse, il pannello chiede quale tenere.
- Un link vuoto, rovinato o senza nessuna voce ancora a catalogo viene ignorato senza messaggio. **Chi lo apre non capisce perché non succede niente:** valutare un avviso, con un testo da scrivere.
- Aggiungendo un file di prodotto non cambia nulla. Eliminando o rinominando l'`id` di un prodotto, i vecchi link perdono quella voce.
- La libreria del QR è quella del vecchio sito (licenza MIT), con una sola riga aggiunta in fondo perché la build potesse caricarla.

**Comportamento**

- Il periodo si sceglie con una tendina, «Canone mensile» o «Canone annuale».
- Cavi: la lunghezza si cambia nella riga, con una tendina (vedi decisioni del 27/11).
- Nel pannello «Rivedi e invia» resta sempre visibile in basso, anche con molte voci.
- La pillola non copre l'elemento raggiunto con il tasto Tab: la pagina scorre un po' di più.
- Dopo «Aggiungi» su un servizio, il cursore della tastiera passa al comando più vicino invece di tornare all'inizio della pagina.
- Su mobile i subtotali vengono dopo le voci e dopo «Servizi che si possono aggiungere», come nell'ordine previsto: con molti servizi proposti finiscono lontani.
- Le viste per ambito hanno un'etichetta con il numero dei prodotti sopra il titolo.

**Testi scritti da me in fase 2:** «Canone mensile», «Canone annuale», «Pezzi», «Per {prodotto}» e gli annunci per i lettori di schermo («Selezione sostituita.», «… rimosso dalla selezione.», «Codice QR che riapre la selezione», «Periodo del canone di … per …», «Voci della richiesta inviata»), oltre alle frasi del documento PDF. I testi dei moduli, degli errori, di Selezione, Richiesta inviata, Contatti, Servizi e viste per ambito vengono dai lotti. Per gli errori valgono le versioni corte del lotto 2, che sostituiscono quelle del lotto 1.

**Nero:** nella pagina Servizi, in «Prima della consegna», il livello decorativo con il colore tenue della connettività (giallo) risulta molto acceso.

## Fase 3: proposte mie, da approvare

**Documenti e condizioni**

- I tre testi legali completi hanno una pagina propria (`/documenti/…/`), raggiunta con «Testo completo». La Carta dei servizi apre il PDF con «Testo completo (PDF)».
- I testi sono quelli del vecchio sito, confrontati carattere per carattere. Ho tolto solo le tre etichette decorative sopra i titoli. Ho dato un titolo di blocco all'indice e aggiornato i collegamenti ai PDF e alle pagine.
- Il titolo della pagina è il titolo originale del documento. Le pagine dei testi non hanno una descrizione per i motori di ricerca: non esiste nei contenuti.

**Esempi**

- Ordine dell'indice come nel lotto 2. La Home non cambia.
- «Prodotti usati»: etichetta dell'ambito e nome; per i servizi c'è «Vedi i servizi», i prodotti a catalogo sono collegati alla scheda, le voci generiche sono solo testo.
- «Quattro» nella descrizione della pagina è calcolato dal numero dei file.

**Articoli e guide**

- Un file Markdown per articolo in `content/articoli/`, con i dati in cima. Nel testo sono ammessi paragrafi, titoli `##`, elenchi, tabelle, grassetto, corsivo e link. HTML, immagini nel testo e citazioni fermano la build.
- Componente aggiunto per leggere il Markdown: `marked` 18.2.1 (licenza MIT, nessuna dipendenza). Ho scelto questa versione invece della 18.3.0, uscita da due giorni.
- I parametri dei router sono tabelle «voce, valore», con le etichette «Linea IoT» e «Linea 5G» **aggiunte da me**. I modelli a cui si riferiscono le righe, annotati nel lotto 3, non sono pubblicati.
- Il sommario si crea dai titoli `##`.
- Riquadro a lato: «Prodotti citati» se l'articolo collega prodotti, altrimenti «Citati nell'articolo» con i servizi.
- Copertine: **non ritagliate**. Il disegno prevede una fascia larga e bassa (3,5:1), che taglierebbe le scritte. Su desktop l'immagine è intera con due fasce ai lati; sotto 1024 px è in 16:9.
- Il testo alternativo viene dal nome del file. Ho rinominato le tre copertine perché il nome le descriva. Anche nell'indice il testo alternativo è quello del file.
- Nell'indice ogni riquadro ha un solo link, il pulsante: il resto non è cliccabile.
- Il filtro per categoria funziona nel browser, senza indirizzi separati. Si vedono solo le categorie con almeno un articolo.
- Ordine: dal più recente; le guide senza data in fondo, in ordine di titolo.
- Le guide celle frigo ed energia aprono il configuratore con il caso già scelto (approvato da Ruggi il 26/11, ma non disegnato).

## Fase 4: configuratore

**Approvati da Ruggi:** un servizio si aggancia a una riga generica se tutti i modelli possibili lo accettano, ed è già spuntato solo se confermato o documentato per tutti; il pulsante degli esempi c'è in tre su quattro (non in «accessi e parcheggi»), e senza una quantità nell'esempio si apre la domanda sulla quantità.

**Da approvare, perché i disegni o i testi non lo dicono**

- Fasce della quantità: al passaggio del mouse grigio più chiaro; scelta, fondo pieno invertito. Sono veri pulsanti di opzione (si usano con le frecce). Senza fascia non c'è «Continua».
- Riepilogo su desktop: resta fisso durante lo scorrimento, le voci scorrono e il pulsante resta in vista. **A 1024 × 700, con la pagina in cima, la pillola della selezione copre un angolo del riepilogo e del pulsante.** Dopo circa 100 px di scorrimento non succede più.
- Sotto i 1024 px: barra in basso con numero di voci, note e pulsante; la pillola e il suo pannello si spostano sopra. Sugli schermi alti meno di 520 px la barra non resta fissa. L'elenco completo delle voci del riepilogo non c'è: le voci si vedono nella pagina.
- «Indietro» sotto i 1024 px sta in fondo alle voci.
- «Indietro» del browser torna al passo di prima. Dopo «Aggiungi alla selezione» non torna al pulsante appena premuto, per non raddoppiare le quantità per errore. Ricaricando la pagina si resta nel passo. Nulla viene salvato nel browser finché non si aggiunge.
- Cambiando il numero al passo 2 si azzerano i pezzi modificati a mano e la stima del traffico.
- La soluzione si aggiunge intera: nelle righe non c'è «Rimuovi» né un collegamento alla scheda. I disegni hanno un comando a destra di ogni riga, senza testo nei contenuti. Per lo stesso motivo nell'uscita c'è solo «Vai alla selezione».
- Prezzo nelle righe: unitario («44 € + IVA»), come nell'esempio dei testi. Nel riepilogo, per quantità.
- Un servizio si aggancia a una sola riga, la prima con compatibilità certa: il numero dei canoni segue i pezzi di quella riga. La riga di destinazione si vede nell'uscita e nella selezione, non nella soluzione.
- La stima del calcolatore si mostra sopra la soluzione e non entra nella richiesta.
- Il calcolatore precompila solo Mezzi (mezzi e GPS), Punti vendita e Linea di riserva (router di backup). Il progetto chiede righe precompilate dal caso, ma non dice quali per gli altri.
- Pianta: elenco di zone con un campo numerico ciascuna. L'avviso confronta i segni con il totale dei pezzi di tutte le righe, router e gateway compresi.
- Nella selezione le zone si possono togliere per caso, con «Annulla». Non si modificano lì: si rifà il configuratore. Svuotando la selezione si perdono.
- «Registratore» è una riga generica, anche se a catalogo c'è solo UniFi UNVR. «Router o gateway» e «Router con linea» sono nomi di riga miei.
- Colori delle etichette dei casi: assegnati da me secondo l'ambito.
- I testi usano «Modello scelto dal tecnico» (lotto 3), non «dal nostro tecnico» (richiesta di avvio); «Si parte da» (lotto 2), non «Parti da» (progetto); «Soluzione per» (lotto 3), non «La soluzione per» (progetto).

**Testi scritti da me:** «Inizia una nuova con questa soluzione», «Che cosa serve · n pezzi», «Inserisci un numero intero tra 1 e 999.», «Inserisci un numero intero tra 0 e 9999.», «Zone segnate», «Pezzi» e gli annunci per i lettori di schermo («Soluzione aggiunta alla selezione.», «Zone … rimosse», «Zone ripristinate.»).

## Decisioni di Ruggi del 27/11

- Pulsanti: «Invia richiesta» e «Scarica documento». I titoli «Invia la richiesta» (blocco del modulo e terzo passo in Home e Servizi) restano come nei contenuti.
- Specifiche nascoste: restano nascoste.
- Immagini dei prodotti: scelta B, cioè usare quelle collegate dal vecchio sito sapendo che i diritti non sono confermati. Deroga alla richiesta di avvio, che chiedeva segnaposto. **Fatto:** 51 foto scaricate in `immagini/prodotti-provvisorie/`, esclusa da git; 6 segnaposto. Nessun collegamento a server di altri: le foto sono servite dal sito.
- Le foto si vedono intere, senza ritagli. Il testo alternativo viene dal nome del file.
- Correzione collegata: il sito non precarica più le foto delle schede collegate. Lo faceva anche in pagine senza immagini, come Selezione.
- Cavi: sostituzione diretta della lunghezza. Il wireframe prevedeva un collegamento alla scheda. Cambiando, la riga resta al suo posto con pezzi e servizi. Se la nuova lunghezza è già nella selezione, **le due righe si uniscono** sommando i pezzi (massimo 999) e senza «Annulla». Con il puntatore il cambio è immediato; con le frecce della tastiera si conferma con Invio o uscendo dal campo, Esc annulla: così scorrendo le opzioni non si uniscono righe per errore. Testi miei per i lettori di schermo: «Lunghezza cambiata: …», «Righe unite: …».
- «Scarica documento» ora scarica un PDF vero, creato nel browser.
- Eliminato `components/PaginaInPreparazione.tsx`, non più usato.

