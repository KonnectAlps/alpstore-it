# Contenuti della pagina /iot/ — solo fatti già pubblicati sul sito (prezzi, tempi, condizioni). Niente numeri inventati.
P = lambda k: f'/img/prodotti/{k}.webp'
FOTO = __import__('runpy').run_path(__file__.rsplit('/', 1)[0] + '/_foto.py')['F']
PAGINA = {
 'acc': '#ffcdaf',
 'chip': 'IoT · connettività per le macchine',
 'h1': 'Connettività IoT per aziende. <span class="me">Le tue macchine collegate e al sicuro.</span>',
 'lead': "Sensori, router, mezzi, distributori, quadri elettrici: oggi tutto manda dati. L'IoT è la rete che li porta dove servono. Noi ti diamo la connessione giusta, configurata e protetta, e un portale per vederla tutta.",
 'fisa': [
  {'t': 'Configurata da noi', 'd': 'Arriva dentro il router o il sensore giusto, già pronta da accendere.', 'img': P('teltonika-rutm50')},
  {'t': 'Sicura', 'd': 'Le linee entrano in rete da un ingresso riservato, il nostro APN dedicato. In più puoi avere la VPN gestita da noi (2 € al mese) o un IP pubblico statico (3 € al mese).', 'img': P('mikrotik-knot'), 'rgb': '201 215 255'},
  {'t': 'Tutte in un portale', 'd': 'Vedi quali sono attive, dove sono e quanto consumano. Avviso all’80% del piano.', 'img': '/img/portale/portale-linee.webp', 'rgb': '243 255 20'},
  {'t': 'Non si ferma', 'd': 'Se superi il volume la linea continua e il traffico in più si paga a consumo. Se preferisci, la fermiamo al limite.', 'img': P('teltonika-trb500'), 'rgb': '248 56 255'},
 ],
 'loghi': ['TELTONIKA', 'MIKROTIK', 'UNIFI', 'ZTE', 'GL.iNet', '4G', 'NB-IoT', '5G'],
 'lista': {'tit': 'La linea giusta per ogni macchina.', 'sotto': 'Un telefono chiama, naviga, scarica. Un sensore manda pochi dati, sempre, per anni, spesso in posti scomodi.',
  'voci': [('4G', 'Per router, telecamere, mezzi e tutto quello che manda più dati.'),
           ('NB-IoT', 'Per sensori a batteria: consuma pochissimo e spesso arriva dove il 4G fatica, come cantine e interrati.'),
           ('Connessione 5G', 'Quando serve tanto traffico: sedi, backup della linea, cantieri con telecamere. <a href="/5g/">La pagina 5G</a>.'),
           ('VPN gestita o IP statico', 'VPN gestita da noi a 2 € al mese, oppure IP pubblico statico a 3 € al mese. <a href="/ip-statico/">Come funziona</a>.')]},
 'palco': {'aria': 'Come seguiamo le tue linee', 'pos': '80% 40%', 'passi': [
  {'nome': 'Vedi', 'min': '/img/portale/portale-linee.webp', 'scr': '/img/portale/portale-linee.webp', 'alt': 'Il portale AlpStore con l’elenco delle linee', 'chip': 'Il portale', 'h': 'Tutte le linee in una schermata.', 'p': 'Quali sono attive, dove sono e quanto consumano, sede per sede. Il portale è incluso in ogni linea.'},
  {'nome': 'Ti avvisiamo', 'min': '/img/portale/portale-linea.webp', 'scr': '/img/portale/portale-linea.webp', 'alt': 'Il dettaglio di una linea nel portale', 'chip': 'Avvisi', 'h': 'Avviso all’80% del piano.', 'p': 'Prima che il volume finisca lo sai. E se lo superi, la linea non si ferma: il traffico in più si paga a consumo, oppure la blocchiamo al limite se preferisci.'},
  {'nome': 'Ci pensiamo noi', 'min': '/img/alpstore-router-5g-sim-montagna.jpg', 'img': '/img/alpstore-router-5g-sim-montagna.jpg', 'alt': 'Router AlpStore installato in montagna', 'chip': 'Gestita', 'h': 'Configurata, protetta e seguita da noi.', 'p': 'Ogni connettività è testata e provata sui nostri apparati prima della consegna. Password e aggiornamenti li gestiamo noi.'}]},
 'distingue': ('Perché siamo diversi', 'I tuoi impianti hanno un ingresso tutto loro.', 'Non ti diamo solo una linea dati. Colleghiamo i tuoi impianti alla nostra rete da un ingresso riservato, l’APN dedicato. Da lì i dati viaggiano in un collegamento cifrato fino alla nostra centrale. Tu apri la dashboard e vedi sedi, misure e allarmi. Se c’è da entrare nell’impianto, entri tu o chi decidi tu: il manutentore, il frigorista. Senza esporlo su internet. Il router arriva già pronto e lo seguiamo noi.', 'Progetta la tua rete IoT', '/configuratore/'),
 'righe': {'chip': 'Perché con noi', 'tit': 'Non una linea nel cassetto. Un servizio.', 'fin': 'Progettiamo il tuo parco macchine', 'cta': 'Progetta la tua soluzione', 'href': '/configuratore/',
  'righe': [('Volume comune', 'I dati di tutte le linee dell’azienda si sommano: quella che trasmette di più usa quello che avanza alle altre, e non paghi traffico sprecato.'),
            ('Rete privata', 'Le linee possono stare nella stessa rete privata, collegate davvero tra loro, senza apparati aperti su internet.'),
            ('Monitoraggio incluso', 'Consumi e avvisi nel portale per ogni linea, sempre compresi nel prezzo.'),
            ('Nessun vincolo', 'Attivazione, canone e disattivazione chiari. Solo per aziende con partita IVA e pubblica amministrazione.')]},
 'prezzi': {'chip': 'Prezzi', 'tit': 'Quanto costa, detto chiaro.', 'voci': [
  ('Linea Alps IoT · 500 MB', '3,90 €', 'al mese', '500 MB al mese · i dati si sommano tra tutte le linee (volume comune) · monitoraggio incluso · nessun vincolo.'),
  ('Linea Alps IoT · 1 GB', '4,90 €', 'al mese', '1 GB al mese · volume comune · monitoraggio incluso · nessun vincolo. Oltre il volume il traffico in più si paga a consumo.'),
  ('VPN gestita', '2 €', 'al mese', 'Per linea: l’impianto si raggiunge solo dalla tua rete, con una VPN gestita da noi. In alternativa IP pubblico statico a 3 € al mese.')]},
 'giostra': {'chip': 'In numeri', 'tit': 'Il servizio, misurato nei dettagli.', 'schede': [
  {'w': 80, 'c': '#1d6fc4', 'tit': 'Avviso', 'num': '80%', 'd': 'Ti avvisiamo prima di arrivare al limite del piano.', 'gfx': '<div class="due-l" style="max-width:320px"><div>Volume usato<b style="width:80%"></b></div><div>Resta<b style="width:20%"></b></div></div>'},
  {'w': 100, 'c': '#e85d0c', 'tit': 'Linee bloccate', 'num': '0', 'd': 'Se superi il volume, la linea continua.', 'gfx': '<div class="due-l" style="max-width:320px"><div>Linea<b></b></div><div>Traffico in più<b></b></div></div>'},
  {'w': 60, 'c': '#6a42c9', 'tit': 'Consegna', 'num': '30 gg', 'd': 'Fino a 50 linee; entro 90 giorni oltre le 50.', 'gfx': '<div class="orologio">' + ''.join(f'<i style="--k:{k}"></i>' for k in range(24)) + '<b></b><em></em></div>'},
  {'w': 75, 'c': '#c4dfd8', 'scuro_testo': 1, 'tit': 'Tecnologie', 'num': '3', 'd': '4G, NB-IoT e 5G: scegliamo quella giusta per ogni macchina.', 'gfx': '<div class="k-bar"><i></i><i></i><i></i><i></i></div>'}]},
 'linguette': {'chip': 'Dove le usano', 'tit': 'Una soluzione per ogni tipo di azienda.', 'voci': [
  {'nome': 'Freddo', 'chip': 'Celle frigo e magazzini', 'h': 'Temperatura sotto controllo, allarme subito.', 'p': 'Sensori nelle celle e nei frigo, con l’avviso se la temperatura sale o una porta resta aperta.', 'img': FOTO('freddo'), 'bh': 'Anche senza linea fissa', 'bp': 'La connessione IoT porta i dati dei sensori al portale, ovunque sia la cella.'},
  {'nome': 'Flotte', 'chip': 'Mezzi e furgoni', 'h': 'Ogni mezzo in una mappa.', 'p': 'Posizione, connessione a bordo e consumi di furgoni e mezzi d’opera.', 'img': FOTO('flotte'), 'bh': 'Router a bordo', 'bp': 'Configurato da noi, con la linea Alps IoT già dentro.'},
  {'nome': 'Impianti', 'chip': 'Macchinari e quadri', 'h': 'Teleassistenza senza aprire l’impianto a internet.', 'p': 'Raggiungi PLC, quadri e impianti remoti dalla tua rete privata, con la VPN gestita da noi.', 'img': FOTO('impianti'), 'bh': 'Mai esposto', 'bp': 'Nessun apparato aperto su internet senza motivo.'},
  {'nome': 'Negozi', 'chip': 'Distributori e casse', 'h': 'Pagamenti e allarmi sempre connessi.', 'p': 'Distributori, casse e allarmi restano online, anche quando la linea del negozio si ferma.', 'img': FOTO('negozi'), 'bh': 'Gateway IoT', 'bp': 'Legge i sensori e trasmette sulla rete mobile per l’IoT.'},
  {'nome': 'Cantieri', 'chip': 'Telecamere e cantieri', 'h': 'Videosorveglianza dove non c’è la linea.', 'p': 'Telecamere e accessi per cantieri e sedi temporanee, con la connessione 5G.', 'img': FOTO('cantieri'), 'bh': 'Tutto in rete privata', 'bp': 'Telecamere installate in rete privata e seguite da noi.'},
  {'nome': 'Persone sole', 'chip': 'Sicurezza sul lavoro', 'h': 'SOS e uomo a terra, con la posizione.', 'p': 'Per chi lavora da solo: un pulsante per chiamare aiuto e l’avviso se cade.', 'img': FOTO('soli'), 'bh': 'Avviso immediato', 'bp': 'Arriva a chi deve intervenire, con il punto preciso.'}]},
 'grafico': {'chip': 'Pool di linee IoT', 'tit': 'Un solo volume di dati. <span class="me">Tutte le tue macchine, in rete.</span>', 'p': 'Le macchine mandano tanti dati piccolissimi, e non tutte allo stesso modo. Con il pool le linee della tua azienda condividono lo stesso volume e possono stare nella stessa rete privata.', 'cta': 'Richiedi il tuo pool', 'href': '/configuratore/',
  'term': ['<span class="c">$ pool status</span> <span class="g"># esempio di parco macchine</span>', 'linee attive ...... 24', 'rete privata ...... VPN · ok', 'volume del mese ... 78%  <span class="g"># quello che avanza resta a chi ne ha bisogno</span>', 'avvisi ............ 0', '<span class="c">→ È tutto a posto.</span>']},
 'coppia': [
  {'img': '/img/alpstore-router-5g-sim-montagna.jpg', 'alt': 'Router AlpStore con la linea in montagna', 'pos': '88% 50%', 't': 'Anche dove non arriva nessuno', 'd': 'Rifugi, impianti e strutture isolate: connessione, temperatura e allagamenti sotto controllo dal portale.'},
  {'img': P('teltonika-rutx50'), 'alt': 'Router Teltonika RUTX50', 'ct': 1, 'c': '#c4dfd8', 't': 'Provata prima di arrivare', 'd': 'Ogni connettività è testata e provata sui nostri apparati prima della consegna: la accendi e funziona.'}],
 'confronto': {'chip': 'Confronto diretto', 'tit': 'Pool AlpStore contro la linea IoT classica.', 'sotto': 'Cosa cambia tra una linea comprata da sola e una linea che fa parte di un servizio seguito da noi.', 'noi': 'Pool AlpStore', 'loro': 'Linea IoT classica',
  'righe': [('Dati tra le linee', 'Un volume comune', 'Ogni linea ha i suoi'), ('Linee collegate tra loro', 'Sì, rete privata', 'No'), ('Pool per azienda', 'Sì', 'No'), ('Portale con consumi e avvisi', 'Sempre', 'Non sempre'), ('Linea a fine volume', 'Continua, a consumo', 'Spesso bloccata')]},
 'metodo': {'chip': 'Il nostro metodo', 'tit': 'Non vendiamo una scheda dati: colleghiamo le tue macchine.', 'passi': [
  ('1', 'Ci racconti', 'Scegli il caso d’uso, quanti mezzi o sedi, cosa vuoi vedere.'),
  ('2', 'Prepariamo', 'Connettività, router e sensori configurati e protetti da noi.'),
  ('3', 'Consegniamo', 'Arriva pronto da accendere, oppure veniamo noi a installarlo.'),
  ('4', 'Seguiamo', 'Monitoraggio, avvisi e aggiornamenti. Tu vedi tutto dal portale.')]},
 'vprod': {'chip': 'Un apparato che usiamo', 'tit': 'Il sensore porta i dati. Il gateway li mette in rete.', 'sotto': 'MikroTik KNOT: gateway IoT da interno che legge i sensori Bluetooth e trasmette sulla rete mobile per l’IoT.', 'href': '/prodotti/mikrotik-knot/', 'img': P('mikrotik-knot'), 'alt': 'Gateway IoT MikroTik KNOT', 'tag': 'Gateway IoT', 'h': 'Pronto con la tua linea',
  'punti': ['Legge i sensori Bluetooth', 'Rete mobile per l’IoT (Cat-M/NB)', 'Configurato e protetto da noi', 'Nel portale con gli altri apparati']},
 'domande': {'tit': 'Le domande di chi parte.', 'voci': [
  ('Le linee IoT fanno chiamate?', 'No: servono ai dati delle macchine, non fanno chiamate.'),
  ('In quanto tempo arrivano?', 'Entro 30 giorni fino a 50 linee, entro 90 giorni oltre le 50.'),
  ('Posso avere solo la linea?', 'Le linee non si vendono da sole: fanno parte dell’apparato o del progetto e passano da un operatore autorizzato. Ogni connettività è testata e provata sui nostri apparati prima della consegna.'),
  ('Posso avere l’IP statico pubblico?', 'Sì, su richiesta. <a href="/ip-statico/">Come funziona</a>.'),
  ('Chi può acquistare?', 'Solo aziende con partita IVA e pubblica amministrazione.'),
  ('Dove trovo tutti i dettagli?', 'Nelle <a href="/condizioni-sim/">condizioni d’uso della connettività</a>.')]},
 'finali': [
  {'chip': 'La tua pianta', 'h': 'Segna i tuoi apparati sulla pianta.', 'p': 'Carica la pianta della sede, metti sensori, router e telecamere dove servono e scarica il PDF da allegare alla richiesta.', 'cta': 'Prova la pianta', 'href': '/pianta/'},
  {'chip': 'Progetto', 'h': 'Quante macchine vuoi collegare?', 'p': 'Quattro domande e un tecnico ti manda il progetto, con prezzi e tempi.', 'cta': 'Progetta la tua soluzione', 'href': '/configuratore/'}],
}
