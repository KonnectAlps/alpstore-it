# Pagina /videosorveglianza/ — testi dalla pagina pubblicata su main (06/12/2026). Niente prezzi (la pagina non ne ha).
P = lambda k: f'/img/prodotti/{k}.webp'
PAGINA = {
 'acc': '#ff9799',
 'chip': 'Videosorveglianza · accessi · sensori',
 'h1': 'Telecamere e sensori <span class="me">che qualcuno guarda davvero.</span>',
 'lead': "Scegliamo gli apparati dell'ecosistema UniFi per la tua sede, li installiamo in una rete privata e li seguiamo noi. Le immagini restano registrate in sede, non su un cloud di cui non sai niente.",
 'fisa': [
  {'t': 'Telecamere', 'd': 'Dalla piccola telecamera da ufficio a quella da esterno per parcheggi e perimetri: visione notturna, lettura targhe, registrazione in sede.', 'img': P('unifi-g6-turret'), 'rgb': '255 151 153'},
  {'t': 'Controllo accessi', 'd': 'Porte e varchi che si aprono con badge, telefono o codice, con lo storico degli ingressi.', 'img': P('unifi-access-g2-reader')},
  {'t': 'Sensori', 'd': 'Temperatura, umidità, allagamento, porte e finestre: senza fili e a batteria.', 'img': P('unifi-superlink-environmental'), 'rgb': '243 255 20'},
  {'t': 'Videocitofono', 'd': 'Rispondi al campanello dal telefono, anche fuori sede, e apri da remoto.', 'img': P('unifi-g4-doorbell-pro'), 'rgb': '201 215 255'}],
 'loghi': ['UNIFI PROTECT', 'UNIFI ACCESS', 'SUPERLINK', 'AI PRO', 'AI LPR', 'G6', 'UNVR'],
 'lista': {'tit': 'Tutto quello che protegge la sede.', 'sotto': 'Sulla stessa app e sullo stesso registratore, in sede.',
  'voci': [('Telecamere per interni, esterni e cantieri', 'Visione notturna, lettura targhe per i parcheggi, registrazione in sede.'),
           ('Controllo accessi', 'Badge e NFC, orari per gruppi, storico degli ingressi.'),
           ('Sensori ambientali', 'Temperatura, umidità, allagamento e luce, senza fili e a batteria: celle frigo, rifugi e strutture isolate, locali tecnici.'),
           ('Sensori porte e finestre', 'Sai quando si apre una porta che dovrebbe restare chiusa: magazzini, uscite di sicurezza, armadi rack.'),
           ('Videocitofono', 'Rispondi dal telefono e apri da remoto.'),
           ('Wi-Fi e rete della sede', 'La rete che tiene insieme tutto, separata da quella degli ospiti e monitorata.')]},
 'righe': {'chip': 'In regola', 'tit': 'Privacy e lavoratori: ti accompagniamo.', 'fin': 'Raccontaci cosa vuoi proteggere', 'cta': 'Inizia il progetto', 'href': '/configuratore/',
  'righe': [('Cartelli e informativa', 'Cartelli informativi e informativa privacy pronti.'),
            ('Se riprendi dipendenti', 'Serve l’accordo sindacale o l’autorizzazione dell’Ispettorato (art. 4 Statuto dei lavoratori): ti diciamo cosa preparare.'),
            ('Tempi di conservazione', 'Le registrazioni si tengono per il tempo giusto: lo impostiamo noi.'),
            ('Accessi alle immagini', 'Solo a chi decidi tu, e tracciati.')]},
 'linguette': {'chip': 'Intelligenza a bordo', 'tit': 'Telecamere che capiscono cosa vedono.', 'sotto': 'Le telecamere che installiamo hanno il riconoscimento a bordo: lavorano mentre succedono le cose, e le regole le impostiamo noi con te.', 'voci': [
  {'nome': 'Targhe', 'chip': 'Parcheggi e varchi', 'h': 'Targhe che aprono la sbarra.', 'p': 'La telecamera legge la targa: se è autorizzata il varco si apre, e ogni ingresso resta registrato. Per parcheggi aziendali, magazzini, residence.', 'img': P('unifi-ai-lpr'), 'bh': 'UniFi AI LPR', 'bp': 'Telecamera per la lettura targhe.'},
  {'nome': 'Conteggio', 'chip': 'Negozi ed eventi', 'h': 'Conta chi entra e chi esce.', 'p': 'Una linea virtuale sulla porta conta ingressi e uscite: affluenza dei negozi, capienza delle sale, presenze agli eventi.', 'img': P('unifi-g6-dome'), 'bh': 'Dati, non solo immagini', 'bp': 'I conteggi li vedi nell’app.'},
  {'nome': 'Zone', 'chip': 'Perimetri', 'h': 'Linee e zone sorvegliate.', 'p': 'Avviso se qualcuno supera un cancello o entra in un’area chiusa negli orari in cui non dovrebbe esserci nessuno.', 'img': P('unifi-g6-bullet'), 'bh': 'Solo negli orari che scegli', 'bp': 'Le regole le impostiamo con te.'},
  {'nome': 'Segue', 'chip': 'Piazzali e cortili', 'h': 'La telecamera che segue il movimento.', 'p': 'La telecamera motorizzata riconosce la persona o il veicolo, lo inquadra e lo segue con lo zoom, mentre un’ottica fissa continua a riprendere tutta l’area.', 'img': P('unifi-ai-pro'), 'bh': 'Fisse o motorizzate', 'bp': 'Per la maggior parte delle sedi bastano due fisse ben posizionate.'},
  {'nome': 'Allarmi veri', 'chip': 'Niente falsi allarmi', 'h': 'Solo allarmi veri.', 'p': 'Distingue persone, veicoli, pacchi e animali: niente notifiche per foglie, ombre o pioggia.', 'img': P('unifi-g6-turret'), 'bh': 'Meno notifiche', 'bp': 'Ti avvisa solo quando serve.'},
  {'nome': 'Azioni', 'chip': 'Automazioni', 'h': 'Eventi che fanno partire azioni.', 'p': 'Un rilevamento può accendere una luce, far suonare un altoparlante, aprire una porta o avvisare un altro sistema. Una porta aperta o una perdita d’acqua fa partire la telecamera vicina.', 'img': P('unifi-superlink-environmental'), 'bh': 'Sensori e telecamere insieme', 'bp': 'Vedi subito cosa è successo.'}]},
 'coppia': [
  {'img': '/img/alpstore-router-5g-sim-montagna.jpg', 'alt': 'Router 5G AlpStore in un cantiere di montagna', 'pos': '88% 50%', 't': 'Anche senza linea', 'd': 'Cantieri, depositi, sedi isolate: dove non arriva la fibra colleghiamo tutto con un router 5G e la nostra Connessione 5G. Stesso portale, stessi avvisi.'},
  {'img': P('unifi-registratore-unvr'), 'alt': 'Registratore UniFi UNVR', 'ct': 1, 'c': '#ff9799', 't': 'Le immagini restano in sede', 'd': 'Le registrazioni restano sul registratore in sede. Gli apparati UniFi si gestiscono dal cloud Ubiquiti, sempre cifrato, ma i video lì non vengono conservati.'}],
 'metodo': {'chip': 'Come lavoriamo', 'tit': 'Dalla pianta all’impianto acceso.', 'passi': [
  ('1', 'Progetto sulla pianta', 'Dalla <a href="/pianta/">tua pianta</a>, o con un sopralluogo.'),
  ('2', 'Offerta chiara', 'Apparati, installazione e servizio, voce per voce.'),
  ('3', 'Installazione', 'Rete privata, password nostre, firmware aggiornato.'),
  ('4', 'Collaudo', 'Ti mostriamo tutto nel portale e sul telefono.'),
  ('5', 'Lo seguiamo noi', 'Avvisi se una telecamera si spegne o un sensore esce dai limiti.')]},
 'vprod': {'chip': 'Un apparato che usiamo', 'tit': 'La telecamera che riconosce.', 'sotto': 'UniFi AI Pro: la più evoluta, con riconoscimento avanzato e grande dettaglio anche a distanza, per piazzali e ingressi importanti.', 'href': '/prodotti/unifi-ai-pro/', 'img': P('unifi-ai-pro'), 'alt': 'Telecamera UniFi AI Pro', 'tag': 'UniFi AI Pro', 'h': 'Installata e seguita da noi',
  'punti': ['Riconosce persone e veicoli', 'Registrazione in sede', 'In rete privata, password nostre', 'Avviso se si spegne']},
 'domande': {'tit': 'Le domande sulle telecamere.', 'voci': [
  ('Le telecamere riconoscono i volti?', 'No. Riconoscono persone e veicoli e leggono le targhe, per esempio per aprire una sbarra. Il riconoscimento facciale per identificare le persone non lo usiamo: in Italia è fortemente limitato dalla normativa privacy.'),
  ('Le immagini finiscono nel cloud?', 'No: le registrazioni restano sul registratore in sede. Gli apparati UniFi si gestiscono tramite il cloud Ubiquiti per configurazione, aggiornamenti e accesso remoto, sempre cifrato, ma i video lì non vengono conservati.'),
  ('Cosa serve prima della consegna?', 'Il contratto firmato e i documenti privacy: cartelli, informativa e, se si possono riprendere lavoratori, l’accordo sindacale o l’autorizzazione dell’Ispettorato.'),
  ('Fisse o motorizzate?', 'Per la maggior parte delle sedi due fisse ben posizionate bastano. Dove l’area è ampia aggiungiamo la motorizzata che segue il movimento.'),
  ('E dove non c’è la fibra?', 'Colleghiamo tutto con un router 5G e la nostra <a href="/5g/">Connessione 5G</a>.')]},
 'finali': [
  {'chip': 'La tua pianta', 'h': 'Segna dove mettere le telecamere.', 'p': 'Carica la pianta della sede, metti telecamere, sensori e accessi dove servono e scarica il PDF da allegare alla richiesta.', 'cta': 'Prova la pianta', 'href': '/pianta/'},
  {'chip': 'Progetto', 'h': 'Raccontaci cosa vuoi proteggere.', 'p': 'Quattro domande e un tecnico ti richiama con il progetto.', 'cta': 'Inizia il progetto', 'href': '/configuratore/'}],
}
