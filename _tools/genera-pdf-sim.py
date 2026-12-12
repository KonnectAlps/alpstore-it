#!/usr/bin/env python3
"""PDF AS-01 (condizioni d'uso della connettività) e AS-02 (modulo d'ordine) nello stile AlpStore: chiaro, colori pastello
(Ezio, 12/12/2026, «lo stesso stile» del pannello Frigo). AS-01 prende il testo dalla pagina /condizioni-sim/ così com'è:
pagina e PDF dicono sempre la stessa cosa (stessa revisione). AS-02 è il modulo da firmare.
Uso: python3 _tools/genera-pdf-sim.py     (serve Playwright con Chromium)"""
import html as H, os, re
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
e = H.escape
FONTS = 'file://' + os.path.join(ROOT, 'fonts')
AS02_REV, AS02_DATA = '3', '12/12/2026'

CSS = """
@font-face{font-family:Roboto;src:url(%(f)s/roboto-400.woff2);font-weight:400}
@font-face{font-family:Roboto;src:url(%(f)s/roboto-500.woff2);font-weight:500}
@font-face{font-family:Roboto;src:url(%(f)s/roboto-700.woff2);font-weight:700}
@font-face{font-family:"KA Mono";src:url(%(f)s/ka-mono-400.woff2);font-weight:400}
@font-face{font-family:"Big Shoulders Display";src:url(%(f)s/bsd-700.woff2);font-weight:700}
@page{size:A4;margin:16mm 15mm 18mm}
*{box-sizing:border-box}
body{margin:0;font:10pt/1.55 Roboto,Arial,sans-serif;color:#1c1f1d;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.testa{background:#f5f6f3;border:1px solid #e3e6e2;border-radius:16px;padding:18px 20px 16px;margin-bottom:16px}
.marchio{display:flex;align-items:center;gap:9px;font-weight:700;font-size:12pt}
.marchio i{width:24px;height:24px;border-radius:50%%;background:#c4dfd8;display:inline-flex;align-items:center;justify-content:center;font-style:normal;font-size:11pt;color:#000}
.ov{font:8pt "KA Mono",monospace;letter-spacing:.16em;text-transform:uppercase;color:#5f6663}
h1{font:700 26pt/1.02 "Big Shoulders Display",Roboto,sans-serif;margin:12px 0 6px;color:#111311}
.sub{color:#454a47;margin:0 0 12px}
.meta{display:flex;gap:8px;flex-wrap:wrap}
.chip{border-radius:999px;padding:3px 10px;font:8pt "KA Mono",monospace;letter-spacing:.06em;color:#141414}
.c1{background:#c4dfd8}.c2{background:#b8e4ff}.c3{background:#faffa1}.c4{background:#ffcdaf}
h2{font:700 13pt/1.2 Roboto,sans-serif;margin:16px 0 6px;display:flex;gap:8px;align-items:baseline;break-after:avoid;color:#111311}
h2 .n{font:8.5pt "KA Mono",monospace;background:#c4dfd8;border-radius:6px;padding:2px 6px}
p{margin:0 0 7px} ul,ol{margin:0 0 8px;padding-left:16px} li{margin:2px 0} li::marker{color:#2f7f6d}
a{color:#1f6a58}
table{width:100%%;border-collapse:separate;border-spacing:0;border:1px solid #e3e6e2;border-radius:12px;overflow:hidden;margin:6px 0 10px;font-size:9pt;break-inside:avoid}
th{background:#f5f6f3;text-align:left;font:8pt "KA Mono",monospace;letter-spacing:.08em;text-transform:uppercase;color:#5f6663;padding:7px 9px;border-bottom:1px solid #e3e6e2}
td{padding:7px 9px;border-bottom:1px solid #eef0ed;vertical-align:top}
tr:last-child td{border-bottom:0}
td:first-child{font-weight:500;color:#111311}
.nota{background:#faffa1;border-radius:12px;padding:8px 11px;margin:8px 0;break-inside:avoid}
.campo td{height:30px}.campo td:first-child{width:38%%;font:8pt "KA Mono",monospace;letter-spacing:.06em;text-transform:uppercase;color:#454a47}
.campo small{display:block;text-transform:none;letter-spacing:0;font-family:Roboto,sans-serif;color:#5f6663}
.righe td{height:26px}
.casella{display:flex;gap:9px;align-items:flex-start;margin:5px 0;break-inside:avoid}
.casella b{flex:none;width:13px;height:13px;border:1.5px solid #141414;border-radius:3px;margin-top:2px}
.firme{display:grid;grid-template-columns:1fr 1fr;gap:12px;break-inside:avoid}
.firme>div{border:1px solid #e3e6e2;border-radius:12px;padding:10px 12px}
.firme .r{border-bottom:1px solid #c9cdc9;height:24px;margin-bottom:10px}
.firme .t{font-weight:700;margin-bottom:8px}
.firme .l{font:7.5pt "KA Mono",monospace;letter-spacing:.06em;text-transform:uppercase;color:#5f6663;margin-bottom:0}
.salto{break-before:page}
""" % {'f': FONTS}


def piede(codice, rev, data):
    s = 'font:7pt Roboto,Arial,sans-serif;color:#5f6663;width:100%;padding:0 15mm;display:flex;justify-content:space-between'
    return (f'<div style="{s}"><span>AlpStore è un marchio di KonnectAlps S.r.l. · Via Praga 5 · 38121 Trento (TN) · P.IVA 02805640220</span>'
            f'<span>{codice} · Rev. {rev} · {data} · Pag. <span class="pageNumber"></span>/<span class="totalPages"></span></span></div>')


def testa(ov, titolo, codice, rev, data):
    return (f'<div class="testa"><div class="marchio"><i>Λ</i>AlpStore<span class="ov" style="margin-left:6px">by KonnectAlps</span></div>'
            f'<div class="ov" style="margin-top:12px">{e(ov)}</div><h1>{e(titolo)}</h1>'
            f'<p class="sub">Connettività IoT 4G · NB-IoT · Connessione 5G</p>'
            f'<div class="meta"><span class="chip c1">Codice {codice}</span><span class="chip c2">Rev. {rev} · {data}</span>'
            f'<span class="chip c3">Fornitore KonnectAlps S.r.l.</span><span class="chip c4">Solo imprese con partita IVA</span></div></div>')


def as01():
    s = BeautifulSoup(open(os.path.join(ROOT, 'condizioni-sim/index.html'), encoding='utf-8').read(), 'html.parser')
    corpo = s.select_one('.doc-corpo')
    testo = corpo.get_text(' ', strip=True)
    m = re.search(r'Rev\.\s*(\d+) del ([0-9/]+)', testo)
    rev, data = m.group(1), m.group(2)
    for t in corpo.select('.lead'):  # la prima riga della pagina rimanda ai PDF: nel PDF non serve
        t.decompose()
    for tag in corpo.find_all(True):
        for a in ('class', 'id', 'style'):
            if a in tag.attrs and not (a == 'class' and 'n' in tag.get('class', [])):
                del tag.attrs[a]
    for d in corpo.find_all('div'):
        d.unwrap()
    for h in corpo.find_all('h2'):  # «00 · Titolo» → numero nel riquadro
        mm = re.match(r'^\s*(\d\d)\s*·\s*(.*)$', h.get_text(' ', strip=True))
        if mm:
            h.clear(); n = s.new_tag('span', attrs={'class': 'n'}); n.string = mm.group(1); h.append(n); h.append(' ' + mm.group(2))
    for p in corpo.find_all('p'):
        if p.get_text(strip=True).startswith('Solo dati'):
            p['class'] = 'nota'
    body = testa('Condizioni d’uso', 'Condizioni d’uso delle linee IoT e della Connessione 5G', 'AS-01', rev, data) + corpo.decode_contents()
    return body, rev, data, testo


def campo(nome, nota=''):
    return f'<tr><td>{e(nome)}{f"<small>{e(nota)}</small>" if nota else ""}</td><td></td></tr>'


def as02():
    r, d = AS02_REV, AS02_DATA
    x = testa('Modulo d’ordine', 'Modulo d’ordine delle linee IoT', 'AS-02', r, d)
    x += ('<h2><span class="n">00</span> Oggetto</h2><p>Ordine di linee AlpStore (scheda fisica o integrata, inclusa nell’apparato o nel progetto) '
          'alle <strong>Condizioni d’uso AS-01</strong> e all’offerta indicata qui sotto. Con questo modulo il Cliente fornisce anche i dati richiesti dalla legge per l’identificazione.</p>')
    x += '<h2><span class="n">01</span> Dati del cliente</h2><table class="campo">' + ''.join([
        campo('Ragione sociale'), campo('Partita IVA'), campo('Sede legale'), campo('PEC'),
        campo('Legale rappresentante', 'Nome, cognome, codice fiscale'),
        campo('Documento d’identità', 'Tipo, numero, rilasciato da, scadenza (obbligatorio per legge, art. 98-undetricies CCE)')]) + '</table>'
    x += '<h2><span class="n">02</span> Offerta e referenti</h2><table class="campo">' + ''.join([
        campo('Offerta n.', 'Numero e data dell’offerta accettata'), campo('Referente tecnico', 'Nome, e-mail, telefono'),
        campo('Referente amministrativo', 'Nome, e-mail, telefono'), campo('Indirizzo di consegna')]) + '</table>'
    x += ('<h2 class="salto"><span class="n">03</span> Linee ordinate</h2><p>Una riga per tipo di linea. Per quantità grandi l’elenco linea–dispositivo–sede si completa nella console AlpStore.</p>'
          '<table class="righe"><tr><th>Q.tà</th><th>Linea (scheda fisica o integrata)</th><th>Rete</th><th>IP</th><th>Taglio o pool</th><th>Dispositivo e uso</th></tr>'
          + '<tr><td></td><td></td><td></td><td></td><td></td><td></td></tr>' * 6 + '</table>')
    x += ('<h2><span class="n">04</span> Legenda</h2><table><tr><td>Rete</td><td>4G · NB-IoT · Connessione 5G</td></tr>'
          '<tr><td>IP</td><td>CG-NAT · IP statico pubblico · VPN gestita da KonnectAlps su APN dedicato (Connessione 5G: CG-NAT o IP statico pubblico)</td></tr>'
          '<tr><td>Taglio</td><td>Volume mensile per linea fino a 1 TB, oppure pool condiviso fino a 1 TB (indicare il volume totale); oltre, su progetto</td></tr></table>')
    x += ('<h2><span class="n">05</span> Al raggiungimento del volume</h2><p>Di base la linea non si blocca mai: il traffico in più si paga a consumo, così il sito non resta senza dati. '
          'Spunta la seconda casella solo se preferisci il blocco.</p>'
          '<div class="casella"><b></b><span>Traffico extra a consumo al prezzo di listino, con avviso all’80% e al 100% del volume (scelta predefinita)</span></div>'
          '<div class="casella"><b></b><span>Blocco automatico della linea fino al mese successivo, su richiesta del Cliente</span></div>')
    x += '<h2><span class="n">06</span> Dichiarazioni</h2>' + ''.join(f'<div class="casella"><b></b><span>{t}</span></div>' for t in [
        'Le linee saranno usate solo in dispositivi IoT/M2M o router aziendali, mai in smartphone, tablet o PC, e senza traffico voce.',
        'Le linee non saranno cedute o rivendute a terzi senza accordo scritto con KonnectAlps.',
        'Il Cliente ha letto e accetta le Condizioni d’uso AS-01 e l’informativa privacy di KonnectAlps.',
        'Il Cliente allega copia del documento d’identità del legale rappresentante e della visura camerale (o la rende disponibile nella console).'])
    x += ('<h2 class="salto"><span class="n">07</span> Firme</h2><p>Firma con firma autografa (carica la scansione nella console AlpStore) oppure con firma digitale o firma con codice SMS inviata da KonnectAlps. '
          'Le linee si attivano solo dopo la verifica del documento firmato e dell’identità del legale rappresentante.</p><div class="firme">'
          '<div><div class="t">Il legale rappresentante</div><div class="l">Nome e cognome</div><div class="r"></div><div class="l">Ruolo</div><div class="r"></div><div class="l">Luogo e data</div><div class="r"></div><div class="l">Firma (autografa o digitale)</div><div class="r" style="height:44px"></div></div>'
          '<div><div class="t">Per KonnectAlps S.r.l.</div><div class="l">Nome e cognome</div><div class="r"></div><div class="l">Identità verificata il</div><div class="r"></div><div class="l">Data di attivazione</div><div class="r"></div><div class="l">Firma (autografa o digitale)</div><div class="r" style="height:44px"></div></div></div>'
          '<div class="nota" style="margin-top:14px;background:#c4dfd8">Assistenza: konnectalps.it/supporto · 0471 840048 · console.alpstore.it</div>')
    return x, r, d


def stampa(pagina, body, out, codice, rev, data):
    pagina.set_content(f'<!doctype html><html lang="it"><meta charset="utf-8"><style>{CSS}</style><body>{body}</body></html>', wait_until='load')
    pagina.evaluate('document.fonts.ready')
    pagina.pdf(path=out, format='A4', print_background=True, display_header_footer=True, header_template='<div></div>',
               footer_template=piede(codice, rev, data), margin={'top': '16mm', 'bottom': '18mm', 'left': '15mm', 'right': '15mm'})


if __name__ == '__main__':
    b01, r01, d01, testo = as01()
    b02, r02, d02 = as02()
    with sync_playwright() as p:
        br = p.chromium.launch(); pg = br.new_page()
        stampa(pg, b01, os.path.join(ROOT, 'condizioni-sim/AS-01-condizioni-sim-iot.pdf'), 'AS-01', r01, d01)
        stampa(pg, b02, os.path.join(ROOT, 'condizioni-sim/AS-02-modulo-ordine-sim.pdf'), 'AS-02', r02, d02)
        br.close()
    print('AS-01 Rev.', r01, d01, '· AS-02 Rev.', r02, d02)
