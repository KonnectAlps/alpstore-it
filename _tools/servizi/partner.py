# Contenuti della pagina /partner/ — punti scelti da Ezio il 06/12/2026: accesso al portale, listino partner scontato
# (senza percentuali sul sito), configurazione e monitoraggio, supporto tecnico dedicato. Niente numeri inventati.
P = lambda k: f'/img/prodotti/{k}.webp'
FOTO = __import__('runpy').run_path(__file__.rsplit('/', 1)[0] + '/_foto.py')['F']
PAGINA = {
 'meta': {'title': 'Diventa partner AlpStore · IoT, 5G e telecamere per i tuoi clienti · Trentino-Alto Adige',
          'desc': 'Per integratori, installatori e partner: connettività IoT e 5G, telecamere e sensori per i tuoi clienti, configurati e monitorati da KonnectAlps. Portale, listino partner e supporto tecnico dedicato.',
          'url': 'https://alpstore.it/partner/'},
 'acc': '#a1fffc',
 'chip': 'Per integratori e partner',
 'h1': 'Noi lo gestiamo. <span class="me">Tu lo vedi per il tuo cliente.</span>',
 'lead': 'Configuriamo e monitoriamo connettività IoT, telecamere e sensori dei tuoi clienti. Tu hai il tuo accesso al portale, un listino partner e un tecnico di riferimento.',
 'fisa': [
  {'t': 'Il tuo portale', 'd': 'Linee, sensori e telecamere dei tuoi clienti in un unico accesso.', 'img': '/img/portale/portale-linee.webp', 'rgb': '161 255 252'},
  {'t': 'Configurato da noi', 'd': 'Router, sensori e telecamere arrivano pronti da accendere.', 'img': P('teltonika-rutx50')},
  {'t': 'Monitorato da noi', 'd': 'Teniamo d’occhio linee e apparati: spesso vediamo il problema prima del cliente.', 'img': P('unifi-ai-pro'), 'rgb': '255 151 153'},
  {'t': 'Listino partner', 'd': 'Prezzi riservati ai partner su connettività e apparati.', 'img': P('mikrotik-knot'), 'rgb': '250 255 161'}],
 'loghi': ['PARTNER', 'ALPS IOT', '5G', 'UNIFI', 'TELTONIKA', 'MIKROTIK'],
 'palco': {'aria': 'Il portale del partner', 'pos': '80% 40%', 'passi': [
  {'nome': 'Vedi', 'min': '/img/portale/portale-linee.webp', 'scr': '/img/portale/portale-linee.webp', 'alt': 'Il portale AlpStore con l’elenco delle linee', 'chip': 'Il portale', 'h': 'Ogni cliente, ogni impianto.', 'p': 'Con il tuo accesso vedi le linee e gli apparati dei tuoi clienti: quali sono attivi, dove sono e quanto consumano.'},
  {'nome': 'Segui', 'min': '/img/portale/portale-linea.webp', 'scr': '/img/portale/portale-linea.webp', 'alt': 'Il dettaglio di una linea nel portale', 'chip': 'Il dettaglio', 'h': 'Lo stato di ogni linea.', 'p': 'Consumi, avvisi e storico per ogni linea, sempre aggiornati.'},
  {'nome': 'Ci pensiamo noi', 'min': '/img/alpstore-router-5g-sim-montagna.jpg', 'img': '/img/alpstore-router-5g-sim-montagna.jpg', 'alt': 'Router AlpStore installato in montagna', 'chip': 'Gestito', 'h': 'Configurato, protetto e seguito da noi.', 'p': 'Password, aggiornamenti e controllo degli apparati li gestiamo noi. Tu ti concentri sul tuo cliente.'}]},
 'righe': {'chip': 'Perché con noi', 'tit': 'Il tuo cliente resta tuo. Il lavoro tecnico lo facciamo noi.', 'fin': 'Diventa partner', 'cta': 'Scrivici', 'href': '/configuratore/',
  'righe': [('Listino partner', 'Prezzi riservati su connettività IoT e 5G e sugli apparati che usiamo.'),
            ('Accesso al portale', 'Segui ogni impianto dei tuoi clienti con il tuo accesso.'),
            ('Configurazione', 'Router, sensori e telecamere configurati e provati da noi prima della consegna.'),
            ('Monitoraggio', 'Linee e apparati sotto controllo, con avvisi quando qualcosa non va.'),
            ('Supporto tecnico dedicato', 'Un riferimento tecnico per te, per i progetti e per i problemi.')]},
 'metodo': {'chip': 'Come funziona', 'tit': 'Da partner a primo impianto.', 'passi': [
  ('1', 'Ci scrivi', 'Raccontaci chi sei e che clienti segui.'),
  ('2', 'Accesso e listino', 'Ti diamo l’accesso al portale e il listino partner.'),
  ('3', 'Progettiamo insieme', 'Per ogni cliente scegliamo connettività e apparati, e li configuriamo noi.'),
  ('4', 'Tu segui il cliente', 'Vedi tutto nel portale; il monitoraggio e il supporto tecnico sono nostri.')]},
 'finali': [
  {'chip': 'La tua pianta', 'h': 'Segna gli apparati sulla pianta del cliente.', 'p': 'Carica la pianta, metti sensori, router e telecamere dove servono e scarica il PDF da allegare alla richiesta.', 'cta': 'Prova la pianta', 'href': '/pianta/'},
  {'chip': 'Partner', 'h': 'Diventa partner AlpStore.', 'p': 'Scrivici: ti rispondiamo con accesso al portale, listino partner e un tecnico di riferimento.', 'cta': 'Diventa partner', 'href': '/configuratore/'}],
}
