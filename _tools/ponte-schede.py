"""Riquadro che collega ogni scheda prodotto al servizio giusto (28/12/2026).
Si raggruppa per uso, non per marca; ogni prodotto ha la sua frase. I due cavi restano senza: nessun servizio c'entra.
Scrive ponte-servizi.json (lo usa genera-prodotti.cjs) e aggiorna le schede già generate. Si può rilanciare."""
import json, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
J = R / '_tools/ponte-servizi.json'
L = {'5g': '/5g/', 'iot': '/iot/', 'tv': '/videosorveglianza/', 'sic': '/sicurezza/', 'sdw': '/sd-wan/', 'pia': '/pianta/', 'ip': '/ip-statico/'}
# famiglia: (etichetta, titolo, servizio, frase con [collegamento])
F = {
 'sede': ('Per sedi e negozi', 'Il router è metà del lavoro. L’altra metà è la linea.', '5g', 'Lo forniamo con la nostra [connessione 5G per aziende], come linea principale o di riserva.'),
 'riserva': ('Quando la fibra si ferma', 'La sede continua a lavorare anche senza fibra.', '5g', 'Ci aggiungiamo una [linea 5G di riserva] e proviamo il passaggio prima di consegnarlo.'),
 'fuori': ('Per l’esterno', 'Il segnale si prende fuori, la rete arriva dentro.', '5g', 'Lo puntiamo e lo proviamo insieme alla [connessione 5G] prima di lasciarlo lavorare.'),
 'mezzi': ('Per chi si muove', 'La rete dell’azienda viaggia con voi.', '5g', 'Arriva pronto con la [linea 5G aziendale] e lo seguiamo dal nostro monitoraggio.'),
 'due': ('Per sedi che non possono fermarsi', 'Due linee che lavorano insieme.', 'sdw', 'È la base per un progetto di [SD-WAN e bonding delle linee], con più collegamenti usati come uno solo.'),
 'viaggio': ('Per chi lavora fuori sede', 'In hotel come in ufficio.', 'ip', 'Per ritrovare sempre lo stesso indirizzo verso la sede c’è l’[IP statico].'),
 'macchine': ('Per impianti e macchinari', 'I dati delle tue macchine, dove servono.', 'iot', 'Lo colleghiamo con la nostra [connettività IoT gestita], su una rete riservata e non esposta su internet.'),
 'sensori': ('Per controllare a distanza', 'Il sensore misura. Noi teniamo il collegamento.', 'iot', 'Fa parte di un progetto di [connettività IoT per aziende], con le linee visibili nel portale.'),
 'quadri': ('Per quadri e impianti', 'Dentro il quadro, già in rete.', 'iot', 'Lo inseriamo in un progetto di [connettività IoT per impianti], pronto da montare.'),
 'telecamere': ('Per la tua sede', 'Una telecamera serve se qualcuno la configura bene.', 'tv', 'La scegliamo e la posizioniamo dentro un progetto di [videosorveglianza per aziende], con i video che restano nella tua sede.'),
 'accessi': ('Per ingressi e varchi', 'Chi entra, quando e da dove.', 'tv', 'Lavora insieme alle telecamere, nello stesso progetto di [videosorveglianza e controllo accessi].'),
 'armadio': ('Per l’armadio di rete', 'Un cavo solo per rete e corrente.', 'tv', 'Lo dimensioniamo insieme all’impianto di [videosorveglianza], contando le porte e la potenza che servono.'),
 'registra': ('Per sedi con più telecamere', 'Rete e registrazioni nello stesso armadio.', 'tv', 'È il centro di un impianto di [videosorveglianza intelligente] con i video che restano in sede.'),
 'montaggio': ('Per l’installazione', 'Il dettaglio che fa durare l’impianto.', 'tv', 'Lo comprendiamo già nei nostri progetti di [videosorveglianza], quando serve.'),
 'wifi': ('Per una rete senza zone vuote', 'Prima la pianta, poi gli access point.', 'pia', 'Carica [la pianta della tua sede] e segna dove serve il segnale: ti diciamo quanti ne servono e dove.'),
 'firewall': ('Per proteggere la rete', 'Una porta sola, controllata.', 'sic', 'Lo configuriamo insieme al [DNS protetto e alla sicurezza della rete].'),
 'persone': ('Per chi lavora da solo', 'Se succede qualcosa, qualcuno lo sa.', 'sic', 'Lo configuriamo dentro un progetto per i [lavoratori isolati], con i documenti per la privacy.'),
}
P = {
 'teltonika-rutx50': ('riserva', 'Il RUTX50 tiene due linee mobili e passa dall’una all’altra.'),
 'teltonika-rutm50': ('riserva', 'Il RUTM50 è compatto e cambia linea in automatico.'),
 'teltonika-rutm54': ('riserva', 'Il RUTM54 ha doppia linea, cinque porte di rete e Wi-Fi: in una sede piccola basta lui.'),
 'gl-inet-flint-3-gl-be9300': ('riserva', 'Il Flint 3 ha due ingressi per le linee: la fibra da una parte, la riserva dall’altra.'),
 'gl-inet-puli-ax-gl-xe3000': ('riserva', 'Il Puli AX ha la batteria integrata e resta online anche quando manca la corrente.'),
 'teltonika-rutm59': ('sede', 'Il RUTM59 è senza Wi-Fi: va nel rack, dove il segnale lo fanno gli access point.'),
 'teltonika-rutc50': ('sede', 'Il RUTC50 ha Wi-Fi 6 e cinque porte di rete, per sedi con tanti dispositivi.'),
 'teltonika-altos-cap700': ('sede', 'Il CAP700 si appoggia in ufficio o in negozio: Wi-Fi 7 e porta da 2,5 Gbps.'),
 'teltonika-rutm30': ('sede', 'Il RUTM30 ha la linea integrata, che si attiva da remoto.'),
 'teltonika-trb501': ('sede', 'Il TRB501 porta la velocità del 5G al router che hai già, su una porta da 2,5 Gbps.'),
 'zte-mc889': ('fuori', 'L’MC889 si monta all’esterno e scende in sede con un solo cavo.'),
 'mikrotik-atl-5g-r16': ('fuori', 'L’ATL 5G è direttiva: si usa dove dentro l’edificio il segnale non arriva.'),
 'teltonika-otd500': ('fuori', 'L’OTD500 alimenta anche telecamere e access point vicini, senza altre prese.'),
 'teltonika-box-antenna-da-esterno-pr1ica70': ('fuori', 'Con questa custodia il router sta all’aperto insieme alle antenne e in sede arriva solo il cavo di rete.'),
 'teltonika-atrm50': ('mezzi', 'L’ATRM50 è fatto per bus, treni e mezzi, con connettori a vite e GPS.'),
 'gl-inet-mudi-7-gl-e5800': ('mezzi', 'Il Mudi 7 sta in tasca, ha la batteria e porta con sé la VPN dell’azienda.'),
 'teltonika-rutm52': ('due', 'Il RUTM52 ha due modem 5G: somma le linee o passa dall’una all’altra.'),
 'gl-inet-slate-7-gl-be3600': ('viaggio', 'Lo Slate 7 si collega alla rete dell’albergo e ti riporta in quella dell’ufficio con la VPN.'),
 'teltonika-rut276': ('macchine', 'Il RUT276 usa il 5G leggero e ha le porte seriali per parlare con gli impianti.'),
 'teltonika-trb500': ('macchine', 'Il TRB500 porta il 5G dentro impianti e quadri.'),
 'teltonika-trb143': ('macchine', 'Il TRB143 legge i contatori M-Bus di acqua, calore ed energia.'),
 'teltonika-trb145': ('macchine', 'Il TRB145 legge contatori, inverter e centraline sulla porta RS485.'),
 'mikrotik-cme-gateway': ('macchine', 'Il CME porta sulla rete mobile un apparato che ha solo la presa di rete.'),
 'mikrotik-knot-embedded-lte4-global': ('macchine', 'Questo modulo si monta dentro il macchinario o il distributore e ne trasmette la posizione.'),
 'teltonika-fmc130': ('macchine', 'L’FMC130 dice dove sono furgoni e mezzi d’opera.'),
 'mikrotik-knot': ('sensori', 'Il KNOT legge i sensori Bluetooth e trasmette sulla rete mobile pensata per l’IoT.'),
 'mikrotik-knot-gateway-lr8': ('sensori', 'Il KNOT LR8 sta all’aperto e raccoglie i sensori via Bluetooth e LoRa.'),
 'mikrotik-wap-lr8g': ('sensori', 'Il wAP LR8G raccoglie sensori sparsi su piazzali, campi e cantieri.'),
 'mikrotik-tg-bt5-out': ('sensori', 'Il TG-BT5 segue temperatura, movimento e posizione di oggetti e mezzi.'),
 'mikrotik-tg-lr82': ('sensori', 'Il TG-LR82 lavora all’aperto e trasmette temperatura, umidità ed eventi via LoRa.'),
 'mikrotik-claire-lite': ('sensori', 'CLAIRE lite controlla CO₂, VOC, temperatura e umidità di una stanza.'),
 'unifi-superlink-environmental': ('sensori', 'Questo sensore a batteria avvisa per temperatura, umidità e allagamento.'),
 'unifi-superlink-gateway': ('sensori', 'Il gateway SuperLink raccoglie i sensori senza fili della sede.'),
 'teltonika-tsw114': ('quadri', 'Il TSW114 ha cinque porte Gigabit e si aggancia alla guida DIN.'),
 'teltonika-tsw212': ('quadri', 'Il TSW212 tiene separate le reti delle macchine da quella dell’ufficio.'),
 'unifi-cloud-gateway-industrial': ('quadri', 'Questo gateway non ha ventola: regge polvere e quadri elettrici.'),
 'unifi-g6-bullet': ('telecamere', 'La G6 Bullet guarda perimetri, parcheggi e cantieri e riconosce persone e veicoli.'),
 'unifi-g6-dome': ('telecamere', 'La G6 Dome è antivandalo: va bene per ingressi e zone di passaggio.'),
 'unifi-g6-turret': ('telecamere', 'La G6 Turret è compatta e si monta a soffitto o a parete, dentro e fuori.'),
 'unifi-g6-instant': ('telecamere', 'La G6 Instant è piccola e passa inosservata in uffici e negozi.'),
 'unifi-ai-pro': ('telecamere', 'La AI Pro tiene il dettaglio anche da lontano, per piazzali e ingressi importanti.'),
 'unifi-ai-lpr': ('accessi', 'La AI LPR legge le targhe per sbarre e parcheggi.'),
 'unifi-access-g2-reader': ('accessi', 'Il lettore G2 apre con badge, telefono o codice.'),
 'unifi-g4-doorbell-pro': ('accessi', 'Con il Doorbell Pro rispondi al campanello dal telefono.'),
 'unifi-superlink-entry': ('accessi', 'Il sensore SuperLink avvisa quando si apre una porta, una finestra o una cella.'),
 'unifi-registratore-unvr': ('registra', 'L’UNVR registra in sede, senza passare dal cloud di terzi.'),
 'unifi-dream-machine-pro': ('registra', 'La Dream Machine Pro è gateway, registratore e controllo di tutta la sede.'),
 'unifi-dream-machine-pro-max': ('registra', 'La Pro Max ha più capacità e due dischi, per sedi grandi.'),
 'unifi-switch-lite-8-poe': ('armadio', 'Il Lite 8 alimenta fino a quattro telecamere.'),
 'unifi-switch-lite-16-poe': ('armadio', 'Il Lite 16 ha otto porte alimentate per telecamere, access point e sensori.'),
 'unifi-switch-16-poe': ('armadio', 'Lo switch da 16 porte è senza ventole: può stare anche in ufficio.'),
 'unifi-switch-24-poe': ('armadio', 'Con 24 porte tiene insieme telecamere, access point e postazioni.'),
 'unifi-switch-pro-8-poe': ('armadio', 'Il Pro 8 è piccolo ma alimenta anche gli access point Wi-Fi 7.'),
 'unifi-switch-pro-max-16-poe': ('armadio', 'Il Pro Max 16 fa da centro stella, con porte da 2,5G per il Wi-Fi 7.'),
 'teltonika-swm280': ('armadio', 'L’SWM280 ha 24 porte, 12 alimentate, per capannoni con molte telecamere.'),
 'teltonika-tsw202': ('armadio', 'Il TSW202 alimenta telecamere e access point in cantieri, impianti e capannoni.'),
 'unifi-adattatore-poe-48v': ('montaggio', 'Alimenta una telecamera dove non c’è uno switch PoE.'),
 'unifi-base-inclinata-per-bullet': ('montaggio', 'Orienta la telecamera verso il punto che serve davvero.'),
 'unifi-protezione-da-sovratensione': ('montaggio', 'Protegge le telecamere esterne da fulmini e picchi sul cavo.'),
 'unifi-scatola-di-giunzione': ('montaggio', 'Tiene protetti i cavi delle telecamere a parete o su palo.'),
 'unifi-convertitore-poe-da-esterno': ('sensori', 'Il convertitore porta rete e corrente a sensori e piccoli apparati all’aperto.'),
 'unifi-access-point-u7-lite': ('wifi', 'L’U7 Lite è adatto a uffici e negozi piccoli.'),
 'unifi-access-point-u7-pro': ('wifi', 'L’U7 Pro va a soffitto in uffici, negozi e sale.'),
 'unifi-access-point-u7-pro-wall': ('wifi', 'L’U7 Pro Wall si monta a parete in camere, corridoi e stanze.'),
 'unifi-access-point-u7-pro-xg-nero': ('wifi', 'L’U7 Pro XG nero si nasconde sui soffitti scuri di hotel e negozi.'),
 'unifi-access-point-u7-pro-xgs-nero': ('wifi', 'L’U7 Pro XGS è per sale e ristoranti pieni di persone.'),
 'unifi-access-point-u7-outdoor': ('wifi', 'L’U7 Outdoor copre piazzali, terrazze e cantieri.'),
 'unifi-access-point-u7-pro-outdoor': ('wifi', 'L’U7 Pro Outdoor copre aree aperte grandi e collega edifici vicini.'),
 'unifi-switch-flex-mini': ('wifi', 'Il Flex Mini porta una presa di rete in più sulla scrivania.'),
 'unifi-cloud-gateway-ultra': ('firewall', 'Il Cloud Gateway Ultra è gateway e firewall per sedi e negozi piccoli.'),
 'teltonika-gh5200': ('persone', 'Il GH5200 ha il tasto SOS e si accorge se una persona cade.'),
}
def blocco(fam, frase):
    chip, h, serv, testo = F[fam]
    testo = testo.replace('[', f'<a href="{L[serv]}">').replace(']', '</a>')
    return ('<section class="sez"><div class="w"><div style="display:grid;gap:clamp(24px,4vw,64px);grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));align-items:end">'
      f'<div><span class="chipa" data-su>{chip}</span><h2 style="margin-top:16px;max-width:18ch" data-su>{h}</h2></div>'
      f'<div data-su="2"><p class="lead mu" style="max-width:56ch">{frase} {testo}</p><p class="btns" style="margin-top:26px"><a class="btn btn-m" href="/configuratore/">Chiedi un preventivo<i aria-hidden="true">↗</i></a></p></div></div></div></section>')
d = json.loads(J.read_text(encoding='utf8'))
MARCA = '<div class="chiaro">'
fatte = 0
for slug, (fam, frase) in P.items():
    f = R / 'prodotti' / slug / 'index.html'
    s = f.read_text(encoding='utf8'); b = blocco(fam, frase)
    if slug in d and MARCA + d[slug] in s: s = s.replace(MARCA + d[slug], MARCA, 1)
    assert s.count(MARCA + '<section class="sez"><div class="w"><span class="chipa" data-su>Cosa include') == 1, slug
    f.write_text(s.replace(MARCA, MARCA + b, 1), encoding='utf8'); d[slug] = b; fatte += 1
J.write_text(json.dumps(d, ensure_ascii=False, indent=1) + '\n', encoding='utf8')
senza = [p.parent.name for p in sorted((R / 'prodotti').glob('*/index.html')) if p.parent.name not in d]
print('schede aggiornate', fatte, '- senza riquadro', senza)
