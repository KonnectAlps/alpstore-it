# Decisioni da rivedere

Scelte reversibili prese dove le fonti non dicevano nulla, e differenze rispetto ai disegni. Aggiornato alla fase 1.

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
- **Rischio non verificabile ora:** non ci sono ancora foto. Le foto con fondo bianco sembreranno rettangoli bianchi; gli apparati neri su sfondo trasparente si vedranno poco. Prima di approvare va provata con 3 o 4 foto vere, con diritti d'uso confermati.
- Se approvata: aggiornare `DESIGN-SYSTEM.md` (non l'ho modificato) e ricontrollare ogni pagina nuova in nero.

## Pulsanti come KonnectAlps

Richiesta di Ruggi del 26/11: pulsanti verdi e secondari uguali a quelli di KonnectAlps, con i secondari con il bordo e non «ghost». Valori copiati dal codice di KonnectAlps (`components/ui/button.tsx`, `app/globals.css`) e confrontati in Chrome headless con il loro CSS compilato: angoli 16 px, bordo 1 px, larghezza pari al contenuto (anche su mobile), freccia in un tondo pieno, al passaggio del mouse ingrandimento e rotazione della freccia. Lo stile sta in `app/globals.css` (`.btn`, `.btn-primario`, `.btn-bordo`, `.btn-sm`); la freccia in `components/ui/Freccia.tsx`.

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
- Nella Home i riquadri seguono nel codice l'ordine del mobile: su desktop l'ordine con il tasto Tab non coincide con quello visivo. **Da correggere se pesa per l'accessibilità.**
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

## Da decidere nelle fasi successive

- Pulsanti di Selezione: «Invia la richiesta» e «Scarica il documento».
- Configuratore: «Modello scelto dal tecnico»; planimetria solo per le celle frigo; spazio in basso per la pillola; sovrapposizione fra pillola e riepilogo su desktop.
