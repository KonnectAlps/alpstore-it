# Pagina /5g/ — testi e prezzi dalla pagina pubblicata su main (06/12/2026).
P = lambda k: f'/img/prodotti/{k}.webp'
ZTE = '/img/prodotti/zte-mc889-pro.webp'
FOTO = __import__('runpy').run_path(__file__.rsplit('/', 1)[0] + '/_foto.py')['F']
PAGINA = {
 'acc': '#faffa1',
 'chip': 'Connessione 5G · per aziende',
 'h1': 'Router 5G per aziende. <span class="me">Linea principale o di backup.</span>',
 'lead': 'Tanto traffico dove la fibra non arriva. Oppure una linea di riserva che parte da sola quando la fibra si ferma. Arriva in un router già configurato, protetto e seguito da noi. Senza vincolo di durata.',
 'fisa': [
  {'t': 'Linea principale', 'd': 'Dove la fibra non arriva: 300 GB, 500 GB o 1 TB al mese. Se superi il taglio si aggiungono 100 GB a 5 €, e ti avvisiamo prima.', 'img': ZTE, 'rgb': '243 255 20'},
  {'t': 'Backup automatico', 'd': 'Se la fibra si ferma, la sede passa sul 5G da sola e torna indietro quando la fibra riparte.', 'img': P('teltonika-rutx50')},
  {'t': 'Con o senza IP fisso', 'd': 'Senza IP fisso la sede non si raggiunge da internet. Con l’IP statico pubblico la trovi sempre allo stesso indirizzo: per VPN, PLC o centralini.', 'img': P('teltonika-rutm50'), 'rgb': '201 215 255'},
  {'t': 'Nel portale', 'd': 'Monitoraggio della linea e avvisi, con lo stato di ogni linea nel portale.', 'img': '/img/portale/portale-linee.webp', 'rgb': '248 56 255'}],
 'loghi': ['TELTONIKA', 'ZTE', 'GL.iNet', 'MIKROTIK', '5G', 'BACKUP', 'IP STATICO'],
 'lista': {'tit': 'Due modi di usare la linea.', 'sotto': 'Scegli in base a cosa devi raggiungere da fuori.',
  'voci': [('Senza IP fisso', 'L’indirizzo è condiviso dall’operatore (CGNAT) e da internet la sede non si raggiunge. Va bene per il backup, per navigare e per gli apparati che si collegano da soli, come le telecamere UniFi. È incluso nella linea.'),
           ('Con IP statico pubblico', 'La sede ha sempre lo stesso indirizzo, raggiungibile da internet: per la VPN di un fornitore, un PLC, un registratore o un centralino. Sul 5G l’IP statico arriva con un collegamento sicuro (VPN L2TP) verso la nostra centrale, configurato da noi sul router. 3 € al mese, configurazione 10 €. <a href="/ip-statico/">Come funziona</a>.'),
           ('Router a noleggio', 'Configurato e protetto prima della consegna: 5 € al mese più un’attivazione una tantum da 49 € per i router da interno e da 99 € per quelli da esterno.'),
           ('DNS protetto', 'Contro malware e phishing, da 2 € al mese, prova gratis 15 giorni.')]},
 'palco': {'aria': 'Come seguiamo la tua linea 5G', 'pos': '80% 40%', 'passi': [
  {'nome': 'Vedi', 'min': '/img/portale/portale-linee.webp', 'scr': '/img/portale/portale-linee.webp', 'alt': 'Il portale AlpStore con l’elenco delle linee', 'chip': 'Il portale', 'h': 'Ogni linea in una schermata.', 'p': 'Stato, consumi del mese e taglio di ogni linea, sede per sede.'},
  {'nome': 'Ti avvisiamo', 'min': '/img/portale/portale-linea.webp', 'scr': '/img/portale/portale-linea.webp', 'alt': 'Il dettaglio di una linea nel portale', 'chip': 'Avvisi', 'h': 'Prima del limite, lo sai.', 'p': 'Ti avvisiamo prima di arrivare al taglio. Oltre il taglio si aggiungono in automatico 100 GB a 5 €: la linea non si ferma.'},
  {'nome': 'Ci pensiamo noi', 'min': '/img/alpstore-router-5g-sim-montagna.jpg', 'img': '/img/alpstore-router-5g-sim-montagna.jpg', 'alt': 'Router 5G AlpStore installato in montagna', 'chip': 'Gestita', 'h': 'Router configurato e protetto da noi.', 'p': 'Linee testate sui nostri apparati, che passano da un operatore autorizzato. Password e aggiornamenti li gestiamo noi.'}]},
 'righe': {'chip': 'Cosa c’è dentro', 'tit': 'Non è solo una linea 5G.', 'fin': 'Quante sedi o mezzi devi collegare?', 'cta': 'Progetta la tua soluzione', 'href': '/configuratore/',
  'righe': [('Router configurato e protetto', 'Prima della consegna, a noleggio: 5 € al mese più un’attivazione una tantum da 49 € per i router da interno e da 99 € per quelli da esterno.'),
            ('Backup automatico', 'Se la fibra si ferma, la sede passa sul 5G da sola e torna indietro quando la fibra riparte.'),
            ('Monitoraggio e avvisi', 'Lo stato della linea nel portale e l’avviso prima del limite.'),
            ('Linee testate', 'Provate sui nostri apparati, passano da un operatore autorizzato.')]},
 'prezzi': {'chip': 'Le linee', 'tit': 'Tre tagli, nessun vincolo.', 'sotto': 'Configurazione 19 €. Oltre il taglio si aggiungono in automatico 100 GB a 5 € (oppure 300 GB a 10 € o 500 GB a 15 €). Il blocco al limite solo se lo chiedi per iscritto.', 'voci': [
  ('300 GB', '19,90 €', 'al mese', 'Per backup, negozi e piccoli uffici.'),
  ('500 GB', '22,90 €', 'al mese', 'Per sedi con traffico costante.'),
  ('1 TB', '26,90 €', 'al mese', 'Per linea principale, cantieri e telecamere.')]},
 'giostra': {'chip': 'In numeri', 'tit': 'La linea, misurata nei dettagli.', 'schede': [
  {'w': 100, 'tit': 'Blocchi a fine traffico', 'num': '0', 'd': 'Oltre il taglio si aggiungono 100 GB a 5 €, e ti avvisiamo prima.'},
  {'w': 60, 'tit': 'Configurazione', 'num': '19 €', 'd': 'Una volta sola, per ogni linea.'},
  {'w': 40, 'tit': 'IP statico', 'num': '3 €', 'd': 'Al mese, con collegamento sicuro VPN L2TP verso la nostra centrale.'},
  {'w': 50, 'tit': 'Offerta', 'num': '48 h', 'd': 'Da 1 a centinaia di linee: per i progetti grandi l’offerta arriva entro 48 ore lavorative.'}]},
 'linguette': {'chip': 'Per chi è', 'tit': 'Una linea per ogni sede.', 'voci': [
  {'nome': 'Backup', 'chip': 'Linea di riserva', 'h': 'Se la fibra si ferma, la sede resta online.', 'p': 'Il router passa sul 5G da solo e torna sulla fibra quando riparte.', 'img': FOTO('backup'), 'bh': 'Taglio consigliato', 'bp': '300 GB, 19,90 € al mese.'},
  {'nome': 'Negozi', 'chip': 'Punti vendita', 'h': 'Casse e pagamenti sempre connessi.', 'p': 'Come la Famiglia Cooperativa Perginese: casse sempre aperte con il backup 5G.', 'img': FOTO('negozi'), 'bh': 'Caso studio', 'bp': '<a href="/casi-studio/famiglie-cooperative-backup-5g/">Leggi il caso</a>.'},
  {'nome': 'Cantieri', 'chip': 'Cantieri e telecamere', 'h': 'Internet e telecamere dove non c’è una linea.', 'p': 'Linea principale per cantieri, sedi temporanee e videosorveglianza.', 'img': FOTO('cantieri'), 'bh': 'Taglio consigliato', 'bp': '1 TB, 26,90 € al mese.'},
  {'nome': 'Uffici', 'chip': 'Sede principale', 'h': 'Dove la fibra non arriva.', 'p': 'Tanto traffico, una linea che continua anche oltre il taglio e il router seguito da noi.', 'img': FOTO('uffici'), 'bh': 'Taglio consigliato', 'bp': '500 GB, 22,90 € al mese.'}]},
 'confronto': {'chip': 'Confronto diretto', 'tit': 'La nostra linea 5G contro una linea dati qualunque.', 'sotto': 'Cosa cambia tra una linea dati comprata da sola e una linea seguita da noi.', 'noi': 'AlpStore 5G', 'loro': 'Linea qualunque',
  'righe': [('Router', 'Configurato e protetto da noi', 'Da configurare'), ('Fine traffico', 'Continua anche oltre il taglio', 'Rallenta o si ferma'), ('Backup automatico', 'Incluso nella configurazione', 'Da fare a mano'), ('Stato e consumi', 'Nel portale, con avvisi', 'Non sempre'), ('Vincolo di durata', 'Nessuno', 'Spesso')]},
 'metodo': {'chip': 'Il nostro metodo', 'tit': 'Dalla richiesta alla linea accesa.', 'passi': [
  ('1', 'Ci racconti', 'Quante sedi o mezzi, se serve backup o linea principale, se serve l’IP fisso.'),
  ('2', 'Prepariamo', 'Router configurato e protetto, linea testata sui nostri apparati.'),
  ('3', 'Consegniamo', 'Arriva pronto da accendere, oppure veniamo noi in sede.'),
  ('4', 'Seguiamo', 'Monitoraggio, avvisi e aggiornamenti. Tu vedi tutto dal portale.')]},
 'vprod': {'chip': 'Un apparato che usiamo', 'tit': 'Router 5G scelti per ogni sede.', 'sotto': 'Teltonika, ZTE, GL.iNet e MikroTik: li scegliamo noi in base al progetto.', 'href': '/prodotti/teltonika-rutx50/', 'img': P('teltonika-rutx50'), 'alt': 'Router 5G Teltonika RUTX50', 'tag': 'Teltonika RUTX50', 'h': 'Pronto con la tua linea',
  'punti': ['5G con doppia linea', 'Backup automatico sulla fibra', 'Configurato e protetto da noi', 'Nel portale con gli altri apparati']},
 'domande': {'tit': 'Le domande sul 5G.', 'voci': [
  ('Quanto traffico c’è nelle linee 5G?', 'Tre tagli: 300 GB, 500 GB o 1 TB al mese. Se superi il taglio la linea continua: si aggiungono in automatico 100 GB a 5 € (oppure 300 GB a 10 € o 500 GB a 15 €), e ti avvisiamo prima del limite.'),
  ('La connessione 5G ha limiti?', 'Ogni linea ha il suo taglio mensile: 300 GB, 500 GB o 1 TB. Se lo superi si aggiunge un pacchetto di traffico e la linea continua. Se preferisci, la fermiamo al limite: basta chiederlo per iscritto.'),
  ('Posso avere l’IP statico?', 'Sì: sul 5G arriva con un collegamento sicuro dal router, 3 € al mese e configurazione 10 €.'),
  ('C’è una durata minima?', 'No, salvo i casi indicati nell’offerta. Ci sono un costo di attivazione e uno di disattivazione.'),
  ('Chi può acquistare?', 'Solo aziende con partita IVA e pubblica amministrazione.')]},
 'finali': [
  {'chip': 'La tua pianta', 'h': 'Segna dove mettere il router.', 'p': 'Carica la pianta della sede, metti router e apparati dove servono e scarica il PDF da allegare alla richiesta.', 'cta': 'Prova la pianta', 'href': '/pianta/'},
  {'chip': 'Progetto', 'h': 'Quante sedi o mezzi devi collegare?', 'p': 'Da 1 a centinaia di linee: per i progetti grandi l’offerta arriva entro 48 ore lavorative.', 'cta': 'Progetta la tua soluzione', 'href': '/configuratore/'}],
}
