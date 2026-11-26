# Da verificare

Punti aperti che il sito non può risolvere da solo. Aggiornato alla fase 2.

## Decide Ruggi

| Punto | Dove |
|---|---|
| Nero prevalente con pause bianche: approvare o tornare al bianco. Prima va provato con foto vere (fondo bianco e fondo trasparente) | tutto il sito |
| Il testo approvato «La selezione non è un carrello…» contiene «carrello», parola vietata dalla guida di voce. Lasciato com'è | Home, passo 2; e sotto il titolo di Selezione e richiesta |
| Canoni: la mappatura dei wireframe vuole la somma «a partire da», i testi più recenti scrivono solo l'importo. Il sito mostra «da 9 €», perché è una somma di prezzi minimi | pannello della selezione |
| Avviso documenti per le telecamere: usata la versione lunga. Esiste una versione più breve, senza «dell'Ispettorato del lavoro», non dichiarata come sostitutiva | schede delle telecamere |
| Il link «Come ottenere i modelli» è omesso: il disegno non lo prevede e la disponibilità dei modelli non è confermata | schede delle telecamere |
| «Ordine» come titolo di gruppo e «codice d'ordine» nelle specifiche usano una parola da evitare. Sono dati tecnici, non modificati | schede RUT276 e RUTC50 |
| Il registro scrive «Zte MC889», mentre il filtro mostra la marca «ZTE» | catalogo, scheda |
| Nomi dei pulsanti: l'aggiornamento del 26/11 nella mappatura dice «Invia richiesta» e «Stampa il riepilogo»; testi, disegni e regola dell'etichetta unica dicono «Invia la richiesta» e «Scarica il documento». Il sito usa i secondi. «Scarica il documento» però apre la finestra di stampa: non scarica subito un file | Selezione, Richiesta inviata, Contatti |
| «Messaggio» è obbligatorio quando non c'è una selezione? Ora no: si può inviare il modulo di Contatti senza messaggio | Contatti |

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
| Recapiti da pubblicare. Il telefono ha il prefisso 0471 (Bolzano), la sede è a Trento: confermare il numero | piè di pagina, Contatti, documento stampato |
| Voce satellitare: nome, fornitore, apparato e canone. La riga è pronta nella selezione, ma nessuna pagina la aggiunge ancora: arriva con il configuratore | Selezione, configuratore (fase 4) |
| Se l'azienda assegna un numero di richiesta, va mostrato. Ora non c'è | Richiesta inviata, documento stampato |
| «Nei prossimi giorni lavorativi»: confermare i tempi di ricontatto | Selezione, Richiesta inviata, Contatti |
| Partita IVA come campo del modulo: ancora in sospeso | Selezione, Contatti |
| Diritti sulle immagini dei prodotti (ora segnaposto) e sull'uso dei marchi (ora solo testo) | tutto il sito |
| File ufficiale del logo AlpStore: ora è scritto in testo e l'icona della scheda del browser è vuota | testata, piè di pagina |
| Testo dell'avviso per controllo accessi e localizzatori: ora c'è un segnaposto | tre schede |
| Titolo breve («ruolo») per il titolo di pagina: presente solo per G6 Bullet e RUT276 | titoli delle schede |

## Consulente legale

| Punto | Dove |
|---|---|
| Testi su documenti, privacy dei lavoratori e Ispettorato | schede delle telecamere |
| Si può togliere l'avviso sui prodotti SuperLink? | schede SuperLink |
| L'IVA dei canoni non è dichiarata, ma la nota «IVA esclusa» sotto i subtotali può sembrare riferita anche a loro | pannello della selezione |
| Condizioni di connettività valide solo con partita IVA, mentre il modulo accetta anche enti con il solo codice fiscale | modulo di Selezione e di Contatti |
| L'informativa privacy parla di cookie, statistiche Google e Sanity, ma non della memoria del browser né della posta | privacy (fase 3) |
| Condizioni: tra gli usi di Connessione 5G c'è il backup, mentre il sito ha due servizi distinti. Da controllare anche CG-NAT, IP statico pubblico, APN privato con VPN, il traffico extra a 3 €/GB + IVA con blocco solo su richiesta scritta, che il riassunto dei documenti omette | documenti (fase 3) |
| Manca la risposta sulla durata del contratto | servizi, documenti |
| I tre vincoli di «Prima della consegna» nella pagina Servizi riassumono le condizioni: confrontarli con il testo integrale | Servizi |
| Il consenso rimanda all'informativa privacy, che per ora è una pagina in preparazione: il link arriva a un segnaposto fino alla fase 3 | modulo |

## Controlli tecnici ancora da fare

| Punto | Quando |
|---|---|
| 102 righe di specifiche sono nascoste, in 25 schede: 95 citano la fonte nel testo, 7 hanno un valore da confermare. L'elenco è in `SPECIFICHE-DA-RIVEDERE.csv`. Per 14 righe è già visibile un valore con la stessa voce. Per mostrare una riga: ripulire il valore nel file del prodotto e togliere `nascosta` e `motivoNascosta`. Non ho riscritto né riattivato nessun valore | quando Ruggi o il titolare compilano l'elenco |
| Alcune specifiche usano unità o sigle in inglese (per esempio «ft», «lb», «MbE» in G6 Bullet). Non è stato fatto un controllo di tutte le 57 schede sulla lingua | prima della consegna |
| **Le conferme «Abbiamo ricevuto la selezione» e «Abbiamo ricevuto il messaggio» non sono vere nella versione di prova.** Sono i testi approvati, mostrati insieme all'avviso di prova. Valgono solo dopo un invio riuscito | collegamento dell'invio |
| L'invio vero richiede codice sul server: con `output: "export"` non è possibile. Segnalato, non risolto | prima della consegna |
| Il messaggio «Invio non riuscito. Riprova tra poco: i dati inseriti restano nel modulo.» non è nel sito: senza invio non può comparire. Va aggiunto con l'invio, verificando che i dati restino nel modulo | collegamento dell'invio |
| Codice fiscale: l'etichetta dice «(facoltativo)», ma diventa necessario se la partita IVA è vuota. Il controllo guarda solo la lunghezza (11 cifre o 16 caratteri), non la correttezza. Lo stesso vale per la partita IVA | commerciale, collegamento dell'invio |
| Il link e il QR del documento puntano all'indirizzo da cui si stampa. Creati in locale (`localhost`) non funzionano da un telefono o da un altro computer | pubblicazione |
| Vista Cybersecurity: titolo, testo e descrizione non esistono nei contenuti. Oggi non ci sono prodotti, quindi la vista non viene creata | quando arriva il primo prodotto |
| Regola «più apparati, pool di traffico» (fino a 1 TB) | configuratore, fase 4 |
| Tono e affermazioni assolute nei vecchi articoli | fase 3 |
| Prova sul Mac, su Safari e Firefox, con un lettore di schermo, su telefoni veri e con la finestra di stampa di una stampante vera: **non eseguite** | prima della consegna |
