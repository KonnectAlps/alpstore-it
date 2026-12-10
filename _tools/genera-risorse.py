#!/usr/bin/env python3
"""Pagine di risorse nello stile nuovo (nero e menta, come iot/, 5g/, casi-studio/): /ip-statico/, /contributi/,
/calcolatore/, /articoli/ (indice) e /404.html. Testi, tabelle, link, dati strutturati e logica restano quelli della pagina
pubblicata su main (git show main:...): cambiano solo la forma e il <main>. Testa (title, meta, dati strutturati),
intestazione e piè di pagina sono quelli della pagina su main.   Uso:  python3 _tools/genera-risorse.py [pagina ...]"""
import html as H, os, re, subprocess, sys
from bs4 import BeautifulSoup, NavigableString, Tag

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
e = H.escape
FR = '<i aria-hidden="true">↗</i>'
CSS = '<link rel="stylesheet" href="/assets/ka-stile.css"><link rel="stylesheet" href="/assets/ka-risorse.css">'
SIGLE = {'ip': 'IP', 'iva': 'IVA', 'apn': 'APN', 'vpn': 'VPN', 'l2tp': 'L2TP', 'rutx50,': 'RUTX50,', 'rutm50,': 'RUTM50,', 'trb500': 'TRB500', 'rutx50': 'RUTX50', 'rutm50': 'RUTM50',
         'teltonika': 'Teltonika', 'mikrotik': 'MikroTik', 'routeros': 'RouterOS', '7': '7', 'iot': 'IoT', '5g': '5G', 'alps': 'Alps', 'pa': 'PA', 'wifi': 'Wi-Fi'}


def git(path):
    return subprocess.run(['git', 'show', f'main:{path}'], cwd=ROOT, capture_output=True, text=True, check=True).stdout


def frasi(t):
    """«CONTRIBUTI E INCENTIVI» -> «Contributi e incentivi» (sigle e marchi al loro posto)."""
    t = re.sub(r'\s+', ' ', t).strip()
    if not t.isupper(): return t
    out = []
    for i, w in enumerate(t.lower().split(' ')):
        w = SIGLE.get(w, w)
        out.append(w[:1].upper() + w[1:] if i == 0 and w == w.lower() else w)
    return ' '.join(out)


def scomponi(s):
    a = s.index('<main'); b = s.index('</main>') + 7
    return s[:a], s[a:b], s[b:]


def impagina(path, corpo, extra_head='', senza_stile_articoli=False):
    s = git(path)
    pre, _, post = scomponi(s)
    if senza_stile_articoli:
        pre = re.sub(r'<style>\s*@font-face\{font-family:"KA Sans".*?:root\{color-scheme:dark.*?</style>', lambda m: m.group(0).split('</style>')[0][:m.group(0).index(':root{color-scheme:dark')] .rstrip() + '</style>' if False else re.sub(r':root\{color-scheme:dark.*', '', m.group(0), flags=re.S) + '</style>', pre, count=1, flags=re.S)
    pre = pre.replace('</head>', extra_head + '</head>', 1) if extra_head else pre
    q = CSS + '<main id="app" class="ks" style="--acc:#c4dfd8">' + corpo + '</main><script src="/assets/ka-moto.js" defer></script>'
    out = pre + q + post
    dest = os.path.join(ROOT, path)
    open(dest, 'w').write(out)
    return out


def cta(testo, href, cls='btn-m', extra=''):
    return f'<a class="btn {cls}" href="{href}"{extra}>{testo}{FR}</a>'


# ---------- conversione generica dei blocchi della vecchia pagina ----------
def stile(t):
    return re.sub(r'\s+', '', t.get('style', '')) if isinstance(t, Tag) else ''


def inner(t):
    return ''.join(conv(c) for c in t.children)


def conv(t):
    if isinstance(t, NavigableString):
        return H.escape(str(t), quote=False) if str(t).strip() or ' ' in str(t) else ''
    n, st = t.name, stile(t)
    if n == 'br': return '<br>'
    if n == 'pre': return f'<pre class="cod">{inner(t)}</pre>'
    if n in ('b', 'strong'): return f'<b>{inner(t)}</b>'
    if n == 'a':
        h = t.get('href', '')
        if 'background:#c4dfd8' in st:
            tx = re.sub(r'\s*>$', '', t.get_text().strip())
            return cta(e(tx), h)
        ex = ''.join(f' {k}="{e(v if isinstance(v, str) else " ".join(v))}"' for k, v in t.attrs.items() if k in ('rel', 'target'))
        return f'<a href="{e(h)}"{ex}>{inner(t)}</a>'
    if n == 'p':
        mu = 'color:#8c8c8c' in st or 'color:#bdbdbd' in st
        sz = re.search(r'font-size:(\d+)px', st)
        cl = ' '.join(c for c in [('mu' if mu else ''), ('xs' if sz and int(sz.group(1)) <= 13 else 'sm' if sz and int(sz.group(1)) <= 15 else '')] if c)
        return f'<p{f" class={chr(34)}{cl}{chr(34)}" if cl else ""}>{inner(t)}</p>'
    if n in ('ol', 'ul'):
        return f'<{n} class="lst">{inner(t)}</{n}>'
    if n == 'li': return f'<li>{inner(t)}</li>'
    if n in ('h3', 'h4'): return f'<h3>{inner(t)}</h3>'
    if n == 'span': return inner(t)
    if n == 'table': return f'<div class="tabw"><table class="tab">{inner(t)}</table></div>'
    if n in ('thead', 'tbody', 'tr', 'th', 'td'): return f'<{n}>{inner(t)}</{n}>'
    if n == 'div':
        if 'overflow-x:auto' in st and t.find('table'): return inner(t)
        if 'font-family:' in st and 'font-size:11px' in st: return f'<p class="ov mu">{inner(t)}</p>'
        if 'font-size:28px' in st and 'font-weight:700' in st:
            small = t.find('span')
            val = ''.join(str(c) for c in t.children if isinstance(c, NavigableString)).strip()
            return f'<p class="prz">{e(val)}<small>{e(small.get_text().strip()) if small else ""}</small></p>'
        if 'background:#16201d' in st: return cta_box(t)
        if 'border-radius:16px' in st and 'background:#111111' in st: return f'<div class="t pad nm bl">{inner(t)}</div>'
        if 'flex-wrap:wrap' in st or 'grid-template-columns' in st: return f'<div class="gr fl">{inner(t)}</div>'
        if 'font-weight:700' in st and 'font-size:1' in st: return f'<p class="ttl">{inner(t)}</p>'
        if 'color:#bdbdbd' in st or 'color:#8c8c8c' in st: return f'<p class="mu sm">{inner(t)}</p>'
        return f'<div>{inner(t)}</div>'
    return inner(t)


def cta_box(t):
    ps = t.find_all('p'); a = t.find('a')
    return (f'<div class="ris-cta" data-su><div><p class="disp">{inner(ps[0])}</p><p class="mu" style="margin-top:8px">{inner(ps[1])}</p></div>'
            + cta(e(re.sub(r"\s*>$", "", a.get_text().strip())), a['href']) + '</div>')


def passi_ol(ol):
    li = ''
    for i, x in enumerate(ol.find_all('li', recursive=False)):
        sp = x.find('span'); d = x.find('div'); ds = d.find_all('div')
        li += f'<li class="t pad nm" data-su><span class="ic">{e(sp.get_text().strip())}</span><div><p class="ttl">{inner(ds[0])}</p><p class="mu sm">{inner(ds[1])}</p></div></li>'
    return f'<ol class="passi-n">{li}</ol>'


def sezione(sec, ultima=False):
    """Una <section> vecchia -> sezione nuova: etichetta, titolo grande, contenuto."""
    ov = sec.find('p'); h2 = sec.find('h2')
    corpo = ''
    scorr = [c for c in (h2.parent if h2 else sec).children if isinstance(c, Tag)]
    det = [c for c in scorr if c.name == 'details']
    for c in scorr:
        if c is ov or c is h2 or c.name == 'details': continue
        if c.name == 'ol' and 'list-style:none' in stile(c): corpo += passi_ol(c)
        else: corpo += conv(c)
    testa = f'<span class="chipa" data-su>{e(frasi(ov.get_text()))}</span><h2 style="margin-top:16px;max-width:22ch" data-su>{inner(h2)}</h2>' if h2 else ''
    if det:
        v = ''.join(f'<details{" open" if i == 0 else ""}><summary>{inner(d.find("summary"))}</summary><p class="mu">{inner(d.find("p"))}</p></details>' for i, d in enumerate(det))
        resto = ''.join(conv(c) for c in scorr if c is not ov and c is not h2 and c.name != 'details')
        coda = f'<div class="w bl-w" style="margin-top:clamp(2rem,1.5rem + 2vw,3rem)">{resto}</div>' if resto else ''
        return f'<section class="sez" style="padding-bottom:var(--sez)"><div class="w lista2"><div data-su><span class="chipa">{e(frasi(ov.get_text()))}</span><h2 style="margin-top:16px;max-width:16ch">{inner(h2)}</h2></div><div data-su="2">{v}</div></div>{coda}</section>'
    if corpo.strip().startswith('<div class="ris-cta"'):
        return f'<section class="sez" style="padding-bottom:var(--sez)" data-buio><div class="w">{corpo}</div></section>'
    return f'<section class="sez"><div class="w">{testa}<div style="margin-top:clamp(1.6rem,1.2rem + 1.6vw,2.6rem)" class="bl-w">{corpo}</div></div></section>'


def eroe(sec, chip=None):
    ov = sec.find('p'); h1 = sec.find('h1')
    spans = h1.find_all('span')
    if spans and len(spans) >= 2: h = f'{e(spans[0].get_text().strip())} <span class="me">{e(spans[-1].get_text().strip())}</span>'
    elif spans: h = f'{e(h1.get_text(" ").split(spans[0].get_text())[0].strip())} <span class="me">{e(spans[0].get_text().strip())}</span>'
    else: h = e(h1.get_text())
    ps = [p for p in sec.find_all('p') if p is not ov and 'font-size:19px' in stile(p)]
    lead = ps[0].get_text().strip()
    extra = ''
    for c in sec.find_all(recursive=False):
        pass
    return ov, h, lead


# ---------- /ip-statico/ e /contributi/ ----------
def generica(path, hero_extra=lambda sec: '', cta_hero=''):
    pre, m, post = scomponi(git(path))
    soup = BeautifulSoup(m, 'html.parser').find('main')
    secs = [s for s in soup.find_all('section', recursive=False)]
    ov, h, lead = eroe(secs[0])
    hero = f'''<section id="top" style="position:relative;isolation:isolate"><div class="w" style="padding-top:clamp(3rem,2rem + 4vw,6rem);padding-bottom:clamp(2rem,1rem + 3vw,4rem)">
<span class="chipa" data-su>{e(frasi(ov.get_text()))}</span>
<div style="display:grid;gap:28px;align-items:end;grid-template-columns:repeat(auto-fit,minmax(min(100%,440px),1fr));margin-top:18px"><h1 data-su>{h}</h1><div data-su="2"><p class="lead" style="max-width:52ch;color:#d7dcd9">{e(lead)}</p>{cta_hero}</div></div>
{hero_extra(secs[0])}</div></section>'''
    corpo = ''.join(sezione(s) for s in secs[1:])
    return hero, corpo


def ip_statico():
    def extra(sec):
        box = sec.find('div', style=lambda v: v and 'margin-top:28px' in v)
        etichetta = box.find('p'); righe = box.find('div', style=lambda v: v and 'flex-wrap:wrap' in v)
        note = box.find_all('p')[1:]
        cards = ''.join(f'<div class="t pad bl" data-su="{i % 3 + 1}">{inner(d)}</div>' for i, d in enumerate(righe.find_all('div', recursive=False)))
        return (f'<div style="margin-top:clamp(2rem,1.5rem + 2vw,3.5rem)"><p class="ov" data-su>{e(frasi(etichetta.get_text()))}</p><div class="gr fl p3" style="margin-top:16px">{cards}</div>'
                + ''.join(f'<p class="mu xs nota" style="color:#a5aaa6">{inner(p)}</p>' for p in note) + '</div>')
    hero, corpo = generica('ip-statico/index.html', extra)
    corpo = f'<div class="chiaro">{corpo}<div style="height:var(--sez)"></div></div>'
    return hero + corpo


def contributi():
    hero, corpo = generica('contributi/index.html', cta_hero=cta('Chiedi un sopralluogo', '/configuratore/').join(['<p style="margin-top:22px">', '</p>']))
    return hero + f'<div class="chiaro">{corpo}<div style="height:var(--sez)"></div></div>'


# ---------- /articoli/ (indice) ----------
COLORI = ['#c9d7ff', '#ffcdaf', '#90fd94', '#faffa1', '#ff9799', '#c4dfd8']


def articoli():
    pre, m, post = scomponi(git('articoli/index.html'))
    soup = BeautifulSoup(m, 'html.parser')
    h1 = soup.find('h1'); sub = soup.find('p', class_='sub'); over = soup.find('span', class_='over')
    titolo = h1.get_text().rstrip('.')
    card = ''
    for i, a in enumerate(soup.find_all('a', class_='card')):
        img = a.find('img'); d = a.find('div'); meta = d.find('span', class_='meta'); b = d.find('b'); tx = d.find_all('span')[-1]
        parti = [x.strip() for x in meta.get_text().split('·')]
        card += (f'<a class="t caso art" href="{a["href"]}" data-su="{i % 3 + 1}"><div class="ft"><img src="{img["src"]}" alt="" loading="lazy" width="1600" height="900"></div>'
                 f'<div class="pad"><p style="display:flex;gap:8px;flex-wrap:wrap"><span class="chipa" style="background:{COLORI[i % len(COLORI)]}">{e(parti[-1])}</span>'
                 f'<span class="chipa sc" style="background:#f3f3ee;color:#111311">{e(" · ".join(parti[:-1]))}</span></p>'
                 f'<h3 style="margin-top:14px;font-size:clamp(1.6rem,1.4rem + .6vw,2.1rem)">{inner(b)}</h3><p class="mu" style="margin-top:8px">{inner(tx)}</p>'
                 f'<p style="margin-top:16px;font-weight:600">Leggi l’articolo <span class="fr">→</span></p></div></a>')
    return (f'<section id="top"><div class="w" style="padding-top:clamp(3rem,2rem + 4vw,6rem);padding-bottom:clamp(2rem,1rem + 3vw,4rem)">'
            f'<nav class="crumb" aria-label="Percorso" data-su><a href="/">Home</a> › Articoli</nav>'
            f'<span class="chipa" style="margin-top:18px" data-su>{e(over.get_text())}</span><h1 style="margin-top:18px;max-width:18ch" data-su>{e(titolo)}<span class="me">.</span></h1>'
            f'<p class="lead" style="margin-top:18px;max-width:52ch" data-su="2">{e(sub.get_text())}</p></div></section>'
            f'<div class="chiaro"><section class="sez" style="padding-bottom:var(--sez)"><div class="w"><div class="gr casi">{card}</div></div></section></div>')


# ---------- /404.html ----------
def p404():
    s = git('calcolatore/index.html'); pre, _, post = scomponi(s)
    a = pre.index('<title>'); b = pre.index('<meta property="og:locale" content="it_IT">') + len('<meta property="og:locale" content="it_IT">')
    pre = (pre[:a] + '<title>Pagina non trovata · AlpStore</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="12; url=/"><link rel="canonical" href="https://alpstore.it/">' + pre[b:])
    pre = re.sub(r'<script type="application/ld\+json">.*?</script>', '', pre, flags=re.S)
    rap = ''.join(f'<a href="{h}" data-su="{i % 3 + 1}">{t}<span>→</span></a>' for i, (t, h) in enumerate([('Home', '/'), ('Prodotti', '/prodotti/'), ('Soluzioni per settore', '/settori/'), ('Casi studio', '/casi-studio/'), ('Calcolatore dei consumi', '/calcolatore/'), ('Progetta la tua soluzione', '/configuratore/')]))
    corpo = (f'<section id="top"><div class="w" style="padding-top:clamp(3rem,2rem + 4vw,6rem);padding-bottom:var(--sez)"><span class="chipa" data-su>Pagina non trovata</span>'
             f'<p class="e404" style="margin-top:12px" aria-hidden="true" data-su>404</p><h1 style="margin-top:10px;max-width:16ch" data-su>Questa pagina <span class="me">non c’è.</span></h1>'
             f'<p class="lead" style="margin-top:18px;max-width:52ch;color:#d7dcd9" data-su="2">L’indirizzo potrebbe essere cambiato. Tra qualche secondo ti riportiamo alla home, oppure scegli da qui dove andare.</p>'
             f'<p style="margin-top:24px;display:flex;flex-wrap:wrap;gap:12px" data-su="3">{cta("Vai alla home", "/")}{cta("Scrivici", "mailto:commerciale@konnectalps.it", "btn-b")}</p>'
             f'<div class="rapidi">{rap}</div></div></section>')
    out = pre + CSS + '<main id="app" class="ks" style="--acc:#c4dfd8">' + corpo + '</main><script src="/assets/ka-moto.js" defer></script>' + post
    open(os.path.join(ROOT, '404.html'), 'w').write(out)


# ---------- /calcolatore/ ----------
CC_COL = ['#c9d7ff', '#ffcdaf', '#90fd94', '#faffa1', '#ff9799', '#b8e4ff', '#d9c2ff']
CC_JS = open(os.path.join(ROOT, '_tools', 'calcolatore.js')).read()


def calcolatore():
    pre, m, post = scomponi(git('calcolatore/index.html'))
    soup = BeautifulSoup(m, 'html.parser')
    ov = soup.find('p'); h1 = soup.find('h1'); lead = soup.find('p', style=lambda v: v and 'font-size: 19px' in v)
    righe = ''
    for i, lab in enumerate(soup.find('div', id='calc').find_all('label', recursive=False)):
        inp = lab.find('input'); sp = lab.find('span'); hint = sp.find('span').get_text().strip(); nome = inp['aria-label']
        righe += (f'<div class="cc-r" style="--c:{CC_COL[i % len(CC_COL)]}" data-su="{i % 3 + 1}"><label class="nme" for="q{i}">{e(nome)}<span class="hint">{e(hint)}</span></label>'
                  f'<div class="qty"><button type="button" data-d="-1" aria-label="Uno in meno: {e(nome)}">−</button>'
                  f'<input id="q{i}" type="number" min="0" max="999" value="0" data-gb="{inp["data-gb"]}" inputmode="numeric" aria-label="{e(nome)}"><button type="button" data-d="1" aria-label="Uno in più: {e(nome)}">+</button></div>'
                  f'<div class="bar" aria-hidden="true"><b></b></div></div>')
    aside = soup.find('aside'); nota = aside.find_all('p')[-1].get_text().strip()
    parti = h1.get_text('|').split('|')
    corpo = ('<section id="top"><div class="w" style="padding-top:clamp(3rem,2rem + 4vw,6rem);padding-bottom:clamp(2rem,1rem + 3vw,4rem)">'
             f'<span class="chipa" data-su>{e(frasi(ov.get_text()))}</span>'
             '<div style="display:grid;gap:28px;align-items:end;grid-template-columns:repeat(auto-fit,minmax(min(100%,440px),1fr));margin-top:18px">'
             f'<h1 data-su>{e(parti[0].strip())} <span class="me">{e(parti[-1].strip())}</span></h1>'
             f'<p class="lead" style="max-width:48ch;color:#d7dcd9" data-su="2">{e(lead.get_text().strip())}</p></div></div></section>'
             '<div class="chiaro"><section class="sez" style="padding-bottom:var(--sez)"><div class="w"><div class="cc"><div>'
             '<p class="ov" style="margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;gap:12px"><span>I tuoi apparati</span>'
             '<button type="button" id="azz" class="btn btn-b" style="min-height:40px;padding:4px 16px;font-size:14px;color:inherit">Azzera</button></p>'
             f'<div class="cc-righe" id="calc">{righe}</div></div>'
             '<aside class="cc-ris" aria-live="polite"><p class="ov">Stima mensile</p>'
             '<div class="cc-tot"><span class="n" id="tot">0</span><span class="u">GB</span></div><p id="lin">0 apparati</p>'
             '<div><div class="cc-comp" id="comp" role="img" aria-label="Ripartizione del traffico tra gli apparati"></div><div class="cc-leg" id="leg"></div></div>'
             '<div class="cc-scala"><div class="pista"><b id="fill"></b><i class="tk" style="left:30%"></i><i class="tk" style="left:50%"></i></div>'
             '<div class="lb"><span style="left:0">0</span><span style="left:30%">300 GB</span><span style="left:50%">500 GB</span><span style="left:100%">1 TB</span></div></div>'
             '<p class="cc-sug" id="sug">Inserisci i tuoi apparati per vedere la soluzione consigliata.</p>'
             f'<p>{cta("Progetta la tua soluzione", "/configuratore/")}</p><p class="nota">{e(nota)}</p></aside></div>'
             '<p class="cc-mini" aria-hidden="true"><span id="lin2">0 apparati</span><b><span id="tot2">0</span> GB</b></p></div></section></div>'
             '<script>' + CC_JS.replace('__COL__', str(CC_COL)) + '</script>')
    out = pre + CSS + '<main id="app" class="ks" style="--acc:#c4dfd8">' + corpo + '</main><script src="/assets/ka-moto.js" defer></script>' + post
    open(os.path.join(ROOT, 'calcolatore/index.html'), 'w').write(out)


# ---------- articoli singoli: testa e coda nello stile nuovo, testi invariati ----------
ART = """<style id="ka-art">@font-face{font-family:"Big Shoulders Display";src:url(/fonts/bsd-700.woff2) format("woff2");font-weight:700;font-display:swap}
@font-face{font-family:Roboto;src:url(/fonts/roboto-400.woff2) format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:Roboto;src:url(/fonts/roboto-500.woff2) format("woff2");font-weight:500;font-display:swap}
@font-face{font-family:Roboto;src:url(/fonts/roboto-700.woff2) format("woff2");font-weight:700;font-display:swap}
body{background-image:none;font-family:Roboto,"KA Sans",system-ui,sans-serif}
h1,.body h2,.box h3{font-family:"Big Shoulders Display","KA Sans",system-ui,sans-serif;font-weight:700;letter-spacing:.005em}
h1{font-size:clamp(2.6rem,1.8rem + 3.4vw,4.6rem);line-height:1.05;max-width:20ch}
.body h2{font-size:clamp(1.8rem,1.5rem + 1.2vw,2.5rem);line-height:1.1;margin-top:44px}
.box h3{font-size:1.5rem;line-height:1.15}
.over{font-family:Roboto,system-ui,sans-serif;font-weight:700;font-size:13px;letter-spacing:0;text-transform:none;background:#c4dfd8;color:#111311;border-radius:999px;padding:6px 14px;display:inline-flex;align-self:flex-start}.over::before{display:none}
.box .over{margin-bottom:4px}
.cover{border-radius:24px}.box{border-radius:24px;background:#111;border-color:#222}.box .btn{border-radius:16px;font-family:Roboto,system-ui,sans-serif;letter-spacing:0;text-transform:none;font-size:15px}
footer{padding:0;text-transform:none;letter-spacing:normal;font-size:inherit;color:#fff;border-top:1px solid #262626}</style>"""


def singoli():
    d = os.path.join(ROOT, 'articoli')
    for f in sorted(os.listdir(d)):
        if not f.endswith('.html') or f == 'index.html': continue
        p = os.path.join(d, f); s = open(p).read()
        s = re.sub(r'<style id="ka-art">.*?</style>', '', s, flags=re.S)
        s = s.replace('</head>', ART + '</head>', 1)
        open(p, 'w').write(s)


if __name__ == '__main__':
    quali = sys.argv[1:] or ['ip-statico', 'contributi', 'calcolatore', 'articoli', 'articoli-singoli', '404']
    if 'ip-statico' in quali: impagina('ip-statico/index.html', ip_statico())
    if 'contributi' in quali: impagina('contributi/index.html', contributi())
    if 'articoli' in quali: impagina('articoli/index.html', articoli(), senza_stile_articoli=True)
    if 'articoli-singoli' in quali: singoli()
    if '404' in quali: p404()
    if 'calcolatore' in quali: calcolatore()
