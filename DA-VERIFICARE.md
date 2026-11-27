# Da verificare

Punti aperti che il sito non può risolvere da solo. Aggiornato al 27/11, dopo la fase 4.

## Decide Ruggi

| Punto | Dove |
|---|---|
| Nero prevalente con pause bianche: approvare o tornare al bianco. Il fondo delle foto (`#DCDEDC`, approvato il 27/11) vale in entrambi i casi | tutto il sito |
| La foto del GH5200 ha in parte un suo sfondo sfumato: sul fondo `#DCDEDC` può restare visibile un bordo leggero. Servirebbe un'altra foto, o uno scontorno | scheda GH5200 |
| Il fondo foto `#DCDEDC` va aggiunto al design system (`DESIGN-SYSTEM.md` e token): non li ho modificati. Nel sito sta in `app/globals.css` | design system |
| **Foto che possono ingannare:** «Base inclinata per Bullet» e «Scatola di giunzione» mostrano anche una telecamera, che non è compresa. Da sostituire o accompagnare con una didascalia | due schede accessorio |
| **Foto poco riconoscibili:** Access G2 Reader e G4 Doorbell Pro sono viste di lato | due schede |
| **Foto Ubiquiti sgranate nella scheda:** i file sono larghi 384 px, la scheda su desktop li disegna fino a 581 px (anche di più su schermi ad alta densità). Esiste forse una versione più grande: sarebbe un file diverso e va autorizzato prima di scaricarlo | schede UniFi |
| Non ho potuto verificare dalle foto che ogni variante sia quella esatta (per esempio U7 Outdoor e U7 Pro Outdoor sono quasi identici) | catalogo |
| Sei prodotti senza foto: UniFi SuperLink Gateway, Teltonika RUTC50, Zte MC889, Teltonika FMC130, MikroTik RB5009UG+S+IN, MikroTik hAP be3 Media. Tre non erano nel vecchio sito (RUTC50 e i due MikroTik), due non avevano la foto. Per FMC130 il vecchio sito usava un'immagine su uno spazio di un proprietario non identificato: **non scaricata** | catalogo |
| Il testo approvato «La selezione non è un carrello…» contiene «carrello», parola vietata dalla guida di voce. Lasciato com'è | Home, passo 2; e sotto il titolo di Selezione e richiesta |
| Canoni: la mappatura dei wireframe vuole la somma «a partire da», i testi più recenti scrivono solo l'importo. Il sito mostra «da 9 €», perché è una somma di prezzi minimi | pannello della selezione |
| Avviso documenti per le telecamere: usata la versione lunga. Esiste una versione più breve, senza «dell'Ispettorato del lavoro», non dichiarata come sostitutiva | schede delle telecamere |
| Il link «Come ottenere i modelli» è omesso: il disegno non lo prevede e la disponibilità dei modelli non è confermata | schede delle telecamere |
| «Ordine» come titolo di gruppo e «codice d'ordine» nelle specifiche usano una parola da evitare. Sono dati tecnici, non modificati | schede RUT276 e RUTC50 |
| Il registro scrive «Zte MC889», mentre il filtro mostra la marca «ZTE» | catalogo, scheda |
| Pulsanti «Invia richiesta» e «Scarica documento» (scelta di Ruggi, 27/11): testi dei contenuti e regole di voce riportano ancora le forme con l'articolo. Da allineare nei documenti di partenza | Selezione, Richiesta inviata, Contatti |
| «Messaggio» è obbligatorio quando non c'è una selezione? Ora no: si può inviare il modulo di Contatti senza messaggio | Contatti |
| **Copertine dei tre articoli già pubblicati.** Contengono testo disegnato nell'immagine: i titoli vecchi, la parola «SIM» (una anche «NB-IoT»), il verde menta, il carattere mono e il marchio del vecchio sito. Accanto si legge un titolo diverso. Proposta: rifarle senza testo prima di mostrare il sito al titolare. Ora non sono ritagliate. Le tre guide non hanno copertina: segnaposto, da produrre | Articoli |
| Il fornitore del filtro DNS (FlashStart) è nominato nell'articolo sulla sede, ma non nel servizio «DNS protetto»: decidere se nominarlo anche lì | articolo, Servizi, schede |
| La descrizione per i motori di ricerca dice «Quattro esempi reali», ma tre sono in corso | Esempi |

## Titolare

| Punto | Dove |
|---|---|
| Compatibilità **dedotte**: non confermate dall'azienda. Da validare prima dell'uso pubblico | schede, servizi compatibili |
| Compatibilità da verificare: restano spente. Per Zte MC889 manca Connettività IoT; DNS protetto e VPN gestita dipendono dal router a valle | schede |
| RUTX50 e RUTM50: le schede di due distributori indicano 2 slot Mini SIM e VPN (OpenVPN, IPsec, WireGuard). La compatibilità resta «dedotta». Per RUTM50 va confermata la versione europea | schede |
| RUTX50 e RUTM50 non hanno specifiche approvate: la sezione è nascosta | schede |
| «Connessione 5G» nelle condizioni include un router fornito da KonnectAlps | servizi, Zte MC889 |
| Ogni canone si moltiplica per il numero di apparati? Il sito lo fa per tutti i servizi, VPN gestita compresa | pannello della selezione |
| Disponibilità dei prodotti a fine vita, che restano a catalogo senza etichetta. La descrizione di GH5200 promette funzioni SOS, ma il prodotto è solo 2G e a fine vita | catalogo |
| Due prodotti MikroTik (RB5009UG+S+IN e hAP be3 Media) sono senza prezzo | catalogo |
| Cavi: confermare le sei lunghezze, fino a 5 m | scheda cavi |
| Origine dei prezzi: listino aziendale o negozio europeo Ubiquiti | catalogo |
| Recapiti da pubblicare. Il telefono ha il prefisso 0471 (Bolzano), la sede è a Trento: confermare il numero | piè di pagina, Contatti, documento PDF |
| Voce satellitare: nome, fornitore, apparato e canone. La aggiunge il configuratore in Cantieri, Macchinari e impianti e Rifugi | configuratore, selezione |
| Se l'azienda assegna un numero di richiesta, va mostrato. Ora non c'è | Richiesta inviata, documento PDF |
| «Nei prossimi giorni lavorativi»: confermare i tempi di ricontatto | Selezione, Richiesta inviata, Contatti |
| Partita IVA come campo del modulo: ancora in sospeso | Selezione, Contatti |
| **Diritti sulle immagini dei prodotti: non confermati.** Il 27/11 Ruggi ha scelto di usare lo stesso quelle collegate dal vecchio sito: 51 foto scaricate, presenti solo sul computer ed escluse da git. Vanno confermati prima di pubblicarle in qualsiasi modo, `out/` compresa. Da confermare anche l'uso dei marchi (ora solo testo) | tutto il sito |
| File ufficiale del logo AlpStore: ora è scritto in testo e l'icona della scheda del browser è vuota | testata, piè di pagina |
| Testo dell'avviso per controllo accessi e localizzatori: ora c'è un segnaposto | tre schede |
| Titolo breve («ruolo») per il titolo di pagina: presente solo per G6 Bullet e RUT276 | titoli delle schede |
| **Informativa privacy: la pagina e il suo PDF non dicono la stessa cosa.** La pagina dice «alpstore.it non usa cookie». Il PDF collegato (stessa data, 25/10/2026, con alpstore.it in copertina) contiene una Cookie Policy per «i nostri siti», con il banner dei cookie e Google Analytics 4. Testi pubblicati come sono. Chiude: titolare e consulente | Informativa privacy |
| La pagina dell'informativa cita un collegamento per prenotare una chiamata (Calendly) e un assistente vocale sul sito: il nuovo sito non ha nessuno dei due | Informativa privacy |
| I quattro riassunti sono nuovi e vanno rivisti insieme | Documenti e condizioni |
| I PDF «condizioni d'uso (AS-01)» e «modulo d'ordine (AS-02)» restano scaricabili? | Condizioni di connettività |
| Guide celle frigo ed energia: la data si scrive il giorno della pubblicazione (campo `data`). Fino ad allora si legge «[Data di pubblicazione]» | Articoli |
| Guide e articoli si pubblicano solo dopo la conferma dei contenuti (affermazioni operative, pool fino a 1 TB, avvisi, prezzo oltre soglia) | Articoli |
| Guida IP statico: data (26/11/2026), percorsi e passaggi tecnici, avviso all'80%, configurazione prima della consegna inclusa nel servizio, nome e sede del server VPN, catalogo e compatibilità dei tre router citati | guida IP statico |
| Guida celle frigo: sensori e gateway reggono il caso (alimentazione e invio degli allarmi)? | guida celle frigo |
| Esempi: prodotti e servizi usati in ciascuno; modello dei router e dettagli dell'impianto; elenco dei punti vendita; se i clienti degli esempi in corso si possono citare per tipo; se sciogliere la sigla «APN» | Esempi |

## Consulente legale

| Punto | Dove |
|---|---|
| Testi su documenti, privacy dei lavoratori e Ispettorato | schede delle telecamere |
| Si può togliere l'avviso sui prodotti SuperLink? | schede SuperLink |
| L'IVA dei canoni non è dichiarata, ma la nota «IVA esclusa» sotto i subtotali può sembrare riferita anche a loro | pannello della selezione |
| Condizioni di connettività valide solo con partita IVA, mentre il modulo accetta anche enti con il solo codice fiscale | modulo di Selezione e di Contatti |
| L'informativa privacy non parla della selezione salvata nella memoria del browser, né del servizio che invierà le richieste. Tra i fornitori cita Google («solo con consenso») e Sanity: controllare che valga per questo sito | Informativa privacy |
| Informativa privacy, paragrafo 10: l'elenco dei diritti è un unico paragrafo con i trattini, come nell'originale. Non è stato riformattato | Informativa privacy |
| Condizioni: tra gli usi di Connessione 5G c'è il backup, mentre il sito ha due servizi distinti. Da controllare anche CG-NAT, IP statico pubblico, APN privato con VPN, il traffico extra a 3 €/GB + IVA con blocco solo su richiesta scritta, che il riassunto dei documenti omette | documenti |
| Manca la risposta sulla durata del contratto | Servizi, Documenti |
| I tre vincoli di «Prima della consegna» nella pagina Servizi riassumono le condizioni: confrontarli con il testo integrale | Servizi |

## Configuratore

| Punto | Chi chiude |
|---|---|
| **Percorso «da zero»: con i dati di oggi non propone nessun servizio.** Un servizio si offre su una riga generica solo se è compatibile con tutti i modelli possibili. Telecamere, access point e lettore non hanno servizi; fra sensori e localizzatori ne ha uno solo su 8; fra i 16 router e gateway, MikroTik wAP LR8G e UniFi SuperLink Gateway non ne hanno nessuno. Per far comparire servizi: confermare compatibilità mancanti, oppure dividere la famiglia o togliere modelli in `content/configuratore.json` | titolare |
| **Servizi che il progetto vuole già spuntati restano senza spunta** perché la compatibilità è solo dedotta: Connettività IoT e VPN gestita in Celle frigo e in Macchinari e impianti, IP statico in Cantieri. La Connettività IoT non è confermata per nessun prodotto (15 compatibilità dedotte, 1 da verificare): per questo anche «Usa questa stima» non la spunta mai. Basta cambiare l'esito nei file dei prodotti dopo la conferma | titolare |
| Zone della pianta: esistono solo per Celle frigo. Il progetto prevede la pianta anche per Cantieri, Punti vendita, Controllo accessi, Parcheggi e Rifugi, ma le zone non sono definite: lì la pianta non compare | titolare, Ruggi |
| Quante unità per riga: ogni riga ha «una per unità» oppure «una», modificabile. Non ci sono regole di dimensionamento (quante telecamere per registratore, quanti sensori per gateway, quanti router per cantiere). In Rifugi anche i router seguono il numero delle strutture | titolare |
| Mezzi e furgoni e Chi lavora da solo non compongono una soluzione: entra una sola voce da valutare, senza la quantità indicata. Il commerciale non sa quanti mezzi o persone sono | titolare, Ruggi |
| Regola «più di un apparato, conviene il pool condiviso» (fino a 1 TB): per due router di backup suggerisce un pool. Il progetto la dà da verificare, il lotto 4 la riporta fra i contenuti confermati. Sta in un solo punto, `convienePool` in `lib/configuratore/calcolatore.ts` | titolare |
| Traffico oltre soglia: il vecchio sito scriveva «3 € per GB, mai bloccato». Non riportato | titolare |
| «Monitoraggio della linea incluso nel servizio»: da confermare per tutte le linee | titolare |
| Casi d'uso, voci non a catalogo per caso e funzioni con una risposta unica a catalogo: da confermare | titolare |
| Le cinque famiglie del percorso «da zero» non sono nominate nei disegni: nomi dal lotto 3, candidati scelti da me | Ruggi |
| Punti vendita: il testo del caso dice «con telecamere facoltative», ma la soluzione non le propone: non ci sono né un comando né un testo per aggiungerle | Ruggi, titolare |
| L'esempio della Famiglia Cooperativa usa Backup 5G e IP statico; il caso Punti vendita, da cui parte il pulsante, spunta Backup 5G e DNS protetto | Ruggi, titolare |
| Celle frigo propone i sensori UniFi come risposta unica (è l'esempio del progetto), ma lo stesso progetto cita anche i sensori MikroTik fra i candidati e a catalogo ce ne sono. Se vanno bene anche quelli, la risposta non è unica e la riga dovrebbe diventare generica | titolare |
| Sulle righe generiche restano solo gli avvisi comuni a tutti i modelli. Router o gateway insieme perdono «serve una linea»; sensori e localizzatori perdono l'avviso sui documenti per il personale | titolare, consulente |

## Controlli tecnici ancora da fare

| Punto | Quando |
|---|---|
| 102 righe di specifiche restano nascoste, in 25 schede (confermato da Ruggi, 27/11). L'elenco è in `SPECIFICHE-DA-RIVEDERE.csv`. Per mostrarne una: ripulire il valore nel file del prodotto | quando Ruggi o il titolare compilano l'elenco |
| Alcune specifiche usano unità o sigle in inglese (per esempio «ft», «lb», «MbE» in G6 Bullet). Non è stato fatto un controllo di tutte le 57 schede sulla lingua | prima della consegna |
| **Le conferme «Abbiamo ricevuto la selezione» e «Abbiamo ricevuto il messaggio» non sono vere nella versione di prova.** Sono i testi approvati, mostrati insieme all'avviso di prova. Valgono solo dopo un invio riuscito | collegamento dell'invio |
| L'invio vero richiede codice sul server: con `output: "export"` non è possibile. Segnalato, non risolto | prima della consegna |
| Il messaggio «Invio non riuscito. Riprova tra poco: i dati inseriti restano nel modulo.» non è nel sito: senza invio non può comparire. Va aggiunto con l'invio, verificando che i dati restino nel modulo | collegamento dell'invio |
| Codice fiscale: l'etichetta dice «(facoltativo)», ma diventa necessario se la partita IVA è vuota. Il controllo guarda solo la lunghezza (11 cifre o 16 caratteri), non la correttezza. Lo stesso vale per la partita IVA | commerciale, collegamento dell'invio |
| Il link e il QR del documento puntano all'indirizzo da cui lo si scarica. Creati in locale (`localhost`) non funzionano da un telefono o da un altro computer | pubblicazione |
| Vista Cybersecurity: titolo, testo e descrizione non esistono nei contenuti. Oggi non ci sono prodotti, quindi la vista non viene creata | quando arriva il primo prodotto |
| Guida IP statico: le sigle PAP, CHAP e L2TP non sono sciolte. Il lotto 3 lo chiede, ma il suo testo non le scioglie e non ho scritto le definizioni | quando si rivede il testo |
| Il PDF non ha la struttura per i lettori di schermo («PDF con tag»): il testo si seleziona, ma titoli e tabella non sono marcati. La stessa selezione resta leggibile nella pagina. Per un PDF accessibile serve un altro strumento | prima della consegna, se il documento va a enti pubblici |
| Download del PDF provato solo con Chrome headless su Linux. **Non verificato su iPhone, Safari e Firefox** | prima della consegna |
| Prova sul Mac, su Safari e Firefox, con un lettore di schermo, su telefoni veri e con una stampa su carta: **non eseguite** | prima della consegna |
