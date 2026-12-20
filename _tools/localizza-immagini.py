#!/usr/bin/env python3
"""Immagini ospitate da noi (20/12/2026, Ezio: «quando buttano fuori le immagini, veniamo fuori noi»).
Le foto caricate da siti esterni (Ubiquiti, Teltonika, MikroTik, Shopify, Pexels…) in Google Immagini contano per loro, non
per alpstore.it. Questo script, lanciato dall'azione GitHub «immagini», le scarica una volta, le salva in /img/web/ con un
nome che dice cosa sono (dal testo alternativo) in formato WebP, e cambia gli indirizzi in tutte le pagine.
La tabella _tools/immagini-locali.json (indirizzo esterno → percorso nostro) la usano anche i generatori, così una pagina
rigenerata non torna alle foto esterne. Poi rifà nella sitemap le voci immagine di ogni pagina.
Se un'immagine non si scarica resta com'è (nessuna pagina rotta)."""
import glob, hashlib, html, io, json, os, re, sys, unicodedata, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TAB = os.path.join(ROOT, '_tools', 'immagini-locali.json')
DEST = os.path.join(ROOT, 'img', 'web')
SITO = 'https://alpstore.it'
EST = re.compile(r'https?://(?:images\.svc\.ui\.com|cdn\.ecomm\.ui\.com|wiki\.teltonika-networks\.com|wiki\.teltonika-gps\.com|cdn\.mikrotik\.com|'
                 r'cdn\.shopify\.com|images\.pexels\.com|static\.wixstatic\.com)[^"\'\s)<>]*')


def slug(t):
    t = unicodedata.normalize('NFKD', html.unescape(t)).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'-{2,}', '-', re.sub(r'[^a-z0-9]+', '-', t)).strip('-')[:70] or 'immagine'


def pagine():
    for f in sorted(glob.glob(os.path.join(ROOT, '**', '*.html'), recursive=True)):
        r = os.path.relpath(f, ROOT)
        if r.startswith(('_', '.')) or r.startswith('google'):
            continue
        yield f


def main():
    from PIL import Image
    tab = json.load(open(TAB, encoding='utf-8')) if os.path.exists(TAB) else {}
    os.makedirs(DEST, exist_ok=True)
    nomi = {}  # url -> testo alternativo migliore trovato
    testi = {f: open(f, encoding='utf-8').read() for f in pagine()}
    for t in testi.values():
        for m in re.finditer(r'<img\b[^>]*>', t):
            s = re.search(r'src="([^"]+)"', m.group(0)); a = re.search(r'alt="([^"]*)"', m.group(0))
            if s and EST.match(html.unescape(s.group(1))) and a and a.group(1).strip():
                u = html.unescape(s.group(1)); nomi.setdefault(u, a.group(1))
        for mm in re.finditer(r"n: '([^']+)'[^}]*?img: '([^']+)'", t):
            if EST.match(mm.group(2)):
                nomi.setdefault(mm.group(2), mm.group(1))
        for u in EST.findall(t):
            nomi.setdefault(html.unescape(u), '')
    fatti = errori = 0
    for u, alt in nomi.items():
        if u in tab and os.path.exists(os.path.join(ROOT, tab[u].lstrip('/'))):
            continue
        h = hashlib.sha1(u.encode()).hexdigest()[:8]
        base = slug(alt) if alt else slug(u.split('?')[0].rsplit('/', 1)[-1].rsplit('.', 1)[0])
        rel = f'/img/web/{base}-{h}.webp'
        try:
            req = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0 (alpstore.it immagini)'})
            dati = urllib.request.urlopen(req, timeout=40).read()
            im = Image.open(io.BytesIO(dati))
            im = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB')
            im.thumbnail((1400, 1400))
            im.save(os.path.join(ROOT, rel.lstrip('/')), 'WEBP', quality=82, method=6)
            tab[u] = rel; fatti += 1
        except Exception as exc:  # noqa: BLE001 — resta l'immagine esterna, la pagina non si rompe
            errori += 1; print('NON SCARICATA', u[:120], type(exc).__name__, exc)
    json.dump(tab, open(TAB, 'w', encoding='utf-8'), ensure_ascii=False, indent=1, sort_keys=True)
    # miniature da 360 px per le griglie (catalogo prodotti): stesso nome con -360
    for p in glob.glob(os.path.join(DEST, '*.webp')):
        if p.endswith('-360.webp') or os.path.exists(p[:-5] + '-360.webp'):
            continue
        im = Image.open(p); im.thumbnail((360, 360)); im.save(p[:-5] + '-360.webp', 'WEBP', quality=80, method=6)
    cambi = 0
    for f, t in testi.items():
        o = t
        for u, rel in tab.items():
            for forma in (u, html.escape(u, quote=True), u.replace('&', '&amp;'), json.dumps(u)[1:-1]):
                if forma in t:
                    t = t.replace(forma, SITO + rel)
        if t != o:
            open(f, 'w', encoding='utf-8').write(t); cambi += 1
    # sitemap: voci immagine di ogni pagina dalle sue immagini nostre (massimo 20)
    sm = os.path.join(ROOT, 'sitemap.xml'); x = open(sm, encoding='utf-8').read()
    def voce(m):
        loc = m.group(1); p = loc.replace(SITO, '').strip('/')
        cand = [os.path.join(ROOT, p, 'index.html'), os.path.join(ROOT, p + '.html'), os.path.join(ROOT, 'index.html') if not p else '']
        f = next((c for c in cand if c and os.path.exists(c)), None)
        resto = re.sub(r'<image:image>.*?</image:image>', '', m.group(2), flags=re.S)
        if not f:
            return m.group(0)
        pg = open(f, encoding='utf-8').read(); imgs = []
        for s in re.findall(r'<img\b[^>]*\bsrc="([^"]+)"', pg) + re.findall(r'<meta property="og:image" content="([^"]+)"', pg):
            s = html.unescape(s)
            if s.startswith('/'):
                s = SITO + s
            if s.startswith(SITO) and re.search(r'\.(webp|jpe?g|png)$', s) and not s.endswith('-360.webp') and s not in imgs:
                imgs.append(s)
        return f'<url><loc>{loc}</loc>' + ''.join(f'<image:image><image:loc>{html.escape(i)}</image:loc></image:image>' for i in imgs[:20]) + resto + '</url>'
    x = re.sub(r'<url><loc>([^<]+)</loc>(.*?)</url>', voce, x, flags=re.S)
    open(sm, 'w', encoding='utf-8').write(x)
    print(f'scaricate {fatti}, non scaricate {errori}, pagine cambiate {cambi}, immagini in sitemap {x.count("<image:loc>")}')


if __name__ == '__main__':
    main()
