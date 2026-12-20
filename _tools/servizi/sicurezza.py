# Pagina /sicurezza/ — testi dalla pagina pubblicata su main (06/12/2026).
P = lambda k: f'/img/prodotti/{k}.webp'
FOTO = __import__('runpy').run_path(__file__.rsplit('/', 1)[0] + '/_foto.py')['F']
PAGINA = {
 'acc': '#c9d7ff',
 'chip': 'Sicurezza · IoT · persone',
 'h1': 'Sensori di sicurezza IoT. <span class="me">Proteggono le cose e le persone.</span>',
 'lead': 'Linee su APN dedicato, telecamere che danno l’allarme, sensori mai aperti su internet e un allarme per chi lavora da solo, se cade o chiede aiuto. Tutto configurato e controllato da noi.',
 'fisa': [
  {'t': 'Mai aperto su internet', 'd': 'Linee su APN dedicato o in VPN gestita da noi, con DNS protetto su ogni apparato.', 'img': P('teltonika-rutx50'), 'rgb': '201 215 255'},
  {'t': 'Telecamere che avvisano', 'd': 'Riconoscono persone e veicoli e danno l’allarme se qualcuno entra dove non deve.', 'img': P('unifi-ai-pro'), 'rgb': '255 151 153'},
  {'t': 'Uomo a terra e SOS', 'd': 'Un localizzatore piccolo come un badge: rileva caduta e immobilità e invia la posizione con l’allarme.', 'img': P('teltonika-gh5200')},
  {'t': 'Tutto nel portale', 'd': 'Chi ha il dispositivo acceso, la batteria, l’ultimo allarme e i consumi di ogni linea.', 'img': '/img/portale/portale-linee.webp', 'rgb': '243 255 20'}],
 'loghi': ['APN DEDICATO', 'VPN GESTITA', 'DNS PROTETTO', 'TELECAMERE AI', 'UOMO A TERRA', 'D.LGS. 81/08'],
 'lista': {'tit': 'Nessun sensore aperto su internet.', 'sotto': 'Gli attacchi di ottobre e novembre 2026 alle celle frigo dei supermercati sono passati da controller raggiungibili da internet. Noi facciamo il contrario.',
  'voci': [('IoT in rete privata', 'O in VPN gestita da noi: da internet non si raggiunge.'),
           ('DNS protetto', 'Su ogni apparato, contro malware e phishing.'),
           ('Password e aggiornamenti', 'Configurazione, password e firmware li teniamo noi.'),
           ('Avvisi', 'Se un apparato tace o un valore esce dai limiti, lo sai.')]},
 'grafico': {'chip': 'L’IoT sicuro', 'tit': 'Un IoT non controllato è una <span class="me">porta aperta.</span>', 'p': 'A ottobre 2026, in Francia, i controller delle celle frigorifere di centinaia di supermercati sono stati manomessi da internet. Il 2 novembre una seconda ondata ha colpito anche l’Italia. Da noi ogni apparato vive in una rete privata e lo seguiamo noi. <span style="font-size:13px;color:#8c8c8c">Fonti: CERT-FR, ICT Security Magazine, Il Post (ottobre e novembre 2026).</span>', 'cta': 'Proteggi la tua sede', 'href': '/configuratore/',
  'term': ['<span class="c">$ controllo sede</span> <span class="g"># esempio</span>', 'apparati esposti su internet ... 0', 'DNS protetto .................. attivo', 'password e firmware ........... gestiti da noi', 'allarmi ....................... 0', '<span class="c">→ È tutto a posto.</span>']},
 'linguette': {'nobx': 1, 'chip': 'Per chi è', 'tit': 'Lavori dove nessuno ti vede.', 'sotto': 'Un allarme che parte anche se non puoi chiamare.', 'voci': [
  {'nome': 'In quota', 'chip': 'Tecnici in quota', 'h': 'Impianti di risalita, ripetitori, antenne.', 'p': 'Se cadi o resti fermo, l’allarme parte da solo con la tua posizione.', 'img': FOTO('soli'), 'bh': 'Uomo a terra', 'bp': 'Rileva caduta e immobilità.'},
  {'nome': 'Impianti', 'chip': 'Manutentori', 'h': 'Centraline idroelettriche, acquedotti, cabine.', 'p': 'Chi lavora da solo negli impianti ha sempre un modo per chiamare aiuto.', 'img': FOTO('impianti'), 'bh': 'Pulsante SOS', 'bp': 'Anche se non puoi telefonare.'},
  {'nome': 'Bosco', 'chip': 'Lavori forestali', 'h': 'Boschi, sentieri, strade di montagna.', 'p': 'Dove non c’è copertura mobile valutiamo con te soluzioni satellitari. La copertura si verifica sempre prima, sul posto.', 'img': FOTO('bosco'), 'bh': 'Copertura verificata', 'bp': 'Prima, sul posto.'},
  {'nome': 'Cantieri', 'chip': 'Cantieri', 'h': 'Chi resta per ultimo o lavora in zone isolate.', 'p': 'L’allarme arriva ai numeri che decidi tu: responsabile, colleghi, vigilanza.', 'img': FOTO('cantieri'), 'bh': 'Avviso ai reperibili', 'bp': 'Chiamata e messaggio.'},
  {'nome': 'Notte', 'chip': 'Magazzini e turni di notte', 'h': 'Celle frigo, piazzali, capannoni vuoti.', 'p': 'Chi fa il turno da solo non resta mai senza aiuto.', 'img': FOTO('freddo'), 'bh': 'Tutto registrato', 'bp': 'Nel portale resta chi ha risposto e quando.'},
  {'nome': 'Autisti', 'chip': 'Autisti e consegne', 'h': 'Soste, carico e scarico lontano dal mezzo.', 'p': 'Il dispositivo segue la persona, non il furgone.', 'img': FOTO('flotte'), 'bh': 'Posizione solo con l’allarme', 'bp': 'Se lo scegli.'}]},
 'metodo': {'chip': 'Come funziona un allarme', 'tit': 'Dalla caduta alla chiamata, in pochi secondi.', 'passi': [
  ('1', 'Caduta o SOS', 'Il dispositivo rileva la caduta, l’immobilità o il pulsante premuto.'),
  ('2', 'Allarme con posizione', 'Parte via rete mobile con la posizione e il nome della persona.'),
  ('3', 'Avviso ai reperibili', 'Chiamata e messaggio ai numeri che hai scelto.'),
  ('4', 'Tutto registrato', 'Nel portale resta chi ha risposto e quando.')]},
 'righe': {'chip': 'In regola', 'tit': 'Sicurezza e privacy dei lavoratori, insieme.', 'fin': 'Proteggi la tua squadra', 'cta': 'Progetta la tua soluzione', 'href': '/configuratore/',
  'righe': [('D.Lgs. 81/08', 'Chiede di valutare tutti i rischi, anche quelli di chi lavora da solo: il dispositivo uomo a terra è una delle misure più usate.'),
            ('Soccorrere, non controllare', 'La posizione si usa per soccorrere. Per i dipendenti serve l’accordo sindacale o l’autorizzazione dell’Ispettorato (art. 4 Statuto dei lavoratori).'),
            ('Impostazioni pronte', 'Ti diamo informativa e impostazioni già pronte: posizione inviata solo con l’allarme, se lo scegli.')]},
 'palco': {'aria': 'Un solo portale', 'pos': '80% 40%', 'passi': [
  {'nome': 'Vedi', 'min': '/img/portale/portale-linee.webp', 'scr': '/img/portale/portale-linee.webp', 'alt': 'Il portale AlpStore', 'chip': 'Un solo portale', 'h': 'Persone, sensori e connettività nella stessa schermata.', 'p': 'Chi ha il dispositivo acceso, la batteria, l’ultimo allarme e i consumi di ogni linea.'},
  {'nome': 'Ti avvisiamo', 'min': '/img/portale/portale-linea.webp', 'scr': '/img/portale/portale-linea.webp', 'alt': 'Il dettaglio di una linea nel portale', 'chip': 'Avvisi', 'h': 'Se un apparato tace, lo sai.', 'p': 'Avviso se un apparato non trasmette o un valore esce dai limiti.'},
  {'nome': 'Ci pensiamo noi', 'min': '/img/alpstore-router-5g-sim-montagna.jpg', 'img': '/img/alpstore-router-5g-sim-montagna.jpg', 'alt': 'Router AlpStore in montagna', 'chip': 'Gestito', 'h': 'Ne serve un altro? Arriva già configurato.', 'p': 'Password, aggiornamenti e configurazione li teniamo noi.'}]},
 'coppia': [
  {'img': '/img/prodotti/unifi-g6-turret.webp', 'alt': 'Telecamera UniFi da esterno', 'ct': 1, 'c': '#ff9799', 't': 'Telecamere che danno l’allarme', 'd': 'Distinguono persone, veicoli, pacchi e animali: avvisano se qualcuno supera un cancello o entra in un’area chiusa fuori orario. Solo allarmi veri, e le registrazioni restano in sede. <a href="/videosorveglianza/">Videosorveglianza →</a>'},
  {'img': '/img/prodotti/teltonika-trb500.webp', 'alt': 'Gateway IoT Teltonika TRB500', 'ct': 1, 'c': '#c9d7ff', 't': 'Linee su APN dedicato', 'd': 'Tutte le linee Alps IoT usano il nostro APN dedicato: non passano dall’ingresso pubblico degli operatori e da internet non si raggiungono. Per i grandi progetti creiamo un APN dedicato solo alla tua azienda. <a href="/iot/">Alps IoT →</a>'}],
 'confronto': {'chip': 'Il nostro metodo', 'tit': 'Sicurezza costruita dall’inizio.', 'sotto': 'Sensori, telecamere e router: come li colleghiamo noi, e come succede spesso.', 'noi': 'Con AlpStore', 'loro': 'Fai da te',
  'righe': [('Linea', 'APN dedicato, fuori da internet', 'Ingresso pubblico dell’operatore'),
            ('Accesso da remoto', 'VPN gestita da noi', 'Porte aperte su internet'),
            ('DNS', 'DNS protetto su ogni apparato', 'Nessun filtro'),
            ('Password e firmware', 'Gestiti e aggiornati da noi', 'Quelli di fabbrica'),
            ('Telecamere', 'Allarmi solo veri, registrazioni in sede', 'Notifiche per foglie e ombre'),
            ('Controllo', 'Monitoraggio continuo', 'Te ne accorgi quando si ferma')]},
 'finali': [
  {'chip': 'DNS protetto', 'h': 'Proteggi ogni apparato.', 'p': 'Malware e phishing bloccati, da 2 € al mese per linea o dispositivo. Prova gratis 15 giorni.', 'cta': 'Progetta la tua soluzione', 'href': '/configuratore/'},
  {'chip': 'Squadra', 'h': 'Proteggi chi lavora da solo.', 'p': 'Ti aiutiamo a scegliere il dispositivo, le regole d’allarme e i documenti per i lavoratori.', 'cta': 'Proteggi la tua squadra', 'href': '/configuratore/'}],
}
