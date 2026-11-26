# Da verificare

Punti aperti che il sito non può risolvere da solo. Aggiornato alla fase 1.

## Decide Ruggi

| Punto | Dove |
|---|---|
| Nero prevalente con pause bianche: approvare o tornare al bianco. Prima va provato con foto vere (fondo bianco e fondo trasparente) | tutto il sito |
| Il testo approvato «La selezione non è un carrello…» contiene «carrello», parola vietata dalla guida di voce. Lasciato com'è | Home, passo 2; più avanti anche Selezione |
| Canoni: la mappatura dei wireframe vuole la somma «a partire da», i testi più recenti scrivono solo l'importo. Il sito mostra «da 9 €», perché è una somma di prezzi minimi | pannello della selezione |
| Avviso documenti per le telecamere: usata la versione lunga. Esiste una versione più breve, senza «dell'Ispettorato del lavoro», non dichiarata come sostitutiva | schede delle telecamere |
| Il link «Come ottenere i modelli» è omesso: il disegno non lo prevede e la disponibilità dei modelli non è confermata | schede delle telecamere |
| «Ordine» come titolo di gruppo e «codice d'ordine» nelle specifiche usano una parola da evitare. Sono dati tecnici, non modificati | schede RUT276 e RUTC50 |
| Il registro scrive «Zte MC889», mentre il filtro mostra la marca «ZTE» | catalogo, scheda |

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
| Recapiti da pubblicare | piè di pagina |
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
| Condizioni di connettività valide solo con partita IVA, mentre il modulo accetta anche enti con il solo codice fiscale | modulo (fase 2) |
| L'informativa privacy parla di cookie, statistiche Google e Sanity, ma non della memoria del browser né della posta | privacy (fase 3) |
| Condizioni: tra gli usi di Connessione 5G c'è il backup, mentre il sito ha due servizi distinti. Da controllare anche CG-NAT, IP statico pubblico, APN privato con VPN, il traffico extra a 3 €/GB + IVA con blocco solo su richiesta scritta, che il riassunto dei documenti omette | documenti (fase 3) |
| Manca la risposta sulla durata del contratto | servizi, documenti |

## Controlli tecnici ancora da fare

| Punto | Quando |
|---|---|
| Le righe di specifiche che citavano ancora la fonte sono nascoste (95), insieme a 7 valori incerti | revisione in fase 2 |
| Alcune specifiche sono in parte in inglese, per esempio G6 Bullet | fase 2 |
| Regola «più apparati, pool di traffico» (fino a 1 TB) | configuratore, fase 4 |
| Tono e affermazioni assolute nei vecchi articoli | fase 3 |
| Prova sul Mac, su Safari e Firefox, con un lettore di schermo e su telefoni veri: **non eseguite** | prima della consegna |
