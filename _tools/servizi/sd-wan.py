# Pagina /sd-wan/ — testi e prezzi dalla pagina pubblicata su main (06/12/2026).
P = lambda k: f'/img/prodotti/{k}.webp'
FOTO = __import__('runpy').run_path(__file__.rsplit('/', 1)[0] + '/_foto.py')['F']
PAGINA = {
 'acc': '#90fd94',
 'chip': 'SD-WAN · bonding · continuità',
 'h1': 'SD-WAN e bonding. <span class="me">Più linee, una connessione sola.</span>',
 'lead': 'Uniamo 5G, 4G e satellite, anche di operatori diversi, e li affianchiamo alla linea che hai già. Se una si ferma, passi sull’altra con lo stesso indirizzo IP. Con il bonding le linee lavorano insieme. Configuriamo e seguiamo tutto noi.',
 'fisa': [
  {'t': 'Failover', 'd': 'Se la linea principale cade, il traffico passa sull’altra in pochi secondi. 19 € al mese per sede.', 'img': P('teltonika-rutx50'), 'rgb': '144 253 148'},
  {'t': 'Bonding', 'd': 'Le linee lavorano insieme: la banda si somma e, se una si ferma, chiamate e VPN continuano sull’altra.', 'img': P('teltonika-rutm50')},
  {'t': 'Multisede', 'd': 'Sedi collegate in rete privata cifrata, con un IP statico unico che non cambia.', 'img': P('mikrotik-atl-5g-r16'), 'rgb': '201 215 255'},
  {'t': 'Nel monitoraggio', 'd': 'Stato, consumi e cambi di linea di ogni sede, nel portale.', 'img': '/img/portale/portale-linee.webp', 'rgb': '243 255 20'}],
 'loghi': ['FIBRA', 'FWA', '5G', 'SATELLITE', 'TELTONIKA WANPLEX', 'MIKROTIK', 'FAILOVER', 'BONDING'],
 'lista': {'tit': 'Due modi, scelti in base alla sede.', 'sotto': 'Router e linee li prepariamo noi.',
  'voci': [('Bonding nel cloud Teltonika (WANplex)', 'Sui router Teltonika compatibili attiviamo WANplex dal sistema di gestione remota (RMS): le linee vengono unite pacchetto per pacchetto, senza apparati in più in sede. Linee 4G/5G, fisse e satellite insieme; failover senza far cadere VPN e videochiamate; attivazione da remoto. Ideale per una o poche sedi, cantieri e mezzi.'),
           ('SD-WAN con il nostro concentratore', 'Il router in sede porta le linee, cifrate, alla nostra centrale. Da lì escono su internet con un indirizzo che non cambia, qualunque linea stia lavorando. Anche più sedi possono uscire con lo stesso IP. Hai un progetto su fibra e linee dedicate? Lo segue <a href="https://konnectalps.it/connettivita-avanzata">KonnectAlps</a>.')]},
 'palco': {'aria': 'Come seguiamo le tue linee', 'pos': '80% 40%', 'passi': [
  {'nome': 'Vedi', 'min': '/img/portale/portale-linee.webp', 'scr': '/img/portale/portale-linee.webp', 'alt': 'Il portale AlpStore con l’elenco delle linee', 'chip': 'Il portale', 'h': 'Ogni linea di ogni sede.', 'p': 'Stato, consumi e cambi di linea li vedi dalla console.'},
  {'nome': 'Ti avvisiamo', 'min': '/img/portale/portale-linea.webp', 'scr': '/img/portale/portale-linea.webp', 'alt': 'Il dettaglio di una linea nel portale', 'chip': 'Avvisi', 'h': 'Avvisi e storico dei cambi di linea.', 'p': 'Sai quando una linea è caduta, per quanto, e quale ha lavorato al suo posto.'},
  {'nome': 'Ci pensiamo noi', 'min': '/img/alpstore-router-5g-sim-montagna.jpg', 'img': '/img/alpstore-router-5g-sim-montagna.jpg', 'alt': 'Router AlpStore in montagna', 'chip': 'Gestito', 'h': 'Arriva configurato e provato.', 'p': 'In sede basta collegarlo. Il monitoraggio è compreso.'}]},
 'righe': {'chip': 'Perché farlo', 'tit': 'La sede continua a lavorare.', 'fin': 'Raccontaci le tue sedi', 'cta': 'Progetta la tua soluzione', 'href': '/configuratore/',
  'righe': [('Linee di operatori diversi', 'Fibra, FWA, 5G o satellite: se si ferma un operatore, lavora l’altro.'),
            ('Le linee che hai già', 'L’SD-WAN lavora sopra le linee che ci sono. Aggiungiamo solo quello che manca, per esempio una linea 5G come seconda connessione.'),
            ('Voce e casse prima di tutto', 'Priorità a chiamate e pagamenti sul traffico normale.'),
            ('Un IP che non cambia', 'Con il concentratore l’IP statico resta lo stesso, qualunque linea stia lavorando.')]},
 'prezzi': {'chip': 'Prezzi', 'tit': 'Quanto costa.', 'sotto': 'Monitoraggio h24 compreso. Router e linee a parte, in vendita o a noleggio.', 'voci': [
  ('SD-WAN Failover', '19 €', 'al mese per sede', 'Attivazione 99 €. Cambio linea automatico in pochi secondi, due o più linee anche di operatori diversi, avvisi e storico dei cambi di linea.'),
  ('SD-WAN Bonding', 'Su progetto', '', 'In base a sedi, linee e banda. Linee sommate: se una si ferma, il lavoro continua sull’altra. Con Teltonika WANplex o con la nostra centrale.'),
  ('SD-WAN Multisede', 'Su progetto', '', 'In base a sedi, linee e banda. IP statico unico, sedi in rete privata cifrata, priorità a voce e casse.')]},
 'linguette': {'chip': 'Per chi è', 'tit': 'Una soluzione per ogni sede.', 'voci': [
  {'nome': 'Negozi', 'chip': 'Catene di negozi', 'h': 'Casse sempre aperte.', 'p': 'Priorità a casse e pagamenti, e tutte le sedi in un’unica rete privata.', 'img': '/img/foto/armadio-rete-negozio.webp', 'bh': 'Caso studio', 'bp': '<a href="/casi-studio/famiglie-cooperative-backup-5g/">Famiglia Cooperativa Perginese</a>.'},
  {'nome': 'Uffici', 'chip': 'Uffici', 'h': 'Chiamate e VPN che continuano.', 'p': 'Con il bonding le linee si sommano: se una si ferma, la videochiamata continua sull’altra.', 'img': FOTO('uffici'), 'bh': 'Bonding', 'bp': 'Su progetto, in base alle linee.'},
  {'nome': 'Hotel', 'chip': 'Hotel', 'h': 'Ospiti e reception sempre online.', 'p': 'Più linee insieme e un IP statico unico per centralino, telecamere e accessi da remoto.', 'img': FOTO('hotel'), 'bh': 'Multisede', 'bp': 'IP statico unico che non cambia.'},
  {'nome': 'Cantieri', 'chip': 'Cantieri e mezzi', 'h': 'Linee mobili e satellite insieme.', 'p': 'Con WANplex attivato da remoto, senza apparati in più in sede.', 'img': FOTO('cantieri'), 'bh': 'Teltonika WANplex', 'bp': 'Attivazione da remoto.'}]},
 'confronto': {'chip': 'Confronto diretto', 'tit': 'Più linee contro una linea sola.', 'sotto': 'Cosa cambia per la sede quando la linea si ferma.', 'noi': 'SD-WAN Bonding', 'loro': 'Una linea sola',
  'righe': [('Se cade una linea', 'Il lavoro continua sull’altra', 'La sede si ferma'), ('Banda', 'Le linee si sommano', 'Quella di una linea'), ('IP statico', 'Unico, non cambia', 'Legato alla linea'), ('Operatori', 'Anche diversi', 'Uno solo'), ('Monitoraggio', 'H24 compreso', 'Non sempre')]},
 'metodo': {'chip': 'Come lavoriamo', 'tit': 'Dalle linee che hai alla sede che non si ferma.', 'passi': [
  ('1', 'Analisi', 'Guardiamo le linee della sede e la copertura 4G/5G, e proponiamo la seconda linea se manca.'),
  ('2', 'Configurazione', 'Il router arriva configurato e provato: in sede basta collegarlo.'),
  ('3', 'Monitoraggio', 'Ogni linea è nel monitoraggio h24: stato, consumi e cambi di linea dalla console.')]},
 'domande': {'tit': 'Domande frequenti.', 'voci': [
  ('Che differenza c’è tra failover e bonding?', 'Con il failover, se la linea principale cade il traffico passa sull’altra in pochi secondi. Con il bonding le linee lavorano insieme: la banda si somma e, se una si ferma, chiamate e VPN continuano sull’altra.'),
  ('Serve cambiare le linee che ho già?', 'No. L’SD-WAN lavora sopra le linee che ci sono: fibra, FWA, 5G o satellite, anche di operatori diversi. Aggiungiamo solo quello che manca, per esempio una linea 5G come seconda connessione.'),
  ('Quanto costa?', 'Il failover costa 19 € al mese per sede, con il monitoraggio compreso. Bonding e multisede li prezziamo su progetto, in base a sedi, linee e banda. Router e linee a parte, in vendita o a noleggio.')]},
 'finali': [
  {'chip': 'Seconda linea', 'h': 'Ti manca la seconda linea?', 'p': 'La <a href="/5g/">Connessione 5G</a> è la seconda linea più semplice: entra da sola quando la fibra si ferma.', 'cta': 'Vedi il 5G', 'href': '/5g/'},
  {'chip': 'Progetto', 'h': 'Raccontaci le tue sedi.', 'p': 'Quante sedi, che linee ci sono e cosa non deve fermarsi: ti mandiamo il progetto.', 'cta': 'Progetta la tua soluzione', 'href': '/configuratore/'}],
}
