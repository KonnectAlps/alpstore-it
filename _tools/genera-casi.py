#!/usr/bin/env python3
"""Casi studio nello stile delle pagine «case study» di konnectalps.it, ricavati dalle pagine pubblicate su main senza
cambiare i testi. Pagina generale: griglia di foto con etichette colorate e filtri. Pagina del caso: apertura, foto grande
che si allarga mentre scorri, il problema, cosa abbiamo fatto (blocco colorato a righe), il risultato, domande e
«caso studio successivo». Uso:  python3 _tools/genera-casi.py"""
import html as H, os, re, runpy, subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
G = runpy.run_path(os.path.join(ROOT, '_tools', 'genera-servizio.py'), run_name='lib')
FOTO = runpy.run_path(os.path.join(ROOT, '_tools', 'servizi', '_foto.py'))['F']
e = H.escape
pulisci = lambda x: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', ' ', x))).strip()
# ordine, foto (vere dove le abbiamo) e colore di ogni caso
CASI = [
 ('famiglie-cooperative-backup-5g', '/img/foto/armadio-coop.mp4', '#ff9799'),
 ('negozio-montagna-5g-videosorveglianza', '/img/foto/installazione-telecamera.webp', '#faffa1'),
 ('impianti-energia-zona-di-confine', FOTO('energia'), '#90fd94'),
 ('iot-impianti-remoti-accesso', FOTO('impianti'), '#ffcdaf'),
 ('pa-accessi-parcheggi', FOTO('accessi'), '#c9d7ff'),
]
COL = {s: c for s, _, c in CASI}
FT = {s: f for s, f, _ in CASI}
# foto della scheda nella pagina generale, se diversa da quella del caso
CARD = {'negozio-montagna-5g-videosorveglianza': '/img/foto/unifi-rack-cavi-bianchi.webp', 'famiglie-cooperative-backup-5g': '/img/foto/unifi-rack-cavi-blu.webp'}
# foto in più nella pagina del caso (dopo «cosa abbiamo fatto»): (immagine, didascalia, prodotto ritagliato?)
GAL = {'negozio-montagna-5g-videosorveglianza': [
    ('https://images.svc.ui.com/?u=https%3A%2F%2Fcdn.ecomm.ui.com%2Fproducts%2F1b6fcc08-a6b8-4496-a831-6125a47c412f%2F1aaaac38-597b-4125-b0de-7a2671580b21.png&w=640&q=75', 'Dream Machine SE con disco da 1 TB: rete e registrazioni in negozio', 1),
    ('https://images.svc.ui.com/?u=https%3A%2F%2Fcdn.ecomm.ui.com%2Fproducts%2Fab04370e-f45d-4651-828c-b290de8df45b%2F8fe1e8dc-fb88-4102-91b5-e1826d079d37.png&w=640&q=75', 'Switch UniFi 16 PoE: alimenta le telecamere con un solo cavo', 1),
    ('https://images.svc.ui.com/?u=https%3A%2F%2Fcdn.ecomm.ui.com%2Fproducts%2F54f9bb29-40b8-4dac-9b1c-7ccf0e303aa5%2F4291a8f4-7390-4bb6-9190-8953739a0a92.png&w=640&q=75', 'Quattro telecamere G5 Turret Ultra', 1),
    ('https://images.svc.ui.com/?u=https%3A%2F%2Fcdn.ecomm.ui.com%2Fproducts%2F48ca8dea-109e-4d35-af46-b7ad03764207%2F0cd9d5ff-af60-45bd-a01f-b0fb050e76bb.png&w=640&q=75', 'Due telecamere G5 Bullet', 1)]}
media = lambda f: (f'<video src="{f}" poster="{f[:-4]}.webp" autoplay muted loop playsinline aria-hidden="true"></video>' if f.endswith('.mp4') else f'<img src="{f}" alt="" loading="lazy">')


def git(path):
    return subprocess.run(['git', 'show', f'main:{path}'], cwd=ROOT, capture_output=True, text=True, check=True).stdout


def voci(x):
    return [(pulisci(t), d.strip()) for t, d in re.findall(r'<div[^>]*>\s*<div[^>]*>([^<]{2,90})</div>\s*<div[^>]*>(.*?)</div>\s*</div>', x, re.S)]


def pagina(base, corpo, acc):
    a = base.index('<main'); b = base.index('</main>') + 7
    q = f'<link rel="stylesheet" href="/assets/ka-stile.css"><main id="app" class="ks" style="--acc:{acc}">' + corpo + '</main><script src="/assets/ka-moto.js" defer></script>'
    return base[:a] + q + base[b:]


def indice():
    base = git('casi-studio/index.html')
    a = base.index('<main'); m = base[a:base.index('</main>')]
    schede = re.findall(r'<a href="(/casi-studio/([^/]+)/)"[^>]*>\s*<div[^>]*>(.*?)</div>\s*<div[^>]*>(.*?)</div>\s*<div[^>]*>(.*?)</div>\s*</a>', m, re.S)
    filtri = []
    card = []
    for i, (href, slug, etich, tit, desc) in enumerate(schede):
        stato, _, sett = pulisci(etich).partition('·')
        stato, sett = stato.strip().capitalize(), sett.strip().capitalize()
        if sett not in filtri: filtri.append(sett)
        tit = pulisci(tit).rstrip(' >')
        card.append(f'''<a class="t caso" href="{href}" data-g="{e(sett)}" data-su="{i % 3 + 1}"><div class="ft"><img src="{CARD.get(slug, FT.get(slug, ''))}" alt="" loading="lazy"></div>
<div class="pad"><p style="display:flex;gap:8px;flex-wrap:wrap"><span class="chipa" style="background:{COL.get(slug, '#c4dfd8')}">{e(sett)}</span><span class="chipa sc" style="background:#f3f3ee;color:#111311">{e(stato)}</span></p>
<h3 style="margin-top:14px;font-size:clamp(1.6rem,1.4rem + .6vw,2.1rem)">{e(tit)}</h3><p class="mu" style="margin-top:8px">{pulisci(desc)}</p><p style="margin-top:16px;font-weight:600">Leggi il caso <span class="fr">→</span></p></div></a>''')
    f = '<div class="filtri ling" style="margin-top:28px"><button type="button" data-f="tutti" aria-pressed="true">Tutti</button>' + ''.join(f'<button type="button" data-f="{e(x)}" aria-pressed="false">{e(x)}</button>' for x in filtri) + '</div>'
    corpo = f'''<section id="top" data-net="top" style="position:relative;isolation:isolate"><div class="w" style="padding-top:clamp(3rem,2rem + 4vw,6rem);padding-bottom:clamp(2rem,1rem + 3vw,4rem)"><span class="chipa" data-su>Casi studio</span>
<h1 style="margin-top:18px" data-su>Lavori veri, <span class="me">clienti veri.</span></h1><p class="lead" style="margin-top:18px;max-width:52ch" data-su="2">Come abbiamo risolto problemi reali di connettività e sicurezza per aziende, cooperative ed enti.</p></div></section>
<div class="chiaro"><section class="sez" style="padding-bottom:var(--sez)" data-filtri><div class="w">{f}<div class="gr casi" style="margin-top:28px">{''.join(card)}</div></div></section></div>'''
    open(os.path.join(ROOT, 'casi-studio', 'index.html'), 'w', encoding='utf-8').write(pagina(base, corpo, '#c4dfd8'))
    print('ok indice', len(schede))
    return [(s, pulisci(t).rstrip(' >')) for _, s, _, t, _ in schede]


def caso(slug, prossimo):
    base = git(f'casi-studio/{slug}/index.html')
    a = base.index('<main'); m = base[a:base.index('</main>')]
    secs = re.findall(r'<section\b[^>]*>(.*?)</section>', m, re.S)
    hero = secs[0]
    ps = re.findall(r'<p[^>]*>(.*?)</p>', hero, re.S)
    chip = pulisci(ps[0]).replace('CASO STUDIO · ', '').title() if ps else 'Caso studio'
    h1 = re.sub(r'<span[^>]*>', '<span class="me">', re.sub(r'<br\s*/?>', ' ', re.search(r'<h1[^>]*>(.*?)</h1>', hero, re.S).group(1)))
    lead = pulisci(ps[1]) if len(ps) > 1 else ''
    acc, foto = COL.get(slug, '#c4dfd8'), FT.get(slug, '')
    out = [f'''<section style="position:relative;isolation:isolate"><div class="w" style="padding-top:clamp(3rem,2rem + 4vw,6rem)"><p style="display:flex;gap:8px;flex-wrap:wrap" data-su><span class="chipa">Caso studio</span><span class="chipa sc" style="background:#1d211f">{e(chip)}</span></p>
<h1 style="margin-top:18px;max-width:20ch" data-su>{h1}</h1><p class="lead" style="margin-top:18px;max-width:64ch;color:#d7dcd9" data-su="2">{lead}</p></div>
<div class="allarga" style="margin-top:clamp(2rem,1.5rem + 2vw,3.5rem)">{media(foto)}</div></section>''', '<div class="chiaro">']
    n = 0
    for x in secs[1:]:
        ov = re.search(r'<p[^>]*>\s*([A-ZÀ-Ü][A-ZÀ-Ü ·\'’0-9,-]{3,})\s*</p>', x)
        h2 = re.search(r'<h2[^>]*>(.*?)</h2>', x, re.S)
        tit = pulisci(h2.group(1)) if h2 else ''
        cx = ov.group(1).strip().capitalize() if ov else ''
        if '<details' in x:
            dd = [(pulisci(q), r.strip()) for q, r in re.findall(r'<summary[^>]*>(.*?)</summary>\s*<p[^>]*>(.*?)</p>', x, re.S)]
            out.append(G['domande']({'tit': tit or 'Prima di chiedere.', 'voci': dd}))
            continue
        vv = voci(x)
        nota = ''.join(f'<p class="mu" style="margin-top:18px;max-width:70ch">{p}</p>' for p in re.findall(r'</div>\s*<p[^>]*>(.*?)</p>', x, re.S) if 'href' not in p)
        if not vv:
            continue
        if n == 1:  # cosa abbiamo fatto: blocco colorato a righe
            out.append(G['righe']({'chip': cx, 'tit': tit, 'righe': vv, 'fin': 'Vuoi lo stesso schema?', 'cta': 'Progetta la tua soluzione', 'href': '/configuratore/'}))
            if slug in GAL:
                t = ''.join(f'<figure class="t gal{" pr" if c else ""}" data-su="{i % 3 + 1}"><img src="{f}" alt="{e(d)}" loading="lazy"><figcaption>{e(d)}</figcaption></figure>' for i, (f, d, c) in enumerate(GAL[slug]))
                out.append(f'<section class="sez"><div class="w">{G["testa"]("Gli apparati", "Cosa abbiamo montato.")}<div class="gr" style="margin-top:36px;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr))">{t}</div></div></section>')
        else:  # problema e risultato: schede numerate
            c = ''.join(f'<div class="t pad nm" data-su="{i % 3 + 1}"><span class="ic">{i + 1:02d}</span><h3 style="margin-top:14px;font-size:1.7rem">{t}</h3><p class="mu" style="margin-top:8px">{d}</p></div>' for i, (t, d) in enumerate(vv))
            out.append(f'<section class="sez"{" data-buio" if n == 2 else ""}><div class="w">{G["testa"](cx, tit)}<div class="gr" style="margin-top:36px;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))">{c}</div>{nota}</div></section>')
        n += 1
    ps, pt = prossimo
    out.append(f'''<section class="sez" style="padding-bottom:var(--sez)"><div class="w"><a class="succ" href="/casi-studio/{ps}/">{media(FT.get(ps, ''))}<span class="tx"><span class="ov" style="color:#c4dfd8">Caso studio successivo</span><span class="disp" style="display:block;font-size:clamp(2rem,1.5rem + 2vw,3.6rem);margin-top:10px">{e(pt)}</span><span class="btn btn-m" style="margin-top:22px">Leggi il caso<i aria-hidden="true">↗</i></span></span></a>
<p style="margin-top:24px"><a class="btn btn-b" href="/casi-studio/" style="border-color:currentColor;color:inherit">Tutti i casi studio<i aria-hidden="true">↗</i></a></p></div></section></div>''')
    open(os.path.join(ROOT, 'casi-studio', slug, 'index.html'), 'w', encoding='utf-8').write(pagina(base, '\n'.join(out), acc))
    print('ok', slug)


elenco = indice()
for i, (s, _) in enumerate(elenco):
    caso(s, elenco[(i + 1) % len(elenco)])
