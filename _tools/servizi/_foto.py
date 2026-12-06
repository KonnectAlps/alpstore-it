# Foto di situazione PROVVISORIE da Pexels (licenza Pexels: uso commerciale gratuito, senza obbligo di citazione).
# Caricate dal CDN di Pexels finché Ezio non manda le foto vere delle installazioni (06/12/2026).
ID = {'freddo': 5953713, 'flotte': 6407553, 'impianti': 28492040, 'negozi': 8422732, 'cantieri': 5504388, 'soli': 21915168,
      'hotel': 7821349, 'energia': 15751132, 'cantine': 2946621, 'farmacie': 8657368, 'industria': 4440227, 'parcheggi': 8696219,
      'uffici': 5483188, 'bosco': 19213223, 'backup': 2881229}
# Foto vere mandate da Ezio (06/12/2026): hanno la precedenza sulle provvisorie
LOCALI = {'telecamere': '/img/foto/telecamere-ai.webp', 'accessi': '/img/foto/accessi-ai.webp', 'flotte': '/img/foto/furgone-router.webp', 'backup': '/img/foto/armadio-coop.webp', 'uffici': '/img/foto/unifi-armadio-blu.webp'}
F = lambda k: LOCALI[k] if k in LOCALI else f'https://images.pexels.com/photos/{ID[k]}/pexels-photo-{ID[k]}.jpeg?auto=compress&cs=tinysrgb&w=1200'
