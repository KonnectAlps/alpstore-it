#!/usr/bin/env python3
"""Genera le pagine settore dei pacchetti sensori (freddo, farmacie, cantine, industria).
Header e footer vengono presi da settori/freddo/index.html del commit di partenza (salvati in _tools/_shell.html)."""
import html, json, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
SHELL = (ROOT / "_tools" / "_shell.html").read_text()
HEAD, FOOT = SHELL.split("<!--MAIN-->")

OV = "margin: 0 0 16px; font-family: 'KA Mono', monospace; font-size: 12px; letter-spacing: 0.18em; color: #c4dfd8;"
H2 = "margin: 0 0 18px; font-weight: 700; font-size: 34px; line-height: 1.12; letter-spacing: -0.02em;"
CARD = "background:#111111;border:1px solid #363636;border-radius:16px;padding:24px;"
GRID = "display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;"
P = "color:#bdbdbd;font-size:17px;max-width:820px;margin:0 0 16px;"
CTA = "background: #c4dfd8; color: #000; text-decoration: none; font-weight: 600; padding: 15px 22px; border-radius: 10px; box-shadow: 0 8px 24px rgb(196 223 216 / 0.18);"
CTA2 = "color:#fff;border:1px solid #363636;text-decoration:none;font-weight:600;padding:15px 22px;border-radius:10px;"
EYE = '<a href="https://www.teltonika-gps.com/products/sensors-beacons/en12830/eye-sensor-en12830" rel="noopener" target="_blank">Teltonika EYE Sensor EN 12830</a>'
RUTX11 = '<a href="https://teltonika-networks.com/products/routers/rutx11" rel="noopener" target="_blank">Teltonika RUTX11</a>'
RUT956 = '<a href="https://teltonika-networks.com/products/routers/rut956" rel="noopener" target="_blank">Teltonika RUT956</a>'

SETTORI = [("energia", "Energia e impianti"), ("freddo", "Celle frigo e alimentare"), ("farmacie", "Farmacie"),
           ("cantine", "Cantine"), ("industria", "Industria: energia e macchine"), ("cantieri", "Cantieri"),
           ("flotte", "Flotte e mezzi"), ("hotel", "Hotel e strutture ricettive"), ("negozi", "Negozi e punti vendita"), ("telecamere", "Telecamere intelligenti")]
ALTRI = '<p style="margin:28px 0 0;color:#8c8c8c;">Altri settori: ' + " · ".join(
    f'<a href="/settori/{s}/">{n}</a>' for s, n in SETTORI) + "</p>"


def ov(t): return f'<p style="{OV}">{t}</p>'
def h2(t): return f'<h2 style="{H2}">{t}</h2>'
def p(t): return f'<p style="{P}">{t}</p>'


def cards(items):
    return f'<div style="{GRID}">' + "".join(
        f'<div style="{CARD}"><div style="font-weight:700;font-size:19px;margin-bottom:8px;">{a}</div>'
        f'<div style="color:#bdbdbd;font-size:15px;">{b}</div></div>' for a, b in items) + "</div>"


def steps(items):
    out = '<ol style="list-style:none;padding:0;margin:8px 0 0;display:grid;gap:14px;max-width:860px;">'
    for i, (a, b) in enumerate(items, 1):
        out += (f'<li style="display:flex;gap:18px;align-items:flex-start;{CARD}">'
                f'<span style="flex:none;width:36px;height:36px;border-radius:50%;background:#c4dfd8;color:#000;'
                f'display:flex;align-items:center;justify-content:center;font-weight:700;font-family:\'KA Mono\',monospace;">{i}</span>'
                f'<div><div style="font-weight:700;font-size:18px;margin-bottom:6px;">{a}</div>'
                f'<div style="color:#bdbdbd;font-size:15px;">{b}</div></div></li>')
    return out + "</ol>"


def table(head, rows):
    th = "".join(f'<th style="text-align:left;padding:12px 14px;border-bottom:1px solid #363636;font-family:\'KA Mono\',monospace;font-size:12px;letter-spacing:0.12em;color:#8c8c8c;font-weight:400;">{h}</th>' for h in head)
    tr = "".join("<tr>" + "".join(f'<td style="padding:14px;border-bottom:1px solid #262626;vertical-align:top;color:{"#fff" if j == 0 else "#bdbdbd"};">{c}</td>' for j, c in enumerate(r)) + "</tr>" for r in rows)
    return f'<div style="overflow-x:auto;"><table style="width:100%;border-collapse:collapse;font-size:15px;min-width:560px;"><thead><tr>{th}</tr></thead><tbody>{tr}</tbody></table></div>'


def price(box_title, big, small, lines, note):
    li = "".join(f'<li style="margin:6px 0;">{l}</li>' for l in lines)
    return (f'<div style="{CARD}border-color:#c4dfd8;max-width:620px;padding:32px;">'
            f'<div style="font-family:\'KA Mono\',monospace;font-size:12px;letter-spacing:0.18em;color:#c4dfd8;">{box_title}</div>'
            f'<div style="font-size:44px;font-weight:700;letter-spacing:-0.02em;margin:10px 0 4px;font-variant-numeric:tabular-nums;">{big}</div>'
            f'<div style="color:#bdbdbd;">{small}</div><ul style="color:#bdbdbd;padding-left:20px;margin:18px 0 0;">{li}</ul>'
            f'<p style="color:#8c8c8c;font-size:13px;margin:16px 0 0;">{note}</p></div>')


def sec(inner, alt=False, narrow=False):
    w = "900px" if narrow else "1200px"
    if alt:
        return (f'<section style="background:#0a0a0a;border-top:1px solid #262626;border-bottom:1px solid #262626;">'
                f'<div style="max-width: {w}; margin: 0 auto; padding: 64px 24px;">{inner}</div></section>')
    return f'<section style="max-width: {w}; margin: 0 auto; padding: 64px 24px;">{inner}</section>'


def faq(qs):
    return "".join(f'<details style="border-bottom:1px solid #262626;padding:18px 0;"><summary style="cursor:pointer;font-weight:600;font-size:18px;">{q}</summary>'
                   f'<p style="color:#bdbdbd;margin:12px 0 0;">{a}</p></details>' for q, a in qs)


def schema_svg(nodes):
    """Schema orizzontale: sensori -> gateway -> server -> telefono/portale."""
    w, bw, gap = 1000, 210, 53
    out = f'<svg viewBox="0 0 {w} 150" role="img" aria-label="Schema del servizio" style="width:100%;max-width:1000px;height:auto;margin:8px 0 0;font-family:\'KA Sans\',sans-serif;">'
    for i, (t, s) in enumerate(nodes):
        x = i * (bw + gap) + 2
        out += (f'<rect x="{x}" y="20" width="{bw}" height="110" rx="16" fill="#111111" stroke="{"#c4dfd8" if i in (1, 2) else "#363636"}"/>'
                f'<text x="{x + bw / 2}" y="68" text-anchor="middle" fill="#fff" font-size="19" font-weight="700">{t}</text>'
                f'<text x="{x + bw / 2}" y="96" text-anchor="middle" fill="#bdbdbd" font-size="14">{s}</text>')
        if i < len(nodes) - 1:
            ax = x + bw + 6
            out += f'<path d="M{ax} 75 H{ax + gap - 14}" stroke="#c4dfd8" stroke-width="2"/><path d="M{ax + gap - 14} 69 l10 6 -10 6z" fill="#c4dfd8"/>'
    return out + "</svg>"


def hero(over, t1, t2, sub, cta_label="Progetta la tua soluzione &gt;", second=None):
    sec2 = f'<a href="{second[1]}" style="{CTA2}">{second[0]}</a>' if second else ""
    return (f'<section style="max-width: 1200px; margin: 0 auto; padding: 64px 24px;padding-top:80px;">{ov(over)}'
            f'<h1 style="margin: 0; font-weight: 700; font-size: 52px; line-height: 1.05; letter-spacing: -0.03em; max-width: 920px;">{t1}<br><span style="color:#c4dfd8;">{t2}</span></h1>'
            f'<p style="margin: 22px 0 0; font-size: 19px; color: #bdbdbd; max-width: 760px;">{sub}</p>'
            f'<div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:30px;"><a href="/configuratore/" style="{CTA}">{cta_label}</a>{sec2}</div></section>')


def closing(qs, cta_label="Progetta la tua soluzione &gt;"):
    return (f'<section style="max-width:900px;margin:0 auto;padding:0 24px 88px;">{ov("DOMANDE FREQUENTI")}{h2("Prima di chiedere.")}{faq(qs)}{ALTRI}'
            f'<div style="margin-top:24px;"><a href="/configuratore/" style="{CTA}">{cta_label}</a></div></section>')


def page(slug, title, desc, body, qs, base="settori"):
    url = f"https://alpstore.it/{base}/{slug}/" if base else f"https://alpstore.it/{slug}/"
    head = HEAD
    head = re.sub(r"<title>.*?</title>", f"<title>{title}</title>", head, flags=re.S)
    head = re.sub(r'(<meta name="description" content=")[^"]*', lambda m: m.group(1) + html.escape(desc, quote=True), head)
    head = re.sub(r'(<meta property="og:title" content=")[^"]*', lambda m: m.group(1) + title, head)
    head = re.sub(r'(<meta property="og:description" content=")[^"]*', lambda m: m.group(1) + html.escape(desc, quote=True), head)
    head = head.replace("https://alpstore.it/settori/freddo/", url)
    ld = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
        {"@type": "Question", "name": re.sub("<[^>]+>", "", q), "acceptedAnswer": {"@type": "Answer", "text": re.sub("<[^>]+>", "", a)}} for q, a in qs]}
    head = re.sub(r'<script type="application/ld\+json">.*?</script>', lambda m: '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False) + "</script>", head, flags=re.S)
    d = (ROOT / base / slug) if base else (ROOT / slug)
    d.mkdir(parents=True, exist_ok=True)
    (d / "index.html").write_text(head + body + FOOT)


def lk(t, u): return f'<a href="{u}" rel="noopener" target="_blank">{t}</a>'
def tabella_incentivi(titolo, intro, extra=()):
    return sec(
    ov("CONTRIBUTI E INCENTIVI") + h2(titolo)
    + p(intro)
    + p("<strong style=\"color:#fff;\">Due modi di partire.</strong> A noleggio, con apparati nostri e un canone che comprende tutto: semplice, ma il noleggio non rientra negli incentivi sugli investimenti. Oppure acquistando gli apparati, anche in leasing, più il canone del solo servizio: così puoi usare iperammortamento e contributi. Per l'acquisto ti diamo dichiarazione di origine europea degli apparati, schede tecniche e descrizione dell'interconnessione per la perizia.")
    + table(["Misura", "Per chi", "Cosa prevede", "Dove informarsi"],
            [["Iperammortamento 2026–2028 (nazionale)", "Imprese in tutta Italia",
              "Maggiorazione del costo dei beni 4.0 interconnessi ai fini degli ammortamenti, per investimenti dal 1° gennaio 2026 al 30 settembre 2028; sostituisce i crediti d'imposta 4.0 e 5.0. Vantaggio fiscale solo se c'è un reddito imponibile.",
              lk("Decreto attuativo (MIMIT)", "https://www.mimit.gov.it/it/normativa/decreti-interministeriali/decreto-intermimisteriale-7-maggio-2026-modalita-attuative-delliperammortamento-2026") + "<br>" + lk("Guida Assolombarda", "https://www.assolombarda.it/servizi/fisco/guida-agevolazioni-fiscali/sezioni/transizione-5.0/iperammortamento/lagevolazione")],
             ["Crescita Trentino 2026 (Provincia di Trento)", "Imprese con sede in Trentino",
              "Contributo annuale per investimenti fissi, transizione energetica e altre misure, fino a 300.000 € di spesa per domanda (regime de minimis). Domande aperte dal 15 settembre 2026.",
              lk("Provincia autonoma di Trento", "https://www.provincia.tn.it/Servizi/Aiuto-annuale-Crescita-Trentino-L.p.-6-2023")],
             ["Bando ESG, energia e digitale (Camera di Commercio di Trento)", "Micro e PMI trentine",
              "70% di consulenza e formazione su digitale ed energia, fino a 9.000 €; hardware e software entro il 30% della spesa. Edizione 2026 chiusa a maggio, si attende la prossima.",
              lk("Camera di Commercio di Trento", "https://tn.camcom.it/sites/default/files/uploads/documents/ImpresaDigitale/Bandi/Scheda_sintetica%20Bando%20ESG%2C%20ENERGIA%20E%20DIGITALE%202026.pdf")],
             ["Voucher digitalizzazione I4.0 (Camera di Commercio di Bolzano)", "Micro e PMI altoatesine",
              "Fino al 40% delle spese per consulenza e tecnologie 4.0, tra cui Internet delle cose e monitoraggio dei dati energetici; contributo massimo 10.000 €, spesa minima 3.000 €. Ultima edizione 2025: verificare la nuova.",
              lk("Camera di Commercio di Bolzano", "https://www.bz.camcom.it/sites/default/files/uploaded_files/Altri_servizi/Amministrazione_trasparente/Ausschreibung_Bando%20Voucher%20PID%202025.pdf")]] + list(extra))
    + '<p style="color:#8c8c8c;font-size:13px;margin:14px 0 0;max-width:820px;">Informazioni verificate il 29/11/2026 sulle fonti indicate. Bandi e scadenze cambiano: controlla sempre la pagina ufficiale prima di investire. KonnectAlps non presenta domande di contributo per conto dei clienti.</p>',
    alt=True)


def incentivi(titolo=None, intro=None, extra=()):
    """Riquadro breve nelle pagine settore: tutti i dettagli stanno in /contributi/."""
    return sec(ov("CONTRIBUTI E INCENTIVI") + h2("Il progetto può rientrare negli incentivi.")
               + p("Iperammortamento nazionale, contributi della Provincia di Trento e voucher delle Camere di Commercio di Trento e Bolzano: se compri gli apparati, anche in leasing con la tua società di leasing, il progetto può rientrare negli incentivi per la digitalizzazione. Il noleggio è più semplice ma non rientra. Tutte le misure, come funzionano e i link alle fonti ufficiali sono in un'unica pagina.")
               + f'<div style="margin-top:8px;"><a href="/contributi/" style="{CTA2}">Contributi e incentivi &gt;</a></div>', alt=True)


W002 = [["Aiuti investimenti settore vino (Provincia di Trento)", "Cantine trentine", "40% degli investimenti in impianti e strutture di cantina per le PMI, anche per efficienza ed energia; richiesta minima 15.000 €. Conviene se la rete entra in un investimento più grande.", lk("Provincia autonoma di Trento", "https://www.provincia.tn.it/Servizi/Intervento-settoriale-Vino-Investimenti-W002-campagna-2025-2026")]]

# ---------------------------------------------------------------- FREDDO
freddo_qs = [
    ("Quanto costa?", "Il canone parte da 49 € al mese a sede con 3 sensori, gateway a due linee, allarmi, portale, registro e sorveglianza. L'avvio è di 399 € una tantum e comprende installazione, configurazione e i 3 sensori certificati. Ogni sensore in più costa 89 € una tantum e 5 € al mese. Il gateway resta nostro e lo sostituiamo noi se si guasta. Prezzi IVA esclusa."),
    ("I sensori sono certificati per l'HACCP?", f"Usiamo il {EYE}, conforme alla norma EN 12830 sui registratori di temperatura per la conservazione e il trasporto degli alimenti. Il piano di autocontrollo resta tuo o del tuo consulente: noi ti diamo misure affidabili e il registro pronto."),
    ("Serve il Wi-Fi o la linea del negozio?", "No. Il gateway ha due linee Alps IoT di operatori diversi: se una non prende, passa da solo all'altra. Funziona anche dove la rete del negozio non arriva o si spegne di notte."),
    ("Cosa succede se manca la corrente?", "Il gateway segnala subito la mancanza di corrente. I sensori sono a batteria e continuano a misurare; quando la corrente torna i dati arrivano nel portale e il registro resta completo."),
    ("Ogni quanto misura e chi riceve gli allarmi?", "Ogni sensore manda la temperatura ogni minuto, non ogni quarto d'ora. Gli allarmi arrivano con notifica e email alle persone che indichi tu, con orari diversi per giorno, notte e festivi; se nessuno conferma, l'avviso passa al responsabile. Ogni mattina arriva il riepilogo della notte."),
    ("Quanto dura la batteria dei sensori?", "Alcuni anni, secondo l'uso. Il portale avvisa con largo anticipo quando la batteria si sta esaurendo e la sostituiamo noi."),
    ("Quanto tempo serve per installarlo?", "Di solito mezza giornata per una sede con tre o quattro celle o banchi. Non servono lavori elettrici: il gateway si alimenta da una presa e i sensori si fissano dentro le celle."),
    ("C'è un vincolo di durata?", "No. Puoi disdire quando vuoi con una comunicazione scritta; gli apparati in noleggio tornano a noi."),
    ("Posso usarlo in più sedi?", "Sì. Ogni sede ha il suo kit e nel portale vedi tutte le sedi insieme, con gli allarmi di ognuna."),
    ("Le registrazioni si possono modificare?", "No. Le misure dei sensori non si possono cambiare. Puoi aggiungere note, per esempio cosa hai fatto dopo un allarme: ogni nota resta con nome, data e ora."),
    ("Il manuale HACCP lo fate voi?", "No: il piano di autocontrollo resta del tuo consulente HACCP. Noi gli diamo misure affidabili e il registro pronto; se non hai un consulente, possiamo indicartene uno della zona."),
]
freddo = (
    hero("SETTORI · CELLE FRIGO E ALIMENTARE", "Il registro delle temperature", "si compila da solo.",
         "Sensori certificati EN 12830 in celle, banchi e frigoriferi, un gateway con due linee mobili e allarmi sul telefono. Se di notte una cella si scalda lo sai subito, e a fine mese il registro HACCP è già pronto.",
         cta_label="Chiedi un sopralluogo &gt;", second=("Quanto costa", "#prezzo"))
    + sec(ov("IL PROBLEMA") + h2("Una cella che si ferma costa la merce, e spesso succede quando nessuno guarda.")
          + p("Il compressore si blocca il sabato sera, la porta resta socchiusa dopo lo scarico, un banco perde il freddo durante la notte. Il lunedì mattina la merce va buttata e il registro delle temperature, compilato a mano, non dice quando è cominciato il problema.")
          + cards([("Guasti di notte e nei festivi", "I problemi seri arrivano quando il negozio è chiuso e nessuno legge il termometro."),
                   ("Registri a mano", "Il foglio delle temperature si compila due volte al giorno: tra una lettura e l'altra non si sa cosa è successo."),
                   ("Wi-Fi che non arriva", "Celle e magazzini sono scatole di metallo: il segnale della rete interna spesso non passa."),
                   ("Merce e controlli", "Una cella persa vale centinaia o migliaia di euro di prodotto, più il tempo per spiegarlo ai controlli.")]), alt=True)
    + sec(ov("COME FUNZIONA") + h2("Misuriamo, sorvegliamo, ti avvisiamo.")
          + schema_svg([("Sensori", "celle, banchi, frigo"), ("Gateway", "due linee Alps IoT"), ("Nostro server", "dati in Italia"), ("Tu", "allarmi e registro")])
          + steps([("Installiamo i sensori", f"Un {EYE} in ogni cella, banco o frigorifero: misura la temperatura e l'apertura della porta, ed è conforme alla norma EN 12830."),
                   ("Il gateway porta i dati da noi", f"Un {RUTX11} raccoglie i sensori via Bluetooth e invia i dati con due linee Alps IoT di operatori diversi, dentro una rete privata. Non usa la rete del negozio."),
                   ("Sorvegliamo ogni minuto", "Ogni sensore manda la temperatura ogni minuto. Se esce dalle soglie che decidi tu, o se la porta resta aperta troppo a lungo, parte l'allarme."),
                   ("Ti avvisiamo, a chi serve e quando serve", "Notifica ed email alle persone giuste, con orari diversi per giorno, notte e festivi. Se il gateway va offline o manca la corrente lo vediamo anche noi."),
                   ("Il registro è pronto", "Nel portale trovi lo storico di ogni cella e a fine mese il registro in PDF da mostrare ai controlli o al tuo consulente HACCP.")]))
    + sec(ov("COSA VEDI") + h2("Tutto nel portale AlpStore.")
          + cards([("Temperature in tempo reale", "Ogni cella e ogni banco con la sua curva, le soglie e l'ultima lettura."),
                   ("Allarmi e storico", "Quando è scattato, quanto è durato, chi l'ha visto e cosa si è fatto."),
                   ("Registro mensile", "Il PDF con le temperature di tutte le celle, pronto da stampare o allegare."),
                   ("Stato degli apparati", "Batterie dei sensori, linee del gateway, ultima comunicazione."),
                   ("Più sedi", "Tutti i punti vendita in un'unica vista, con gli allarmi di ognuno."),
                   ("Accessi per persona", "Il responsabile vede tutto, il reparto solo le sue celle.")]), alt=True)
    + sec(ov("PERCHÉ NON UN SENSORE WI-FI DA 40 €") + h2("Il sensore costa poco. Il problema è chi ti avvisa quando serve.")
          + p("Esistono sensori da pochi euro che si collegano al Wi-Fi o a un telefono lasciato nel locale. Funzionano finché il Wi-Fi è acceso, il telefono è carico e qualcuno guarda l'app. Quando smettono di funzionare, di solito te ne accorgi dopo.")
          + table(["", "Sensore fai-da-te", "AlpStore"],
                  [["Connessione", "Wi-Fi del locale o telefono", "Due linee mobili proprie, cambio automatico"],
                   ["Se si spegne il router o il telefono", "Nessun dato e nessun allarme", "Il gateway non dipende dalla rete del locale"],
                   ["Sensori", "Generici", "Certificati EN 12830"],
                   ["Chi controlla che funzioni", "Tu", "Noi: vediamo sensori e linee ogni giorno"],
                   ["Installazione e guasti", "Fai da te", "Tecnico in Trentino-Alto Adige, sostituzione inclusa"],
                   ["Registro per i controlli", "Esportazione dati", "Registro mensile in PDF"]]))
    + sec(ov("SICUREZZA") + h2("Dati tuoi, rete privata.")
          + p("I gateway parlano solo con il nostro server, dentro una rete privata: nessun apparato è raggiungibile da internet. Le linee hanno il roaming bloccato. I dati stanno su server in Italia e sono tuoi: puoi scaricarli quando vuoi."), alt=True)
    + sec(ov("UNA NOTTE QUALSIASI") + h2("Cosa succede quando la cella si ferma alle 23:40.")
          + steps([("23:40 · il compressore si blocca", "La temperatura della cella comincia a salire. Il negozio è chiuso."),
                   ("23:58 · la soglia viene superata", "Il sensore lo misura al minuto. Dopo il ritardo che hai impostato, per evitare falsi allarmi all'apertura della porta, parte l'avviso."),
                   ("23:59 · arriva l'allarme", "Notifica ed email al reperibile della notte. Se nessuno conferma entro il tempo stabilito, l'avviso passa al responsabile."),
                   ("00:30 · si interviene", "Il reperibile chiama il frigorista o sposta la merce. Nel portale annota cosa ha fatto: la nota resta nel registro con nome e ora."),
                   ("07:30 · riepilogo del mattino", "Il responsabile trova nella mail il riassunto della notte: cosa è successo, quanto è durato, chi è intervenuto. La merce è salva.")]))
    + sec(ov("COME PARTIAMO") + h2("Dalla richiesta alla prima misura in pochi giorni.")
          + steps([("Ci scrivi", "Dal configuratore o per email: ti rispondiamo entro 48 ore lavorative."),
                   ("Sopralluogo gratuito", "Contiamo celle, banchi e frigoriferi, scegliamo dove mettere sensori e gateway e verifichiamo il segnale."),
                   ("Offerta chiara", "Canone, avvio e numero di sensori, senza vincolo di durata."),
                   ("Installazione", "Di solito mezza giornata, senza lavori elettrici. Impostiamo con te soglie, orari e persone da avvisare."),
                   ("Da subito nel portale", "Temperature, allarmi e, a fine mese, il primo registro in PDF.")]), alt=True)
    + f'<section id="prezzo" style="max-width: 1200px; margin: 0 auto; padding: 64px 24px;">{ov("QUANTO COSTA")}{h2("Un canone per sede, senza vincoli.")}'
    + p("<strong style=\"color:#fff;\">Canone da 49 € al mese a sede</strong>, con gateway a due linee, 3 sensori certificati, allarmi, portale, registro mensile e sorveglianza degli apparati. L'avvio comprende installazione, configurazione e sensori. Il prezzo esatto te lo diamo dopo il sopralluogo gratuito, in base a quante celle e banchi vuoi controllare. Il dettaglio è nelle domande frequenti qui sotto.")
    + f'<div style="margin-top:8px;"><a href="/configuratore/" style="{CTA}">Chiedi un sopralluogo &gt;</a></div>'
    + "</section>"
    + sec(ov("PER CHI") + h2("Dove c'è freddo da tenere sotto controllo.")
          + cards([("Negozi e supermercati", 'Celle, banchi e magazzini. <a href="/settori/negozi/">Negozi e punti vendita</a>'),
                   ("Hotel e ristoranti", 'Cucine, celle e frigoriferi bar. <a href="/settori/hotel/">Hotel e strutture ricettive</a>'),
                   ("Farmacie", 'Frigoriferi per vaccini e farmaci. <a href="/settori/farmacie/">Farmacie</a>'),
                   ("Laboratori e produttori", "Pasticcerie, macellerie, caseifici, cucine centralizzate e mense."),
                   ("Distributori automatici e frigo smart", "Frigoriferi self-service con apertura da app e inventario: su progetto."),
                   ("Frigoristi e rivenditori", 'Vendi il frigo, noi aggiungiamo il monitoraggio. <a href="/#partner">Diventa partner</a>')]), alt=True)
    + incentivi("Contributi e incentivi.", "Sensori, gateway e connessione possono rientrare negli incentivi nazionali e provinciali per la digitalizzazione. Qui sotto le misure in vigore o ricorrenti, con i link alle fonti ufficiali. Se e quanto spettano lo decide il tuo commercialista o consulente: noi ti diamo preventivo e documentazione tecnica.")
    + closing(freddo_qs)
)
page("freddo", "Monitoraggio temperature HACCP per celle frigo e banchi · AlpStore",
     "Sensori certificati EN 12830, gateway con due linee mobili, allarmi sul telefono e registro HACCP mensile. Canone da 49 € al mese a sede, sopralluogo gratuito.", freddo, freddo_qs)

# ---------------------------------------------------------------- FARMACIE
farm_qs = [
    ("Quanto costa?", 'Come il pacchetto <a href="/settori/freddo/">Freddo e HACCP</a>: canone da 49 € al mese per farmacia con 3 sensori, avvio di 399 € una tantum con installazione, configurazione e sensori. Prezzi IVA esclusa.'),
    ("Il registro vale per le ispezioni?", "Il registro riporta le temperature misurate da sensori conformi alla norma EN 12830, minuto per minuto. Le regole da rispettare le stabilisce l'autorità sanitaria: prima dell'installazione verifichiamo con te cosa ti chiedono nelle ispezioni e impostiamo il registro di conseguenza."),
    ("Posso avere il certificato di taratura del sensore?", "Sì, si può richiedere sui sensori della farmacia: lo indichiamo nell'offerta."),
    ("Chi riceve l'allarme di notte?", "Le persone che indichi tu, con notifica ed email, con orari diversi per apertura, chiusura e turni."),
    ("Funziona anche durante il turno di guardia?", "Sì: gli allarmi seguono gli orari che imposti, e il portale mostra sempre lo stato di ogni frigorifero."),
    ("Serve la rete della farmacia?", "No. Il gateway usa due linee mobili proprie, separate dalla rete della farmacia e dai suoi gestionali."),
]
farm = (
    hero("SETTORI · FARMACIE", "Il frigo dei vaccini", "non si guasta mai in orario d'apertura.",
         "Sensori certificati EN 12830 nei frigoriferi e nel magazzino, allarmi sul telefono di notte e nei festivi, registro delle temperature sempre pronto.",
         cta_label="Chiedi un sopralluogo &gt;", second=("Quanto costa", "/settori/freddo/#prezzo"))
    + sec(ov("IL PROBLEMA") + h2("Pochi gradi di troppo, e il farmaco non si può più dare.")
          + p("Vaccini, insuline e molti altri farmaci vanno conservati tra 2 e 8 °C. Se il frigorifero si ferma di notte o durante un ponte, la mattina non si sa da quanto tempo la temperatura era fuori. E il farmaco va buttato.")
          + cards([("Merce di valore", "Un solo frigorifero di vaccini o farmaci biologici può valere migliaia di euro."),
                   ("Notte e festivi", "Il guasto arriva quando la farmacia è chiusa."),
                   ("Controlli", "Servono registrazioni continue e affidabili, non due letture al giorno.")]), alt=True)
    + sec(ov("COME FUNZIONA") + h2("Lo stesso servizio del freddo, con le regole della farmacia.")
          + schema_svg([("Sensori", "frigo e magazzino"), ("Gateway", "due linee Alps IoT"), ("Nostro server", "dati in Italia"), ("Farmacista", "allarmi e registro")])
          + steps([("Sensori nei frigoriferi e nel magazzino", f"Un {EYE} in ogni frigorifero e uno nel magazzino: soglia 2–8 °C nei frigo, sotto i 25 °C in ambiente, o come prevede la tua procedura."),
                   ("Gateway indipendente", f"Un {RUTX11} con due linee mobili porta i dati al nostro server, senza toccare la rete e i gestionali della farmacia."),
                   ("Allarmi sui turni", "Notifica ed email al titolare e ai collaboratori che indichi, con orari diversi per apertura, chiusura e guardia."),
                   ("Registro e storico", "Storico minuto per minuto per ogni frigorifero e registro mensile in PDF, da conservare con la documentazione della farmacia.")]))
    + sec(ov("PREZZO") + h2("Come il pacchetto Freddo e HACCP.")
          + p('Canone da 49 € al mese per farmacia con 3 sensori; avvio di 399 € una tantum con installazione, configurazione e sensori; sensore in più 89 € una tantum e 5 € al mese. Tutti i dettagli nella pagina <a href="/settori/freddo/#prezzo">Freddo e HACCP</a>. Prezzi IVA esclusa, nessun vincolo di durata.'), alt=True)
    + incentivi("Contributi e incentivi.", "Sensori, gateway e connessione possono rientrare negli incentivi nazionali e provinciali per la digitalizzazione. Qui sotto le misure in vigore o ricorrenti, con i link alle fonti ufficiali. Se e quanto spettano lo decide il tuo commercialista o consulente: noi ti diamo preventivo e documentazione tecnica.")
    + closing(farm_qs)
)
page("farmacie", "Monitoraggio temperatura frigo farmaci e vaccini · AlpStore",
     "Sensori certificati EN 12830 per frigoriferi di farmaci e vaccini, allarmi di notte e nei festivi, registro delle temperature. Per farmacie, canone da 49 € al mese.", farm, farm_qs)

# ---------------------------------------------------------------- CANTINE
cant_qs = [
    ("Sostituite il nostro impianto o i nostri sensori?", "No. Impianti di fermentazione, sonde in vasca e gestionale restano quelli che hai, con i loro fornitori. Noi portiamo la connessione sicura che li fa funzionare da remoto."),
    ("I nostri dati passano dal vostro cloud?", "No. Non raccogliamo e non conserviamo i dati dei tuoi impianti: li portiamo, cifrati e su una rete privata, fino a dove decidi tu, il server dell'ufficio, il gestionale o il portale del fornitore dell'impianto."),
    ("Cosa succede se cade la linea principale?", "Il router passa da solo sulla linea mobile di riserva, con due SIM di operatori diversi. Gli allarmi degli impianti continuano ad arrivare. Se una linea cade lo vediamo anche noi e interveniamo."),
    ("Il fornitore dell'impianto può collegarsi per l'assistenza?", "Sì, solo quando lo autorizzi tu, con un accesso dedicato e registrato. Niente porte aperte su internet e niente programmi di accesso remoto lasciati sempre attivi."),
    ("Arriva il segnale fino in barricaia e in cantina interrata?", "Lo verifichiamo al sopralluogo. Di solito si porta la rete con un cavo o con punti di accesso dedicati agli impianti, separati da quelli degli ospiti."),
    ("Potete anche misurare la temperatura dove non c'è niente?", "Sì. Dove mancano sistemi di controllo, per esempio in barricaia, nei magazzini o in una piccola cantina, aggiungiamo i nostri sensori con allarmi sul telefono."),
    ("Quanto costa?", "Dipende dalle linee che servono, da quanta rete portare in cantina e da quanti impianti collegare. Il sopralluogo è gratuito; poi ti mandiamo un'offerta con canone mensile e installazione, senza vincolo di durata."),
    ("Ci sono contributi?", "Una rete per gli impianti può far parte di un investimento in impianti o strutture di cantina. In Trentino c'è l'<a href=\"https://www.provincia.tn.it/Servizi/Intervento-settoriale-Vino-Investimenti-W002-campagna-2025-2026\" rel=\"noopener\" target=\"_blank\">intervento settoriale Vino Investimenti</a> della Provincia. Ti diamo preventivo e documentazione tecnica; la pratica la segue il tuo consulente."),
]
cant = (
    hero("SETTORI · CANTINE", "La rete che tiene collegati", "i tuoi impianti, dalla vasca all'ufficio.",
         "Controllo della fermentazione, sonde in vasca, gestionale e allarmi funzionano solo se la connessione regge. Noi portiamo una rete sicura e sempre accesa fino in cantina, senza toccare i tuoi impianti e senza passare dal nostro cloud.",
         cta_label="Chiedi un sopralluogo &gt;")
    + sec(ov("IL PROBLEMA") + h2("Gli impianti sono moderni. La connessione spesso no.")
          + p("Molte cantine hanno già sistemi di controllo della fermentazione, sonde in vasca che mandano i dati in tempo reale e un gestionale collegato agli impianti. Ma la cantina è in campagna, la linea è debole, il Wi-Fi non arriva in barricaia e il fornitore entra da remoto con programmi lasciati sempre accesi. Quando la linea cade di notte in vendemmia, gli allarmi non arrivano a nessuno.")
          + cards([("Linea unica e debole", "Se cade, impianti, allarmi e gestionale restano isolati."),
                   ("Segnale che non arriva", "Barricaia, cantine interrate e locali tecnici sono schermati."),
                   ("Accessi remoti aperti", "Programmi di assistenza sempre attivi e porte aperte sono la prima via d'ingresso per un attacco."),
                   ("Rete mescolata", "Impianti, uffici e Wi-Fi degli ospiti sulla stessa rete.")]), alt=True)
    + sec(ov("COSA FACCIAMO") + h2("Solo la connessione, fatta bene.")
          + p("Non vendiamo impianti né sonde per il vino e non sostituiamo i tuoi fornitori. Facciamo il pezzo che nessuno di loro fa: la rete sicura su cui viaggiano i loro dati.")
          + steps([("Due linee, sempre accese", "Linea principale più linea mobile di riserva con due SIM di operatori diversi. Se una cade, il router passa da solo sull'altra."),
                   ("Rete separata per gli impianti", "Impianti di cantina, uffici e Wi-Fi degli ospiti su reti separate: un problema su una non tocca le altre."),
                   ("Dati dritti a destinazione", "I dati degli impianti viaggiano cifrati su una rete privata fino a dove decidi tu: server dell'ufficio, gestionale o portale del fornitore. Non passano dal nostro cloud e non li conserviamo."),
                   ("Accesso per l'assistenza, solo su richiesta", "Il fornitore dell'impianto entra quando lo autorizzi tu, con un accesso dedicato e registrato. Nessuna porta aperta su internet."),
                   ("Sorveglianza", "Il nostro centro di controllo vede linee e router ogni giorno e ti avvisa se qualcosa non va, prima che te ne accorga dagli impianti.")])
          + schema_svg([("Impianti", "vasche, freddo, sonde"), ("Router sicuro", "due linee, rete separata"), ("Rete privata", "cifrata, senza cloud"), ("Destinazione", "ufficio, gestionale, fornitore")]))
    + sec(ov("CON CHI FUNZIONA") + h2("Con gli impianti che hai già.")
          + p("Sistemi di controllo della fermentazione, sonde in vasca collegate a una centralina, gestionali di cantina collegati agli impianti, gruppi frigo con telecontrollo: se hanno bisogno di internet o di una rete, li colleghiamo noi. Lavoriamo insieme al tuo installatore e al tuo fornitore dell'impianto.")
          + cards([("Controllo fermentazione", "Il sistema di supervisione raggiungibile da remoto e i suoi allarmi sul telefono."),
                   ("Sonde in vasca", "La centralina delle sonde sempre collegata, anche se la linea principale cade."),
                   ("Gestionale di cantina", "Il collegamento tra impianti e gestionale per tracciabilità e requisiti 4.0."),
                   ("Enoturismo", "Wi-Fi per gli ospiti, pagamenti e telecamere, separati dalla rete degli impianti.")]), alt=True)
    + sec(ov("DOVE MANCA TUTTO") + h2("Sensori nostri, solo dove servono.")
          + p(f"In barricaia, nei magazzini o in una piccola cantina senza sistemi di controllo possiamo aggiungere i nostri sensori di temperatura e umidità ({EYE}) con allarmi sul telefono, sulla stessa connessione. È un'aggiunta, non l'obbligo.")
          + p(f"Router {RUT956} o {RUTX11} gestiti da noi, linee Alps IoT di operatori diversi, rete privata. Prezzo su progetto, IVA esclusa, senza vincolo di durata."))
    + sec(ov("COME LAVORIAMO") + h2("Sopralluogo, rete, vendemmia.")
          + steps([("Sopralluogo gratuito", "Vediamo linee, segnale, impianti da collegare e chi li segue."),
                   ("Progetto e offerta", "Linee, router, rete in cantina e accessi per i fornitori, con canone mensile e installazione."),
                   ("Installazione prima della vendemmia", "Lavoriamo con il tuo installatore e i fornitori degli impianti, senza fermare la cantina."),
                   ("Rete sorvegliata", "Da quel momento linee e router li controlliamo noi, anche di notte in vendemmia.")]), alt=True)
    + incentivi("Contributi e incentivi.", "Sensori, gateway e connessione possono rientrare negli incentivi nazionali e provinciali per la digitalizzazione. Qui sotto le misure in vigore o ricorrenti, con i link alle fonti ufficiali. Se e quanto spettano lo decide il tuo commercialista o consulente: noi ti diamo preventivo e documentazione tecnica.", W002)
    + closing(cant_qs, "Chiedi un sopralluogo &gt;")
)
page("cantine", "Connettività sicura per cantine e impianti di vinificazione · AlpStore",
     "Rete sicura e sempre accesa per gli impianti di cantina: doppia linea con backup mobile, rete separata, dati cifrati senza cloud intermedio, accessi controllati per i fornitori. In Trentino-Alto Adige.", cant, cant_qs)

# ---------------------------------------------------------------- INDUSTRIA

ind_qs = [
    ("Quanto costa?", "Dipende da quanti contatori, macchine e sensori vuoi collegare. Il sopralluogo è gratuito; poi ti mandiamo un'offerta con installazione e canone mensile."),
    ("Dovete collegarvi alla nostra rete o ai PLC?", "No. Il gateway usa le sue linee mobili e legge contatori e contatti con cavi propri. Non entra nella rete aziendale e non comanda le macchine: le osserva."),
    ("Rientra negli incentivi 4.0?", "La raccolta automatica dei dati di macchine e impianti è uno dei requisiti di interconnessione richiesti dagli incentivi per i beni 4.0. Ti diamo documentazione tecnica e preventivo; la valutazione fiscale la fa il tuo commercialista."),
    ("Posso partire da poco?", "Sì. Si comincia anche da un quadro elettrico o da una macchina e si aggiunge il resto quando serve."),
    ("Chi vede i dati?", "Le persone che indichi tu, ognuna con i suoi accessi al portale. I dati stanno su server in Italia e sono tuoi."),
]
ind = (
    hero("SETTORI · INDUSTRIA", "Quanto consuma ogni reparto.", "Quando si ferma ogni macchina.",
         "Contatori di energia sui quadri, stato delle macchine, temperature di magazzini e locali tecnici: un gateway con due linee mobili raccoglie tutto senza toccare la tua rete. Su progetto.",
         cta_label="Chiedi un sopralluogo &gt;")
    + sec(ov("IL PROBLEMA") + h2("La bolletta arriva a fine mese, i fermi si scoprono dopo.")
          + p("Molte aziende conoscono il consumo totale ma non quello di ogni reparto o macchina, e scoprono un fermo solo quando qualcuno passa a guardare. Collegare le macchine alla rete aziendale fa paura, e spesso è giusto così.")
          + cards([("Costi energetici", "Non si sa dove va l'energia, quindi non si sa dove risparmiare."),
                   ("Fermi non visti", "Una macchina ferma di notte o nel weekend è produzione persa."),
                   ("Rete aziendale", "Collegare impianti vecchi alla rete d'ufficio apre rischi di sicurezza.")]), alt=True)
    + sec(ov("TRE PROGETTI") + h2("Si parte da uno, si aggiunge il resto.")
          + steps([("Consumi energetici", "Contatori trifase Modbus sui quadri, letti ogni minuto: consumi per reparto e per macchina, picchi, costo stimato e report mensile."),
                   ("Stato delle macchine", "Contatti di marcia, fermo e allarme sugli ingressi del gateway: ore di lavoro, fermi, avviso al responsabile."),
                   ("Ambienti e impianti", f"Temperatura e umidità di magazzini e locali tecnici ({EYE}), aria compressa, pompe: allarme in caso di guasto.")])
          + schema_svg([("Contatori e sensori", "quadri e macchine"), ("Gateway", "RUT956, due linee"), ("Nostro server", "dati in Italia"), ("Responsabile", "report e allarmi")]))
    + sec(ov("SICUREZZA") + h2("Fuori dalla tua rete, per scelta.")
          + p(f"Il gateway ({RUT956}) ha linee mobili proprie e parla solo con il nostro server, dentro una rete privata. Non è collegato alla rete aziendale e non comanda le macchine: le osserva. Nessun apparato è raggiungibile da internet."), alt=True)
    + sec(ov("COME LAVORIAMO") + h2("Sopralluogo, progetto, dati.")
          + steps([("Sopralluogo gratuito", "Vediamo quadri, macchine e cosa vuoi misurare."),
                   ("Progetto e offerta", "Contatori, sensori, installazione e canone mensile; documentazione tecnica utile anche per gli incentivi 4.0."),
                   ("Installazione", "Lavoriamo sui quadri con il tuo elettricista, senza fermare la produzione dove possibile."),
                   ("Report e allarmi", "Dal primo giorno nel portale; ogni mese il report dei consumi.")])
          + p("Prezzo su progetto, IVA esclusa, senza vincolo di durata."))
    + incentivi("Un progetto 4.0 può costare meno di quanto pensi.", "La raccolta automatica dei dati di macchine e impianti è proprio l'«interconnessione» che chiedono gli incentivi per i beni 4.0. Qui sotto le misure in vigore o ricorrenti, con i link alle fonti ufficiali. Se e quanto spettano lo decide il tuo commercialista o consulente: noi ti diamo preventivo, schede tecniche e una descrizione del progetto pronta da allegare.")
    + closing(ind_qs, "Chiedi un sopralluogo &gt;")
)
page("industria", "Monitoraggio consumi energetici e stato macchine · AlpStore",
     "Contatori di energia, stato delle macchine e sensori ambientali con un gateway a due linee mobili, fuori dalla rete aziendale. Per aziende e industria, su progetto.", ind, ind_qs)
print("ok")


# ---------------------------------------------------------------- TELECAMERE
UNIFI = lk("telecamere UniFi con funzioni AI", "https://ui.com/physical-security/special-devices/ai-enhancements")
tele_qs = [
    ("Le immagini vanno nel cloud?", "No. Video, registrazioni e conteggi restano in azienda, sul videoregistratore e sul nostro piccolo server installato da te. Fuori escono solo i numeri e gli avvisi che decidi tu, attraverso un collegamento cifrato."),
    ("Il conteggio è preciso?", "Dipende da luce, inquadratura e da quanto gli animali o le persone si sovrappongono. Per questo partiamo sempre da una prova sul posto: confrontiamo il conteggio della telecamera con il tuo e ti diciamo con onestà quanto è affidabile prima di andare avanti."),
    ("Posso mettere telecamere dove lavorano i dipendenti?", "Sì, ma con le regole giuste. Le telecamere che possono riprendere i lavoratori richiedono un accordo sindacale o l'autorizzazione dell'Ispettorato del lavoro (articolo 4 dello Statuto dei lavoratori), oltre a cartelli e informativa privacy. Le usiamo per sicurezza, processi e beni, non per controllare le persone, e ti aiutiamo a impostarle in questo modo."),
    ("Funziona in una stalla o in un alpeggio senza fibra?", "Sì. Colleghiamo telecamere e sensori con un router a due linee mobili; dove non c'è corrente si valuta un impianto con pannello solare e batteria. È il nostro lavoro di tutti i giorni: portare la connessione dove gli altri non arrivano."),
    ("Che telecamere usate?", f"Usiamo {UNIFI}, che riconoscono persone, veicoli e animali, con videoregistratore in sede. Il conteggio e le regole su misura sono un nostro lavoro sui flussi video, fatto in locale."),
    ("Si collega ai sensori di temperatura e agli altri allarmi?", "Sì. Telecamere, sensori di temperatura, consumi e porte finiscono in un unico portale: per esempio, se la cella frigo si scalda vedi anche la porta rimasta aperta."),
    ("Quanto costa?", "Dipende dal numero di telecamere, dal luogo e da cosa vuoi contare o controllare. Facciamo un sopralluogo e ti diamo un preventivo, a noleggio o in acquisto."),
]
tele = (
    hero("TELECAMERE INTELLIGENTI", "Telecamere che lavorano,", "non solo che registrano.",
         "Contare gli animali che rientrano in stalla, le persone che entrano in negozio, i mezzi che escono dal cantiere. Telecamere con intelligenza artificiale usata per il lavoro: contare, controllare, avvisare. Con i dati che restano in azienda.",
         cta_label="Chiedi un sopralluogo &gt;")
    + sec(ov("PERCHÉ") + h2("L'intelligenza artificiale serve a questo.")
          + p("Una telecamera tradizionale registra e basta: qualcuno deve guardare le immagini. Una telecamera con l'AI riconosce cosa succede e lo trasforma in un numero o in un avviso: quanti capi sono rientrati, quante persone in coda alla cassa, un mezzo in una zona vietata, un furgone in cantiere di notte.")
          + p("Noi aggiungiamo quello che di solito manca: la connessione sicura anche dove non c'è la fibra, l'elaborazione in locale senza mandare i video nel cloud e un unico portale con telecamere e sensori insieme."), alt=True)
    + sec(ov("STALLE E ALLEVAMENTI") + h2("Sai quanti capi ci sono, senza contarli a mano.")
          + cards([("Conteggio dei capi", "La telecamera sul passaggio conta gli animali che entrano ed escono e la sera ti dice se manca qualcuno."),
                   ("Ambiente della stalla", "Temperatura e umidità con i sensori, con avvisi se si esce dai valori."),
                   ("Allarmi notturni", "Movimenti fuori orario, persone o veicoli dove non devono esserci: ricevi un avviso con l'immagine."),
                   ("Alpeggi e malghe", "Telecamere e sensori anche in quota, collegati in 4G/5G con due operatori; dove serve, con pannello solare e batteria.")]))
    + sec(ov("ALTRI USI") + h2("Lo stesso sistema, per lavori diversi.")
          + cards([("Negozi e supermercati", "Ingressi per fascia oraria, code alle casse, e nello stesso portale le temperature di celle e banchi."),
                   ("Cantieri", "Mezzi e persone che entrano ed escono, presenze fuori orario, protezione del materiale."),
                   ("Magazzini e industria", "Muletti in zone vietate, porte e portoni lasciati aperti, insieme ai consumi delle macchine."),
                   ("Hotel, camping e parcheggi", "Posti liberi, accessi dei veicoli, aree comuni sotto controllo.")]), alt=True)
    + sec(ov("COME FUNZIONA") + h2("Dal sopralluogo ai numeri.")
          + schema_svg([("Telecamere", "con AI a bordo"), ("Elaborazione", "in sede, senza cloud"), ("Connessione", "cifrata, 2 operatori"), ("Portale", "numeri e avvisi")])
          + steps([("Sopralluogo", "Guardiamo cosa vuoi contare o controllare, la luce, i punti di passaggio e la connessione disponibile."),
                   ("Prova sul posto", "Montiamo una telecamera e confrontiamo i suoi conteggi con i tuoi, per sapere quanto sono affidabili."),
                   ("Installazione", "Telecamere, videoregistratore, rete e connessione, tutto configurato da noi."),
                   ("Regole e avvisi", "Decidi tu cosa contare, quando avvisare e chi riceve gli avvisi."),
                   ("Assistenza", "Monitoriamo apparati e connessione e interveniamo se qualcosa smette di funzionare.")]))
    + sec(ov("SICUREZZA E PRIVACY") + h2("Immagini in azienda, regole rispettate.")
          + cards([("Niente video nel cloud", "Le registrazioni restano sul videoregistratore in sede; fuori escono solo numeri e avvisi."),
                   ("Rete separata", "Le telecamere stanno su una rete separata da quella dei computer, protetta dal nostro router."),
                   ("Accessi controllati", "Ogni utente vede solo ciò che gli serve, con accesso cifrato."),
                   ("Regole per i lavoratori", "Dove le telecamere possono riprendere i dipendenti servono accordo sindacale o autorizzazione dell'Ispettorato: lo impostiamo con te dall'inizio.")]), alt=True)
    + sec(ov("CONTRIBUTI E INCENTIVI") + h2("Incentivi: cosa può rientrare.")
          + p("Le telecamere UniFi sono prodotte soprattutto in Vietnam e in Cina, quindi di norma non rientrano nell'iperammortamento nazionale, che dal 2026 richiede beni prodotti nell'Unione europea o nello Spazio economico europeo (fa fede l'etichetta di ogni apparato). Router e sensori Teltonika invece sono prodotti nell'Unione europea. Per un progetto completo di digitalizzazione si possono valutare anche i voucher delle Camere di Commercio di Trento e di Bolzano: le regole cambiano da bando a bando, quindi la conferma va sempre chiesta al tuo commercialista.")
          + f'<div style="margin-top:8px;"><a href="/contributi/" style="{CTA2}">Contributi e incentivi &gt;</a></div>', alt=True)
    + closing(tele_qs, "Chiedi un sopralluogo &gt;")
)
page("telecamere", "Telecamere intelligenti con AI per contare bestiame, persone e mezzi · AlpStore",
     "Telecamere con intelligenza artificiale per il lavoro: conteggio del bestiame in stalla e in alpeggio, ingressi nei negozi, mezzi in cantiere. Dati in azienda, connessione 4G/5G sicura, in Trentino e Alto Adige.", tele, tele_qs)
print("ok tele")


# ---------------------------------------------------------------- CONTRIBUTI
contr_qs = [
    ("Il noleggio rientra negli incentivi?", "No. Iperammortamento e contributi sugli investimenti valgono per beni comprati o presi in leasing finanziario. Con il noleggio gli apparati restano nostri: è più semplice, ma niente incentivi."),
    ("Posso usare la mia società di leasing?", "Sì, quella con cui fai già auto o macchinari. Ti facciamo il preventivo, la tua società di leasing lo approva, noi fatturiamo gli apparati a lei e tu paghi la rata. Il canone del servizio lo fatturiamo a te come sempre. Alcune società hanno un importo minimo: per un solo kit piccolo conviene inserirlo in un leasing più grande."),
    ("Il canone del servizio rientra?", "Di solito no, perché è un servizio e non un bene. Fa eccezione, nei limiti del bando, il voucher della Camera di Commercio di Bolzano, che ammette anche i costi di connessione durante il progetto."),
    ("Gli apparati sono prodotti in Europa?", "Gateway e sensori Teltonika sono prodotti nell'Unione europea: per l'iperammortamento ti diamo la dichiarazione di origine del produttore."),
    ("Chi fa la domanda e la perizia?", "La domanda la fa la tua azienda, di solito con il commercialista o un consulente; la perizia un ingegnere o un perito. Noi forniamo preventivo, schede tecniche, descrizione dell'interconnessione e verbale di consegna e collaudo."),
    ("Mi garantite che spetta?", "No. Se e quanto spetta lo stabilisce il tuo commercialista in base alla tua situazione e alle regole in vigore. Noi ti diamo tutto quello che serve dal lato tecnico."),
]
contr = (
    hero("CONTRIBUTI E INCENTIVI", "Sensori e connessione,", "con gli incentivi giusti.",
         "Le misure nazionali e locali per la digitalizzazione delle imprese in Trentino e in Alto Adige, spiegate in modo semplice, con i link alle fonti ufficiali. E come scegliere tra noleggio, acquisto e leasing.",
         cta_label="Chiedi un sopralluogo &gt;")
    + sec(ov("DUE STRADE") + h2("Noleggio, oppure acquisto o leasing.")
          + cards([("Noleggio", "Apparati nostri, un canone che comprende tutto, nessun pensiero. Non rientra negli incentivi sugli investimenti."),
                   ("Acquisto", "Compri gateway e sensori, paghi a parte il canone del solo servizio. Gli apparati possono rientrare in iperammortamento e contributi."),
                   ("Leasing", "Con la tua società di leasing: noi fatturiamo a lei, tu paghi la rata. Il bene in leasing può rientrare negli incentivi come l'acquisto.")]), alt=True)
    + tabella_incentivi("Le misure in vigore o ricorrenti.", "Qui sotto le misure che possono riguardare sensori, gateway e connessione per la tua azienda. Ognuna ha regole sue: leggi sempre la fonte ufficiale e chiedi conferma al tuo commercialista.", W002)
    + sec(ov("COME FUNZIONA") + h2("Dal preventivo alla perizia.")
          + steps([("Sopralluogo e progetto", "Vediamo cosa misurare e come collegarlo, e scriviamo la descrizione del progetto."),
                   ("Preventivo per l'acquisto o il leasing", "Apparati e installazione da una parte, canone del servizio dall'altra."),
                   ("Domanda e perizia", "Il tuo commercialista o consulente segue la domanda; il perito attesta caratteristiche e interconnessione con i nostri documenti."),
                   ("Installazione e collaudo", "Installiamo, colleghiamo e firmiamo con te il verbale di consegna e collaudo."),
                   ("Dati dal primo giorno", "L'interconnessione è attiva: i dati arrivano dove servono e restano documentati.")]))
    + sec(ov("I NOSTRI DOCUMENTI") + h2("Tutto il lato tecnico lo prepariamo noi.")
          + cards([("Preventivo dettagliato", "Apparati, installazione e servizio separati, come chiedono bandi e società di leasing."),
                   ("Schede tecniche", "Di gateway, sensori e linee."),
                   ("Origine europea", "Dichiarazione del produttore sull'origine degli apparati."),
                   ("Interconnessione", "Descrizione di come i dati partono, viaggiano e arrivano, utile alla perizia."),
                   ("Verbale di consegna e collaudo", "Firmato con te alla fine dell'installazione.")]), alt=True)
    + closing(contr_qs, "Chiedi un sopralluogo &gt;")
)
page("contributi", "Contributi e incentivi per sensori IoT e digitalizzazione in Trentino e Alto Adige · AlpStore",
     "Iperammortamento, Crescita Trentino, voucher delle Camere di Commercio di Trento e Bolzano e aiuti al settore vino: come usarli per sensori, gateway e connessione. Noleggio, acquisto o leasing.", contr, contr_qs, base="")
