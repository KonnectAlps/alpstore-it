#!/usr/bin/env python3
"""Stile documentale per le pagine legali (approvato da Ezio l'11/12/2026): privacy, condizioni generali, condizioni d'uso
della connettività, più la pagina «Documenti». Prende la pagina pubblicata su main e ne rifà solo la forma: il testo legale
resta IDENTICO (si verifica parola per parola). Testa (title, meta, dati strutturati), intestazione e piè di pagina restano
quelli della pagina.   Uso:  python3 _tools/genera-legale.py [pagina ...]   (privacy, condizioni-sim, condizioni-generali, documenti)"""
import html as H, os, re, subprocess, sys
from bs4 import BeautifulSoup

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
e = H.escape
FR = '<i aria-hidden="true">↗</i>'
LINK = '<link rel="stylesheet" href="/assets/ka-stile.css"><link rel="stylesheet" href="/assets/ka-documento.css">'


def git(path):
    return subprocess.run(['git', 'show', f'main:{path}'], cwd=ROOT, capture_output=True, text=True, check=True).stdout


def pulisci(x):
    x = re.sub(r'<colgroup>.*?</colgroup>', '', x, flags=re.S)
    x = re.sub(r' class="(odd|even|header)"', '', x)
    return re.sub(r' style="[^"]*"', '', x)  # i vecchi colori in linea sono per lo sfondo scuro


def spezza_privacy(t):
    m = re.match(r'^(\d+)\.\s+(.*)$', t); return (m.group(1) + '.', ' ', m.group(2), m.group(1)) if m else ('', '', t, '·')


def spezza_sim(t):
    m = re.match(r'^(\d\d)\s·\s(.*)$', t); return (m.group(1), ' · ', m.group(2), m.group(1)) if m else ('', '', t, '·')


def spezza_art(t):
    m = re.match(r'^Art\.\s+(\d+)\s–\s(.*)$', t); return (f'Art. {m.group(1)}', ' – ', m.group(2), m.group(1)) if m else ('', '', t, '·')


PAGINE = {
    'privacy': dict(tipo='doc', spezza=spezza_privacy, aggiorn=lambda t: ('Ultimo aggiornamento', re.search(r'aggiornamento:\s*([0-9/]+)', t).group(1)),
                    pdf=[('Scarica il PDF', '/privacy/informativa-privacy-konnectalps.pdf')]),
    'condizioni-sim': dict(tipo='doc', spezza=spezza_sim, aggiorn=lambda t: ('Revisione', 'Rev. ' + re.search(r'Rev\.\s*(\d+) del ([0-9/]+)', t).group(1) + ' · ' + re.search(r'Rev\.\s*(\d+) del ([0-9/]+)', t).group(2)),
                           pdf=[('Condizioni AS-01 (PDF)', '/condizioni-sim/AS-01-condizioni-sim-iot.pdf'), ('Modulo d’ordine AS-02 (PDF)', '/condizioni-sim/AS-02-modulo-ordine-sim.pdf')],
                           pastello=True),  # testata chiara e pastello come i PDF AS-01/AS-02 (Ezio, 12/12/2026)
    'condizioni-generali': dict(tipo='generali', spezza=spezza_art, aggiorn=lambda t: ('Versione del', re.search(r'versione del ([^)]+)\)', t).group(1)),
                                pdf=[('Carta dei servizi (PDF)', '/documenti/carta-dei-servizi-konnectalps.pdf'), ('Condizioni di vendita (PDF)', '/documenti/AlpStore-condizioni-vendita.pdf')]),
}


def contenuto(p, cfg):
    s = git(f'{p}/index.html')
    a = s.index('<main'); b = s.index('</main>') + 7
    pre, post = s[:a], s[b:]
    pre = re.sub(r'<style>[^<]*?data:font/woff2.*?</style>', '', pre, flags=re.S)  # vecchio foglio con i caratteri incorporati
    m = BeautifulSoup(s[a:b], 'html.parser').find('main')
    figli = [c for c in m.find_all(recursive=False)]
    toc = []; corpo = ''

    def h2(el, id_):
        n, sep, tit, tn = cfg['spezza'](el.get_text().strip())
        toc.append((id_, tn, tit))
        return f'<h2 id="{id_}">' + (f'<span class="n">{e(n)}</span><span class="sep">{e(sep)}</span>' if n else '') + f'<span>{e(tit)}</span></h2>'

    if cfg['tipo'] == 'doc':
        over = m.find('div', class_='over').get_text().strip(); h1 = m.find('h1').get_text().strip(); lead = m.find('p', class_='lead')
        agg = cfg['aggiorn'](lead.get_text()); corpo = f'<p class="lead">{lead.decode_contents()}</p>'
        k = 0
        for el in figli:
            if el.name == 'h1' or el.get('class') == ['over'] or el is lead: continue
            if el.name == 'h2': corpo += h2(el, el.get('id') or f's-{k}'); k += 1
            else: corpo += pulisci(str(el))
    else:
        ps = [c for c in figli if c.name == 'p']
        over = ps[0].get_text().strip(); h1 = m.find('h1').get_text().strip(); lead = ps[1]; ultima = ps[-1]
        agg = cfg['aggiorn'](lead.get_text()); corpo = f'<p class="lead">{lead.decode_contents()}</p>'
        for el in figli:
            if el.name == 'section' and el.get('id') == 'in-breve':
                titolo = el.find('div').get_text().strip(); par = el.find('p'); card = ''
                for c in el.find_all('div', recursive=False)[1:]:
                    d = c.find_all('div', recursive=False); card += f'<div class="c"><h3>{e(d[0].get_text())}</h3><p>{d[1].decode_contents()}</p></div>'
                toc.append(('in-breve', '·', 'In breve – prezzi, ordini e linee 5G'))
                corpo += f'<section class="doc-breve" id="in-breve"><p class="ov">{e(titolo)}</p><p class="intro">{par.decode_contents()}</p><div class="cs">{card}</div></section>'
            elif el.name == 'section':
                hh = el.find('h2'); corpo += f'<section id="{el["id"]}">' + h2(hh, el['id']) + ''.join(pulisci(str(x)) for x in el.children if x is not hh and getattr(x, 'name', None)) + '</section>'
        corpo += pulisci(str(ultima))
    return pre, post, over, h1, agg, corpo, toc


def costruisci(p):
    cfg = PAGINE[p]
    pre, post, over, h1, agg, corpo, toc = contenuto(p, cfg)
    for _, h in cfg['pdf']: assert os.path.exists(os.path.join(ROOT, h.lstrip('/'))), h
    bt = ''.join(f'<a class="btn {"btn-m" if i == 0 else "btn-b"}" href="{h}" download>{t}{FR}</a>' for i, (t, h) in enumerate(cfg['pdf']))
    stampa = f'<button type="button" class="btn btn-b" onclick="window.print()">Stampa{FR}</button>'
    testa = (f'<section class="doc-testa{" pastello" if cfg.get("pastello") else ""}" id="top"><div class="w" style="padding-top:clamp(3rem,2rem + 4vw,6rem);padding-bottom:clamp(2rem,1rem + 3vw,4rem)">'
             f'<span class="chipa{' cap' if over.isupper() else ''}" data-su>{e(over)}</span><h1 style="margin-top:18px;max-width:18ch" data-su>{e(h1)}</h1>'
             f'<div class="meta" data-su="2"><span class="agg">{e(agg[0])} · <b>{e(agg[1])}</b></span>{bt}{stampa}</div></div></section>')
    tl = ''.join(f'<li><a href="#{i}"><span class="n">{e(n)}</span><span>{e(t)}</span></a></li>' for i, n, t in toc)
    corpo_html = (f'<div class="chiaro"><section class="sez" style="padding-bottom:var(--sez)"><div class="w"><div class="doc-grid">'
                  f'<div><details class="toc-m doc-toc"><summary>Indice del documento</summary><ol>{tl}</ol></details>'
                  f'<nav class="toc-d doc-toc" aria-label="Indice del documento"><span class="ov">Indice</span><ol>{tl}</ol></nav></div>'
                  f'<article class="doc-corpo">{corpo}</article></div></div></section></div>')
    js = ('<script>(function(){var l=document.querySelectorAll(".toc-d a"),h=[].map.call(l,function(a){return document.getElementById(a.getAttribute("href").slice(1))});'
          'if(!("IntersectionObserver" in window))return;var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){l.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+x.target.id)})}})},{rootMargin:"-10% 0px -80% 0px"});h.forEach(function(x){x&&io.observe(x)})})();</script>')
    return pre + LINK + '<main id="app" class="ks" style="--acc:#c4dfd8">' + testa + corpo_html + '</main>' + js + '<script src="/assets/ka-moto.js" defer></script>' + post


# ---------- /documenti/ : l'elenco dei documenti e delle condizioni ----------
DOCS = [
    ('Condizioni generali di contratto', 'Le condizioni per i servizi di comunicazione elettronica.', [('Leggi', '/condizioni-generali/')]),
    ('Condizioni d’uso della connettività', 'Linee Alps IoT e Connessione 5G.', [('Leggi', '/condizioni-sim/'), ('AS-01, PDF', '/condizioni-sim/AS-01-condizioni-sim-iot.pdf'), ('AS-02, PDF', '/condizioni-sim/AS-02-modulo-ordine-sim.pdf')]),
    ('Privacy e cookie', 'Informativa sul trattamento dei dati personali.', [('Leggi', '/privacy/'), ('PDF', '/privacy/informativa-privacy-konnectalps.pdf')]),
    ('Carta dei servizi', 'Impegni e livelli di servizio di KonnectAlps.', [('PDF', '/documenti/carta-dei-servizi-konnectalps.pdf')]),
    ('Condizioni di vendita', 'Condizioni di vendita degli apparati AlpStore.', [('PDF', '/documenti/AlpStore-condizioni-vendita.pdf')]),
]


def documenti():
    s = git('privacy/index.html'); a = s.index('<main'); b = s.index('</main>') + 7
    pre, post = s[:a], s[b:]
    pre = re.sub(r'<style>[^<]*?data:font/woff2.*?</style>', '', pre, flags=re.S)
    t, d, u = 'Documenti e condizioni · AlpStore', 'Condizioni generali, condizioni d’uso della connettività, privacy e documenti da scaricare di AlpStore, marchio di KonnectAlps S.r.l.', 'https://alpstore.it/documenti/'
    pre = re.sub(r'<title>.*?</title>', f'<title>{t}</title>', pre, count=1, flags=re.S)
    pre = re.sub(r'(<meta name="description" content=")[^"]*"', rf'\g<1>{d}"', pre, count=1)
    pre = re.sub(r'(<link rel="canonical" href=")[^"]*"', rf'\g<1>{u}"', pre, count=1)
    pre = re.sub(r'(<meta property="og:(?:title)" content=")[^"]*"', rf'\g<1>{t}"', pre, count=1)
    pre = re.sub(r'(<meta property="og:description" content=")[^"]*"', rf'\g<1>{d}"', pre, count=1)
    pre = re.sub(r'(<meta property="og:url" content=")[^"]*"', rf'\g<1>{u}"', pre, count=1)
    pre = re.sub(r'<script type="application/ld\+json">.*?</script>', '', pre, flags=re.S)
    for _, _, ls in DOCS:
        for _, h in ls: assert os.path.exists(os.path.join(ROOT, h.lstrip('/') + ('index.html' if h.endswith('/') else ''))), h
    card = ''
    for i, (tt, dd, ls) in enumerate(DOCS):
        bt = ''.join(f'<a class="btn {"btn-m" if j == 0 else "btn-b"}" href="{h}"{" download" if h.endswith(".pdf") else ""}>{x}{FR}</a>' for j, (x, h) in enumerate(ls))
        card += f'<div class="t pad nm" data-su="{i % 3 + 1}"><h3>{e(tt)}</h3><p class="mu" style="margin-top:8px">{e(dd)}</p><p style="display:flex;flex-wrap:wrap;gap:10px;margin-top:20px">{bt}</p></div>'
    corpo = ('<section class="doc-testa" id="top"><div class="w" style="padding-top:clamp(3rem,2rem + 4vw,6rem);padding-bottom:clamp(2rem,1rem + 3vw,4rem)"><span class="chipa" data-su>Documenti</span>'
             '<h1 style="margin-top:18px;max-width:18ch" data-su>Documenti <span class="me">e condizioni.</span></h1><p class="lead" style="margin-top:18px;max-width:52ch;color:#d7dcd9" data-su="2">'
             'Tutto ciò che regola i servizi AlpStore, da leggere online o da scaricare in PDF.</p></div></section>'
             f'<div class="chiaro"><section class="sez" style="padding-bottom:var(--sez)"><div class="w"><div class="gr fl">{card}</div></div></section></div>')
    return pre + LINK + '<link rel="stylesheet" href="/assets/ka-risorse.css"><main id="app" class="ks" style="--acc:#c4dfd8">' + corpo + '</main><script src="/assets/ka-moto.js" defer></script>' + post


if __name__ == '__main__':
    quali = sys.argv[1:] or ['privacy', 'condizioni-sim', 'condizioni-generali', 'documenti']
    for q in quali:
        if q == 'documenti':
            os.makedirs(os.path.join(ROOT, 'documenti'), exist_ok=True); open(os.path.join(ROOT, 'documenti/index.html'), 'w').write(documenti())
        else: open(os.path.join(ROOT, q, 'index.html'), 'w').write(costruisci(q))
