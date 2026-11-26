---
titolo: IP statico: come configurarlo sul router
categoria: guide
ambito: iot
data: 26/11/2026
estratto: Come configurare l'IP statico su router Teltonika e MikroTik: i dati da avere, le impostazioni e le regole di protezione prima di aprire una porta.
introduzione: Con l'IP statico un impianto si raggiunge da internet all'indirizzo che non cambia: per la VPN di un fornitore, un controllore industriale (PLC) o una telecamera. La guida serve a chi installa il router.
copertina: nessuna
titoloPagina: IP statico: guida alla configurazione del router · AlpStore
descrizionePagina: Come configurare l'IP statico su router Teltonika e MikroTik: dati da avere, impostazioni e regole di protezione prima di aprire una porta.
collegati:
- prodotto: teltonika-rutx50
- prodotto: teltonika-rutm50
- prodotto: mikrotik-chateau-5g-r17-ax
---

## Due modi di averlo

Con la Connettività IoT l'IP statico è sulla linea: il router si collega a un punto di accesso dedicato (APN) con nome utente e password. La rete assegna lo stesso indirizzo pubblico a ogni connessione. Con una linea 5G il router apre una VPN L2TP verso un server di KonnectAlps e l'IP statico arriva dentro quel collegamento.

Nel portale si vedono i consumi di ogni linea IoT, con l'avviso all'80% del piano. Sulla linea 5G si vede che la linea è attiva e non c'è un piano a volume da controllare.

## I dati da avere

Per la linea IoT servono il nome dell'APN, il nome utente, la password e il tipo di autenticazione (PAP o CHAP). Per la linea 5G servono l'APN della rete, l'indirizzo del server VPN, il nome utente e la password del collegamento L2TP. I dati si consegnano insieme alla linea, in modo riservato: non vanno inviati via email né scritti su etichette.

Le linee possono essere di operatori diversi: valgono i parametri indicati per la propria linea.

## Router Teltonika

| Linea IoT | |
| --- | --- |
| Percorso | Network → Mobile → General |
| APN | quello indicato per la linea |
| Autenticazione | PAP o CHAP, utente e password |
| Verifica | Status → Network → Mobile |

| Linea 5G | |
| --- | --- |
| Percorso | Services → VPN → L2TP |
| Client | server, utente e password |
| Rotta | predefinita attiva nel collegamento |
| Verifica | con il client connesso, l'IP è quello L2TP |

## Router MikroTik

| Linea IoT | |
| --- | --- |
| Interfaccia | interface lte, profilo APN dedicato |
| Autenticazione | chap, utente e password della linea |

| Linea 5G | |
| --- | --- |
| Client VPN | interface l2tp-client verso il server |
| Rotta | server VPN via rete mobile |

## Proteggere l'accesso

Un IP pubblico va protetto. Lasciare aperte da internet solo le porte che servono, verso un solo apparato; le porte di gestione del router (WinBox, SSH, Telnet, pagina web) non vanno mai aperte. Se possibile, limitare l'accesso agli indirizzi del proprio fornitore o usare una VPN, e tenere aggiornati router e apparati.

Il router può arrivare già configurato, protetto e nel monitoraggio: basta aggiungere il servizio IP statico alla selezione.
