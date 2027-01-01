# Pagina /settori/telecamere/ — telecamere che contano e avvisano. Bozza del 01/01/2027, da pubblicare dal 2/2/2027 dopo il sì di Ezio.
# Regola: si promette solo ciò che l'apparato fa di serie (G6 e serie AI). Bestiame: solo come prova. Targhe: stanno su /videosorveglianza/.
import os
P = lambda k: f'/img/prodotti/{k}.webp'
PAGINA = {
 'acc': '#ff9799',
 'titolo': 'Telecamere contapersone e conteggio veicoli per aziende · AlpStore',
 'desc': 'Telecamere che contano ingressi e mezzi e avvisano fuori orario. Analisi fatta in sede, apparati scelti per il tuo caso. Per aziende in tutta Italia.',
 'chip': 'Telecamere che contano',
 'h1': 'Quante persone entrano? <span class="me">La telecamera le conta.</span>',
 'lead': 'Ingressi in negozio, mezzi al cancello, passaggi fuori orario. Conta chi attraversa una linea e ti avvisa a sede chiusa. Il numero lo vedi nell’app.',
 'cta1': ('Progetta la tua soluzione', '/configuratore/'),
 'cta2': ('Guarda come funziona', '#conta'),
 'fisa': [
  {'t': 'Conta ingressi', 'd': 'Quanti passaggi in entrata e quanti in uscita da una porta.', 'img': P('unifi-g6-dome'), 'rgb': '255 151 153'},
  {'t': 'Conta mezzi', 'd': 'Quanti veicoli passano da un varco, in entrata e in uscita.', 'img': P('unifi-g6-bullet')},
  {'t': 'Avviso fuori orario', 'd': 'Una persona o un veicolo dove non dovrebbe esserci nessuno: ricevi un avviso con l’immagine.', 'img': P('unifi-g6-turret'), 'rgb': '201 215 255'},
  {'t': 'Anche senza fibra', 'd': 'Cantieri, piazzali e depositi isolati: la colleghiamo con una linea mobile.', 'img': P('unifi-ai-pro'), 'rgb': '243 255 20'}],
 'loghi': ['CONTA INGRESSI', 'CONTA MEZZI', 'AVVISI', 'UNIFI', 'ANALISI IN SEDE', 'CONNESSIONE 5G'],
 'demo': open(os.path.join(os.path.dirname(__file__), 'telecamere-demo.html'), encoding='utf-8').read(),
 'distingue': ('Perché', 'Un numero vale più di dieci ore di video.', 'Una telecamera normale registra, e qualcuno poi deve guardare. Questa riconosce persone e veicoli e conta chi attraversa una linea che disegniamo insieme a te. Così hai un dato su cui ragionare: quanti ingressi, quanti mezzi, quanti passaggi a sede chiusa.', 'Dicci cosa vuoi contare', '/configuratore/'),
 'righe': {'chip': 'Tre servizi', 'tit': 'Scegli cosa vuoi sapere.', 'fin': 'Partiamo da una porta', 'cta': 'Inizia il progetto', 'href': '/configuratore/',
  'righe': [('Conta ingressi', 'Per negozi, musei, sale e uffici aperti al pubblico. Vedi nell’app il numero di entrate e di uscite. Una linea sulla porta, e il conteggio parte.'),
            ('Conta mezzi', 'Per cantieri, depositi e piazzali. Vedi nell’app il numero di passaggi per direzione. Una linea al varco conta i due sensi.'),
            ('Avviso fuori orario', 'Per magazzini e sedi chiuse di notte. Ricevi un avviso quando una persona o un veicolo supera la linea negli orari che scegli tu. Le regole e gli orari li impostiamo con te.')]},
 'linguette': {'chip': 'A cosa serve', 'tit': 'La stessa telecamera, lavori diversi.', 'sotto': 'Cambia la domanda, non l’impianto.', 'voci': [
  {'nome': 'Negozi', 'chip': 'Negozi e cooperative', 'h': 'Quando serve una persona in più?', 'p': 'Il numero degli ingressi ti aiuta a decidere i turni e a capire se una promozione ha portato gente.', 'img': P('unifi-g6-dome'), 'bh': 'Una linea sulla porta', 'bp': 'Conta le entrate e le uscite.'},
  {'nome': 'Cantieri', 'chip': 'Cantieri e depositi', 'h': 'Quanti camion sono entrati oggi?', 'p': 'Il conteggio dei passaggi al varco, e un avviso se qualcuno entra quando il cantiere è chiuso.', 'img': P('unifi-g6-bullet'), 'bh': 'Anche senza fibra', 'bp': 'Con una linea mobile e un router nostro.'},
  {'nome': 'Musei e sale', 'chip': 'Cultura ed eventi', 'h': 'Quanti ingressi abbiamo registrato?', 'p': 'Il numero degli ingressi senza nessuno alla porta con il contatore in mano. Chi entra due volte viene contato due volte: te lo diciamo, così il dato si usa bene.', 'img': P('unifi-g6-turret'), 'bh': 'È una stima misurata', 'bp': 'Conta i passaggi, non i nomi.'},
  {'nome': 'Su progetto', 'chip': 'Casi particolari', 'h': 'Bestiame, code, muletti.', 'p': 'Contare i capi in stalla, tenere d’occhio la coda alle casse, avvisare se un muletto entra dove non deve: sono lavori su misura. Scegliamo l’apparato più adatto e ti diciamo cosa può fare prima di fare l’offerta.', 'img': P('unifi-ai-pro'), 'bh': 'Apparati scelti per il caso', 'bp': 'Partiamo dal tuo problema, non da un modello.'}]},
 'coppia': [
  {'img': '/img/foto/installazione-telecamera.webp', 'alt': 'Installazione di una telecamera in Val Badia', 'pos': '50% 30%', 't': 'La montiamo noi', 'd': 'Altezza, luce e punto di passaggio decidono se il numero è buono. Per questo la posizione la scegliamo sul posto.'},
  {'img': '/img/alpstore-router-5g-sim-montagna.jpg', 'alt': 'Router 5G AlpStore in un cantiere di montagna', 'pos': '88% 50%', 't': 'Anche dove non arriva la fibra', 'd': 'Cantieri, depositi, sedi isolate: la colleghiamo con un router 5G e una nostra linea mobile, se c’è copertura.'}],
 'confronto': {'chip': 'Con onestà', 'tit': 'Cosa fa bene e cosa no.', 'sotto': 'Un conteggio sbagliato è peggio di nessun conteggio. Ecco cosa è semplice e cosa va studiato caso per caso.', 'noi': 'Funziona bene', 'loro': 'Va studiato',
  'righe': [('Passaggi', 'Una porta o un varco ben definiti', 'Folla fitta, persone che si coprono a vicenda'),
            ('Luce', 'Luce regolare, linea ben visibile', 'Controluce forte e riflessi'),
            ('Dato', 'Entrate e uscite da una linea', 'Code, posti liberi e capi di bestiame: da valutare su progetto'),
            ('Persone', 'Quanti passaggi', 'Chi sono: il riconoscimento dei volti non lo usiamo')]},
 'metodo': {'chip': 'Come lavoriamo', 'tit': 'Dalla domanda all’impianto acceso.', 'passi': [
  ('1', 'Una domanda', 'Cosa vuoi sapere, e cosa farai con quel numero.'),
  ('2', 'Privacy', 'Scopo, documenti e cartelli e, dove servono, accordo sindacale o autorizzazione. Prima di installare, non dopo.'),
  ('3', 'Sopralluogo', 'Guardiamo porta, luce e altezza, e scegliamo l’apparato adatto.'),
  ('4', 'Offerta chiara', 'Apparati, installazione e servizio, voce per voce.'),
  ('5', 'Installazione', 'Rete separata, registrazione in sede, apparati seguiti da noi.')]},
 'vprod': {'chip': 'Un apparato che usiamo', 'tit': 'La telecamera che conta.', 'sotto': 'UniFi G6 Bullet: conta chi attraversa la linea senza apparati aggiuntivi. Se hai già telecamere UniFi di una serie precedente, spesso basta aggiungere un modulo.', 'href': '/prodotti/unifi-g6-bullet/', 'img': P('unifi-g6-bullet'), 'alt': 'Telecamera UniFi G6 Bullet', 'tag': 'UniFi G6 Bullet', 'h': 'Installata e seguita da noi',
  'punti': ['Riconosce persone e veicoli', 'Conta entrate e uscite', 'Analisi fatta in sede', 'Da interno e da esterno']},
 'domande': {'tit': 'Prima di chiedere.', 'voci': [
  ('Quanto è preciso il conteggio?', 'Dipende da luce, inquadratura e da quanto le persone si sovrappongono. Per questo non scriviamo una percentuale: guardiamo il posto e ti diciamo cosa aspettarti.'),
  ('I video vanno nel cloud?', 'No: l’analisi e le registrazioni restano in sede, sulla telecamera e sul registratore. Il cloud del produttore serve per l’accesso da lontano e gli aggiornamenti, con un collegamento cifrato, non per conservare i video.'),
  ('Se conto soltanto, la privacy non c’entra?', 'C’entra. Anche se ti serve solo un numero, la telecamera riprende persone: servono cartelli, informativa, tempi di conservazione chiari e, quando il caso lo richiede, una valutazione d’impatto fatta prima di accendere. Ti diciamo cosa preparare.'),
  ('Posso metterla dove lavorano i miei dipendenti?', 'Se può riprendere i lavoratori serve prima un accordo sindacale o l’autorizzazione dell’Ispettorato del lavoro (articolo 4 dello Statuto dei lavoratori). Non la usiamo per controllare le persone.'),
  ('Ho già delle telecamere: le posso usare?', 'Forse. Dipende dal modello: alcune contano già, altre hanno bisogno di un modulo in più, le motorizzate non contano. Mandaci marca e modello e te lo diciamo.'),
  ('Leggete anche le targhe?', 'Sì, con una telecamera dedicata: la trovi nella pagina sulla <a href="/videosorveglianza/">videosorveglianza</a>.'),
  ('Quanto costa?', 'Dipende da quante porte o varchi vuoi contare e dalla connessione che c’è. Facciamo un sopralluogo e ti diamo un preventivo, a noleggio o in acquisto.')]},
 'finali': [
  {'chip': 'La tua pianta', 'h': 'Segna le porte da contare.', 'p': 'Carica la pianta della sede, metti le telecamere sugli ingressi e scarica il PDF da allegare alla richiesta.', 'cta': 'Prova la pianta', 'href': '/pianta/'},
  {'chip': 'Progetto', 'h': 'Cosa vorresti sapere?', 'p': 'Quattro domande e un tecnico ti manda il progetto.', 'cta': 'Inizia il progetto', 'href': '/configuratore/'}],
}
