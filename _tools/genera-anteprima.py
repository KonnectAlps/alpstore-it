#!/usr/bin/env python3
"""Anteprima completa della nuova grafica in /anteprima/ (noindex, non collegata dal sito).
Home e «La tua pianta» sono le versioni nuove (ramo restyle-menta); tutte le altre pagine sono le pagine di oggi
con la «pelle» nuova (assets/ka-pelle.css + ka-pelle.js). I link interni restano dentro /anteprima/.
Rilanciare dopo ogni modifica:  python3 _tools/genera-anteprima.py   (poi commit e push).
Da cancellare insieme alla cartella anteprima/ quando la grafica è approvata o scartata."""
import os, re, shutil, subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'anteprima')
SALTA = {'.git', 'anteprima', '_tools', '_docs', '_articoli', 'assets', 'fonts', 'img', 'documenti', 'condizioni-sim'}
BANNER = ('<div style="background:#c4dfd8;color:#000;text-align:center;font:600 14px Roboto,sans-serif;padding:8px 16px">'
          'Anteprima della nuova grafica · <a href="/anteprima/" style="color:#000">Home</a> · '
          '<a href="/anteprima/pianta/" style="color:#000">La tua pianta</a> · il sito pubblicato non cambia</div>')

def link_interni(s):
    # /pagina/ o /pagina (senza estensione) -> /anteprima/pagina/ ; file con estensione restano dove sono
    def r(m):
        q, url = m.group(1), m.group(2)
        if url.startswith('/anteprima') or url.startswith('//'):
            return m.group(0)
        path = url.split('#')[0].split('?')[0]
        if re.search(r'\.[a-z0-9]{2,5}$', path, re.I):
            return m.group(0)
        if path.split('/')[1:2] and path.split('/')[1] in SALTA:
            return m.group(0)
        return f'href={q}/anteprima{url}'
    return re.sub(r'href=(["\'])(/[^"\']*)', r, s)

def sistema(s, pelle):
    s = s.replace('href="/#partner"', 'href="/partner/"')  # la voce Partner del menu porta alla pagina nuova
    s = re.sub(r'<link rel="canonical"[^>]*>', '', s)
    s = s.replace('<head>', '<head><meta name="robots" content="noindex,nofollow">', 1)
    s = re.sub(r'<title>', '<title>ANTEPRIMA · ', s, count=1)
    s = link_interni(s)
    if pelle:
        s = s.replace('</head>', '<link rel="stylesheet" href="/assets/ka-pelle.css"></head>', 1)
        i = s.rfind('</body>')  # l'ultimo: dentro gli script ci possono essere stringhe con '</body>'
        s = s[:i] + '<script src="/assets/ka-pelle.js" defer></script>' + s[i:]
    s = re.sub(r'(<main\b)', BANNER + r'\1', s, count=1)
    return s

def main():
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    n = 0
    for dirpath, dirs, files in os.walk(ROOT):
        rel = os.path.relpath(dirpath, ROOT)
        top = rel.split(os.sep)[0]
        if rel != '.' and (top in SALTA or top.startswith('.')):
            dirs[:] = []
            continue
        for f in files:
            if not f.endswith('.html') or f.startswith('google'):
                continue
            src = os.path.join(dirpath, f)
            dst = os.path.join(OUT, rel, f) if rel != '.' else os.path.join(OUT, f)
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            s = open(src, encoding='utf-8').read()
            open(dst, 'w', encoding='utf-8').write(sistema(s, pelle=True))
            n += 1
    # home e pianta nuove dal ramo restyle-menta
    NUOVE = ['index.html', 'pianta/index.html', 'iot/index.html', '5g/index.html', 'videosorveglianza/index.html', 'sicurezza/index.html', 'sd-wan/index.html', 'partner/index.html', 'configuratore/index.html'] + [f'settori/{x}/index.html' for x in ['freddo','hotel','energia','cantieri','flotte','negozi','cantine','farmacie','industria','telecamere']] + ['settori/index.html', 'casi-studio/index.html'] + [f'casi-studio/{x}/index.html' for x in ['famiglie-cooperative-backup-5g','negozio-montagna-5g-videosorveglianza','impianti-energia-zona-di-confine','iot-impianti-remoti-accesso','pa-accessi-parcheggi']]  # pagine già rifatte nel ramo restyle-menta
    # schede prodotto rifatte nel ramo restyle-menta (SCHEDE_PRODOTTO)
    ls = subprocess.run(['git', 'ls-tree', '-d', '--name-only', 'restyle-menta:prodotti/'], cwd=ROOT, capture_output=True, text=True, check=True).stdout.split()
    NUOVE = NUOVE + [f'prodotti/{d}/index.html' for d in ls]
    for path, dst in [(x, x) for x in NUOVE]:
        s = subprocess.run(['git', 'show', f'restyle-menta:{path}'], cwd=ROOT, capture_output=True, text=True, check=True).stdout
        os.makedirs(os.path.dirname(os.path.join(OUT, dst)), exist_ok=True)
        open(os.path.join(OUT, dst), 'w', encoding='utf-8').write(sistema(s, pelle=False))
    print(f'{n} pagine con la pelle nuova + home e pianta nuove in anteprima/')

main()
