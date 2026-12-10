#!/usr/bin/env python3
"""Pagine dei settori (/settori/<nome>/) nello stile nuovo, ricavate dalla pagina pubblicata su main senza riscrivere i testi.
Ogni <section> della pagina vecchia diventa un blocco del modello delle pagine servizio:
  apertura  → titolo, testo e pulsanti; le voci della sezione «Il problema» diventano le schede a fisarmonica
  voci titolo+testo → blocco colorato a righe (il primo) o voci che si aprono (gli altri)
  domande (<details>) → domande che si aprono
  il resto (tabelle, passi, prezzi) → blocco libero con lo stile nuovo, testo invariato.
Uso:  python3 _tools/genera-settore.py freddo   (oppure «tutti»)"""
import html as H, os, re, runpy, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
G = runpy.run_path(os.path.join(ROOT, '_tools', 'genera-servizio.py'), run_name='lib')
P = lambda k: f'/img/prodotti/{k}.webp'
# colore e foto per settore (solo apparati del nostro catalogo che servono davvero a quel settore)
SET = {
 'freddo': ('#a1fffc', ['unifi-superlink-environmental', 'teltonika-rutx50', 'mikrotik-knot', 'unifi-g6-dome']),
 'hotel': ('#fcafff', ['unifi-access-point-u7-pro', 'unifi-access-g2-reader', 'unifi-g6-turret', 'zte-mc889-pro']),
 'energia': ('#faffa1', ['teltonika-trb500', 'teltonika-rutx50', 'mikrotik-atl-5g-r16', 'unifi-superlink-environmental']),
 'cantieri': ('#ffcdaf', ['unifi-g6-bullet', 'teltonika-rutm50', 'unifi-g6-instant', 'unifi-ai-pro']),
 'flotte': ('#c9d7ff', ['teltonika-rutm50', 'teltonika-rut276', 'teltonika-gh5200', 'teltonika-rutx50']),
 'negozi': ('#ff9799', ['unifi-g6-dome', 'zte-mc889-pro', 'unifi-access-g2-reader', 'unifi-access-point-u7-pro']),
 'cantine': ('#fcafff', ['unifi-superlink-environmental', 'teltonika-rutx50', 'unifi-g6-bullet', 'mikrotik-knot']),
 'farmacie': ('#90fd94', ['unifi-superlink-environmental', 'zte-mc889-pro', 'unifi-g6-dome', 'unifi-access-g2-reader']),
 'industria': ('#faffa1', ['teltonika-trb500', 'teltonika-rutx50', 'mikrotik-knot', 'unifi-superlink-environmental']),
 'telecamere': ('#ff9799', ['unifi-ai-pro', 'unifi-ai-lpr', 'unifi-g6-turret', 'unifi-g6-bullet']),
}
FOTO = runpy.run_path(os.path.join(ROOT, '_tools', 'servizi', '_foto.py'))['F']
FT = {'freddo': 'freddo', 'hotel': 'hotel', 'energia': 'energia', 'cantieri': 'cantieri', 'flotte': 'flotte', 'negozi': 'negozi', 'cantine': 'cantine', 'farmacie': 'farmacie', 'industria': 'industria', 'telecamere': 'telecamere'}
# foto in più nella pagina del settore (dopo il primo blocco): immagine e didascalia
SEC = {'flotte': ('/img/foto/furgone-router.webp', 'Router e gateway Teltonika montati dentro al furgone, con i cavi in ordine.')}
RGB = ['196 223 216', '255 131 54', '201 215 255', '248 56 255']
pulisci = lambda x: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', ' ', x))).strip()


def voci(x):
    # coppie <div><div>Titolo</div><div>Testo</div></div>
    return [(pulisci(t), d.strip()) for t, d in re.findall(r'<div[^>]*>\s*<div[^>]*>([^<]{2,90})</div>\s*<div[^>]*>(.*?)</div>\s*</div>', x, re.S)]


def libero(x):
    # tiene il contenuto, toglie gli stili in linea e i colori vecchi
    x = re.sub(r'\s(style|class|data-[a-z-]+)="[^"]*"', '', x)
    x = re.sub(r'<(/?)h1', r'<\1h2', x)
    return x


def costruisci(nome, s):
    acc, foto = SET[nome]
    a = s.index('<main'); b = s.index('</main>')
    secs = re.findall(r'<section\b[^>]*>(.*?)</section>', s[a:b], re.S)
    hero = secs[0]
    ps = re.findall(r'<p[^>]*>(.*?)</p>', hero, re.S)
    chip = pulisci(ps[0]) if ps else 'Settori'
    h1 = re.search(r'<h1[^>]*>(.*?)</h1>', hero, re.S).group(1)
    h1 = re.sub(r'<span[^>]*>', '<span class="me">', re.sub(r'<br\s*/?>', ' ', h1))
    lead = pulisci(ps[1]) if len(ps) > 1 else ''
    out = []
    fisa = None; righe_fatte = False
    corpo = []
    for x in secs[1:]:
        ov = re.search(r'<p[^>]*>\s*([A-ZÀ-Ü][A-ZÀ-Ü ·\'’0-9,-]{3,})\s*</p>', x)
        h2 = re.search(r'<h2[^>]*>(.*?)</h2>', x, re.S)
        tit = pulisci(h2.group(1)) if h2 else ''
        chipx = ov.group(1).strip().capitalize() if ov else ''
        if '<details' in x:
            dd = [(pulisci(q), r.strip()) for q, r in re.findall(r'<summary[^>]*>(.*?)</summary>\s*<p[^>]*>(.*?)</p>', x, re.S)]
            corpo.append(G['domande']({'tit': tit or 'Prima di chiedere.', 'voci': dd}))
            altri = re.search(r'<p[^>]*>\s*Altri settori:(.*?)</p>', x, re.S)
            if altri:
                ln = re.findall(r'<a href="([^"]+)"[^>]*>(.*?)</a>', altri.group(1))
                corpo.append('<section class="sez"><div class="w"><p class="ov" style="color:inherit">Altri settori</p><p class="ling" style="margin-top:14px">' + ''.join(f'<a class="btn btn-b" style="min-height:42px;padding:4px 16px;border-color:currentColor;color:inherit" href="{h}">{pulisci(t)}</a>' for h, t in ln if h != f'/settori/{nome}/') + '</p></div></section>')
            continue
        vv = voci(x)
        if len(vv) >= 2 and fisa is None and (chipx.upper().startswith('IL PROBLEMA') or not righe_fatte):
            fisa = [{'t': t, 'd': pulisci(d), 'img': P(foto[i % len(foto)]), 'rgb': RGB[i % 4]} for i, (t, d) in enumerate(vv[:4])]
            if len(vv) > 4:
                corpo.append(G['lista2']({'tit': tit, 'voci': vv[4:]}))
            continue
        if len(vv) >= 2 and not righe_fatte and '<table' not in x:
            corpo.append(G['righe']({'chip': chipx or 'La nostra risposta', 'tit': tit, 'righe': vv, 'fin': 'Progettiamo la tua sede', 'cta': 'Progetta la tua soluzione', 'href': '/configuratore/'}))
            righe_fatte = True
            continue
        if len(vv) >= 2 and '<table' not in x and not re.search(r'>\s*\d\s*<', x):
            corpo.append(G['lista2']({'tit': tit, 'voci': vv, 'sotto': None}))
            continue
        # blocco libero: testo invariato nello stile nuovo
        inner = x
        if ov: inner = inner.replace(ov.group(0), '', 1)
        if h2: inner = inner.replace(h2.group(0), '', 1)
        corpo.append(f'<section class="sez libero"><div class="w">' + (G['testa'](chipx, tit) if tit else '') + f'<div class="lib" data-su>{libero(inner)}</div></div></section>')
    p = {'chip': chip, 'h1': h1, 'lead': lead, 'fisa': fisa or [], 'loghi': [chip.split('·')[-1].strip().upper(), 'ALPS IOT', '5G', 'UNIFI', 'TELTONIKA', 'MIKROTIK']}
    q = [f'<link rel="stylesheet" href="/assets/ka-stile.css"><main id="app" class="ks" style="--acc:{acc}">', G['apertura'](p), f'<div class="allarga" style="margin-top:clamp(2.5rem,2rem + 3vw,4.5rem)"><img src="{FOTO(FT[nome])}" alt="" loading="lazy"></div>', G['loghi'](p['loghi']), '<div class="chiaro">']
    if nome in SEC:
        f, d = SEC[nome]
        corpo.insert(1, f'<section class="sez"><div class="w"><figure class="t gal" style="margin:0" data-su><img src="{f}" alt="{H.escape(d)}" loading="lazy" style="aspect-ratio:16/9"><figcaption>{H.escape(d)}</figcaption></figure></div></section>')
    q += corpo
    q.append(G['finali']([
        {'chip': 'La tua pianta', 'h': 'Segna gli apparati sulla pianta.', 'p': 'Carica la pianta della sede, metti sensori, router e telecamere dove servono e scarica il PDF da allegare alla richiesta.', 'cta': 'Prova la pianta', 'href': '/pianta/'},
        {'chip': 'Progetto', 'h': 'Raccontaci la tua sede.', 'p': 'Quattro domande e un tecnico ti manda il progetto, con prezzi e tempi.', 'cta': 'Progetta la tua soluzione', 'href': '/configuratore/'}]))
    q.append('</div></main><script src="/assets/ka-moto.js" defer></script>')
    return s[:a] + '\n'.join(q) + s[b + 7:]


def indice():
    base = subprocess.run(['git', 'show', 'main:settori/index.html'], cwd=ROOT, capture_output=True, text=True, check=True).stdout
    a = base.index('<main'); b = base.index('</main>')
    schede = re.findall(r'<a href="/settori/([^/]+)/"[^>]*>\s*<div[^>]*>(.*?)</div>\s*<div[^>]*>(.*?)</div>\s*</a>', base[a:b], re.S)
    card = ''.join(f'''<a class="t caso" href="/settori/{n}/" data-su="{i % 3 + 1}"><div class="ft"><img src="{FOTO(FT[n])}" alt="" loading="lazy"></div><div class="pad"><span class="chipa" style="background:{SET[n][0]}">{pulisci(t).rstrip(' >')}</span><p class="mu" style="margin-top:12px">{pulisci(d)}</p><p style="margin-top:14px;font-weight:600">Vedi il settore <span class="fr">→</span></p></div></a>''' for i, (n, t, d) in enumerate(schede) if n in SET)
    corpo = f'''<link rel="stylesheet" href="/assets/ka-stile.css"><main id="app" class="ks" style="--acc:#c4dfd8"><section id="top" data-net="top" style="position:relative;isolation:isolate"><div class="w" style="padding-top:clamp(3rem,2rem + 4vw,6rem);padding-bottom:clamp(2rem,1rem + 3vw,4rem)"><span class="chipa" data-su>Settori</span>
<h1 style="margin-top:18px" data-su>Ogni settore ha i suoi problemi.<br><span class="me">Noi partiamo da quelli.</span></h1><p class="lead" style="margin-top:18px;max-width:52ch" data-su="2">Alps IoT, Connessione 5G, telecamere e sensori, configurati per il lavoro che fai.</p></div></section>
<div class="chiaro"><section class="sez" style="padding-bottom:var(--sez)"><div class="w"><div class="gr casi">{card}</div></div></section>''' + G['finali']([
        {'chip': 'La tua pianta', 'h': 'Segna gli apparati sulla pianta.', 'p': 'Carica la pianta della sede, metti sensori, router e telecamere dove servono e scarica il PDF da allegare alla richiesta.', 'cta': 'Prova la pianta', 'href': '/pianta/'},
        {'chip': 'Progetto', 'h': 'Il tuo settore non c’è?', 'p': 'Raccontaci cosa fai: partiamo dal tuo problema, come per gli altri.', 'cta': 'Progetta la tua soluzione', 'href': '/configuratore/'}]) + '</div></main><script src="/assets/ka-moto.js" defer></script>'
    open(os.path.join(ROOT, 'settori', 'index.html'), 'w', encoding='utf-8').write(base[:a] + corpo + base[b + 7:])
    print('ok indice', len(schede))


def main():
    if sys.argv[1] == 'indice':
        return indice()
    nomi = list(SET) if sys.argv[1] == 'tutti' else sys.argv[1:]
    for nome in nomi:
        s = subprocess.run(['git', 'show', f'main:settori/{nome}/index.html'], cwd=ROOT, capture_output=True, text=True, check=True).stdout
        out = costruisci(nome, s)
        open(os.path.join(ROOT, 'settori', nome, 'index.html'), 'w', encoding='utf-8').write(out)
        print('ok', nome, len(out))


main()
