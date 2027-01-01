#!/usr/bin/env python3
"""Pagine servizio AlpStore sul modello delle pagine di konnectalps.it (Monitoraggio, VoIP, Connettività avanzata).
Ogni pagina è un dizionario in _tools/servizi/<pagina>.py (variabile PAGINA); intestazione e piè di pagina restano quelli
della pagina pubblicata su main, cambia solo <main>.   Uso:  python3 _tools/genera-servizio.py iot
Blocchi, nell'ordine di konnectalps.it: apertura con fisarmonica su sfondo animato · marchi che scorrono · titolo e voci che
si aprono · palco a tutta larghezza con tre passi · blocco colorato a righe · prezzi · giostra di numeri con frecce ·
linguette per tipo di cliente · fondo a grafico animato · due foto in cornice · confronto · il nostro metodo ·
prodotto in vetrina · domande · due riquadri finali. Lo sfondo passa da chiaro a scuro sulle sezioni con data-buio."""
import html as H, json, os, runpy, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
e = H.escape
FR = '<i aria-hidden="true">↗</i>'


def btn(t, href, cls='btn-m', st=''):
    return f'<a class="btn {cls}" href="{href}"{f" style={chr(34)}{st}{chr(34)}" if st else ""}>{t}{FR}</a>'


def testa(chip, tit, sotto=None, id_=None, chipcls='chipa'):
    return (f'<span class="{chipcls}" data-su>{chip}</span><h2{f" id={chr(34)}{id_}{chr(34)}" if id_ else ""} style="margin-top:16px;max-width:22ch" data-su>{tit}</h2>'
            + (f'<p class="lead mu" style="margin-top:16px;max-width:60ch" data-su>{sotto}</p>' if sotto else ''))


def eroe(foto, giro=None):
    li = ''.join(
        f'<li class="t" data-su="{i%3+1}"><a class="copri" href="/prodotti/{u}/" aria-label="{e(al)}"></a>'
        + ('<span class="bollo">Λ AI</span>' if ai else '')
        + f'<div class="foto" style="height:220px"><img src="{im}" alt="{e(al)}" loading="lazy"></div><p class="did">{al}</p></li>'
        for i, (im, u, al, ai) in enumerate(foto))
    g = (f' data-giro><script type="application/json">{json.dumps([dict(i=a, u=b, n=c, ai=d) for a, b, c, d in giro], ensure_ascii=False)}</script' if giro else '')
    return f'<ul class="gr eroe" style="list-style:none;padding:0;margin:clamp(2.5rem,2rem + 3vw,4.5rem) 0 0"{g}>{li}</ul>'


def apertura(p):
    fi = ''.join(
        f'<button type="button" class="fi{" aperta" if i == 0 else ""}" aria-expanded="{"true" if i == 0 else "false"}">'
        f'<span class="seta" aria-hidden="true" style="--seta2:{x.get("rgb", "255 131 54")}"></span><span class="num">{i+1:02d}</span><span class="ver">{x["t"]}</span>'
        + (f'<img src="{x["img"]}" alt="" loading="lazy">' if x.get('img') else '')
        + f'<span class="cnt"><span class="disp" style="font-size:2rem;display:block">{x["t"]}</span><span style="display:block;margin-top:8px;color:#d7dcd9">{x["d"]}</span></span></button>'
        for i, x in enumerate(p.get('fisa', [])))
    sotto = eroe(p['foto'], p.get('giro')) if p.get('foto') else f'<div class="fisa foto-f" style="margin-top:clamp(2.5rem,2rem + 3vw,4.5rem)" data-su="3">{fi}</div>'
    b2 = btn(p['cta2'][0], p['cta2'][1], 'btn-b') if p.get('cta2') else ''
    return f'''<section id="top"{' data-net="top"' if p.get('net') else ''} style="position:relative;isolation:isolate"><div class="w" style="padding-top:clamp(3rem,2rem + 4vw,6rem)">
<span class="chipa" data-su>{p["chip"]}</span>
<div style="display:grid;gap:28px;align-items:end;grid-template-columns:repeat(auto-fit,minmax(min(100%,440px),1fr));margin-top:18px">
<h1 data-su>{p["h1"]}</h1>
<div data-su="2"><p class="lead" style="max-width:48ch">{p["lead"]}</p><p style="display:flex;flex-wrap:wrap;gap:12px;margin-top:22px">{btn(*p.get("cta1", ("Progetta la tua soluzione", "/configuratore/")))}{b2}</p></div></div>
{sotto}</div></section>'''


def loghi(nomi):
    s = ''.join(f'<span>{n}</span>' for n in nomi)
    return f'<div class="loghi" style="margin-top:clamp(3rem,2rem + 3vw,4.5rem)" aria-label="Marchi che usiamo"><div>{s}{s}</div></div>'


def marq(voci):
    v = ''.join(f'<span>{t}</span><span><b>Λ</b></span>' for t in voci)
    return f'<div class="marq" style="margin-top:clamp(3rem,2rem + 4vw,5rem)" aria-hidden="true"><div>{v}{v}</div></div>'


def lista2(x, chiaro=False):
    v = ''.join(f'<details{" open" if i == 0 else ""}><summary>{t}</summary><p class="mu">{d}</p></details>' for i, (t, d) in enumerate(x['voci']))
    sotto = f'<p class="lead mu" style="margin-top:16px;max-width:46ch">{x["sotto"]}</p>' if x.get('sotto') else ''
    return f'<section class="sez"><div class="w lista2"><div data-su><h2 style="max-width:16ch">{x["tit"]}</h2>{sotto}</div><div data-su="2">{v}</div></div></section>'


def palco(x):
    # Ogni passo ha o una foto a tutto schermo («img») o una schermata del portale in cornice («scr») sopra lo sfondo menta.
    D = [{'chip': s['chip'], 'h': s['h'], 'p': s['p'], 'img': s.get('img', ''), 'scr': s.get('scr', ''), 'alt': s['alt']} for s in x['passi']]
    s0 = D[0]
    b = ''.join(f'<button type="button" aria-pressed="{"true" if i == 0 else "false"}"><img src="{s["min"]}" alt="" loading="lazy"><span>{s["nome"]}</span></button>' for i, s in enumerate(x['passi']))
    nas = lambda v: '' if v else ' style="display:none"'
    return f'''<section class="palco sez-p" data-scelta data-auto aria-label="{e(x["aria"])}"><script type="application/json">{json.dumps(D, ensure_ascii=False)}</script>
<span class="seta" aria-hidden="true" style="z-index:-2"></span><div class="bg"><img data-t="img" src="{s0["img"]}" alt=""{nas(s0["img"])} style="object-position:{x.get("pos", "50% 50%")}"></div>
<div class="w" style="padding-top:var(--sez);padding-bottom:var(--sez)"><div class="txt-p"><span class="chipa" data-t="chip">{s0["chip"]}</span><h2 style="margin-top:16px" data-t="h">{s0["h"]}</h2><p class="lead" style="margin-top:16px;color:#d7dcd9" data-t="p">{s0["p"]}</p></div>
<div class="schermo"><img data-t="scr" src="{s0["scr"]}" alt="{e(s0["alt"])}" loading="lazy"{nas(s0["scr"])}></div>
<div class="passi" data-scelta-b>{b}</div></div></section>'''


def kit(x):
    # «Il nostro armadio tipo»: gli apparati che montiamo di solito, uno sotto l'altro come in un armadio
    r = ''.join(f'<a class="ku" href="/prodotti/{u}/" data-su="{i % 4 + 1}"><span class="un">{z[0] if z else f"{i + 1}U"}</span><img src="{z[1] if len(z) > 1 else f"/img/prodotti/{u}-ritaglio.webp"}" alt="{e(n)}" loading="lazy"><span class="kt"><b>{n}</b><span>{d}</span></span><span class="go" aria-hidden="true">↗</span></a>' for i, (u, n, d, *z) in enumerate(x['pezzi']))
    return f'''<section class="sez"><div class="w"><div style="display:grid;gap:28px;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));align-items:end"><div>{testa(x["chip"], x["tit"])}</div><p class="mu" data-su>{x["sotto"]}</p></div>
<div class="kit" style="margin-top:36px"><div class="rk">{r}</div><div class="cavi" data-su="2"><img class="fc" src="/img/foto/unifi-udm-switch.webp" alt="Dream Machine Pro e switch Pro Max con i cavi Etherlighting" loading="lazy"><p><b>Cavi corti e ordinati</b><span>Etherlighting, con il connettore che si illumina insieme alla porta dello switch, oppure cavi neri da 0,25 e 0,50 m. L’armadio resta ordinato e si legge a colpo d’occhio.</span></p><a class="btn btn-m" href="/prodotti/unifi-cavi-di-rete-etherlighting/">Vedi i cavi<i aria-hidden="true">↗</i></a></div></div></div></section>'''


def righe(x):
    r = ''.join(f'<div class="r" data-su><h3>{t}</h3><p>{d}</p></div>' for t, d in x['righe'])
    return f'''<section class="sez"><div class="w">{testa(x["chip"], x["tit"])}
<div class="righe-c" style="margin-top:clamp(2rem,1.5rem + 2vw,3.5rem)">{r}<div class="fin"><h3 style="font-size:1.9rem">{x["fin"]}</h3>{btn(x["cta"], x["href"])}</div></div></div></section>'''


def prezzi(x):
    c = ''.join(f'<div class="t pad b-iot" data-su="{i+1}"><p class="ov mu" style="color:var(--muto)">{a}</p><p class="prezzo" style="margin-top:14px">{p}<span class="mu" style="font:400 14px Roboto,sans-serif;margin-left:8px">{u}</span></p><p class="mu" style="margin-top:12px;font-size:14px">{d}</p></div>' for i, (a, p, u, d) in enumerate(x['voci']))
    return f'<section class="sez"><div class="w">{testa(x["chip"], x["tit"], x.get("sotto"))}<div class="gr" style="margin-top:36px;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr))">{c}</div></div></section>'


def giostra(x):
    # Pannello «cifre»: come un riquadro del portale. Etichetta, numero che sale, riga sottile animata, spiegazione.
    import re
    def cella(g, i):
        m = re.match(r'^([0-9]+)(.*)$', g['num'])
        n = f'<span class="n" data-conta="{m.group(1)}">{m.group(1)}</span><span class="u">{m.group(2).strip()}</span>' if m else f'<span class="n">{g["num"]}</span>'
        return f'<div class="cf" data-su="{i%4+1}"><span class="ov">{g["tit"]}</span><p class="v">{n}</p><span class="riga" aria-hidden="true"><b style="--w:{g.get("w", 70)}%"></b></span><p class="d">{g["d"]}</p></div>'
    c = ''.join(cella(g, i) for i, g in enumerate(x['schede']))
    return f'''<section class="sez"><div class="w">{testa(x["chip"], x["tit"])}
<div class="cifre" style="margin-top:clamp(2rem,1.5rem + 2vw,3.5rem)"><div class="cf-h"><span><b class="me">Λ</b> AlpStore · i numeri del servizio</span><span class="live"><i></i>dati dal listino e dalle condizioni</span></div><div class="cf-g">{c}</div></div></div></section>'''


def linguette(x):
    D = [{'chip': v['chip'], 'h': v['h'], 'p': v['p'], 'img': v['img'], 'alt': v['h'], 'bh': v['bh'], 'bp': v['bp']} for v in x['voci']]
    v0 = x['voci'][0]
    b = ''.join(f'<button type="button" aria-pressed="{"true" if i == 0 else "false"}">{v["nome"]}</button>' for i, v in enumerate(x['voci']))
    return f'''<section class="sez" data-buio data-scelta{f' id="{x["id"]}"' if x.get('id') else ''}><script type="application/json">{json.dumps(D, ensure_ascii=False)}</script><div class="w">{testa(x["chip"], x["tit"], x.get("sotto"))}
<div class="ling" style="margin-top:32px" data-scelta-b>{b}</div>
<div class="tabc"><div class="col"><span class="chipa sc" data-t="chip" style="align-self:flex-start">{v0["chip"]}</span><h3 style="margin-top:auto;font-size:clamp(1.8rem,1.5rem + 1vw,2.6rem)" data-t="h">{v0["h"]}</h3><p style="margin-top:12px" data-t="p">{v0["p"]}</p><p style="margin-top:20px">{btn("Configura", "/configuratore/", "btn-b", "border-color:#111311;color:#111311")}</p></div>
<div class="fo"><img data-t="img"{" class=ph" if "pexels" in v0["img"] or "/foto/" in v0["img"] else ""} src="{v0["img"]}" alt="{e(v0["h"])}" loading="lazy">{"" if x.get("nobx") else f'<div class="bx"><h3 style="font-size:1.7rem" data-t="bh">{v0["bh"]}</h3><p style="margin-top:8px;font-size:14px;color:#4a4f4b" data-t="bp">{v0["bp"]}</p></div>'}</div></div></div></section>'''


def grafico(x):
    barre = ''.join(f'<rect class="bar" x="{40+i*46}" y="{600-h}" width="30" height="{h}" rx="3" style="animation-delay:{(i%7)*.25:.2f}s"/>' for i, h in enumerate([120, 180, 150, 240, 210, 300, 260, 340, 290, 380, 330, 420, 360, 300, 380, 440, 400, 470, 430, 500, 460, 520, 480, 540, 500, 560, 520, 580, 540, 590]))
    svg = f'''<svg class="bgg" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="ks-gb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c4dfd8" stop-opacity=".85"/><stop offset="1" stop-color="#c4dfd8" stop-opacity=".05"/></linearGradient></defs>
<g stroke="#c4dfd8" stroke-opacity=".08">{''.join(f'<line x1="0" y1="{y}" x2="1440" y2="{y}"/>' for y in range(40, 640, 60))}{''.join(f'<line x1="{x}" y1="0" x2="{x}" y2="640"/>' for x in range(0, 1440, 80))}</g>{barre}
<path class="lin" d="M0 520 C 120 500, 200 430, 300 450 S 480 330, 600 360 S 780 250, 900 270 S 1080 160, 1200 190 S 1360 90, 1440 100"/></svg>'''
    return f'''<section class="grafico" data-buio>{svg}<div class="w"><div style="display:grid;gap:40px;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));align-items:center">
<div data-su><span class="chipa">{x["chip"]}</span><h2 style="margin-top:16px">{x["tit"]}</h2><p class="lead" style="margin-top:16px;color:#d7dcd9">{x["p"]}</p><p style="margin-top:26px">{btn(x["cta"], x["href"])}</p></div>
{f'<div class="term" data-su="2" data-righe={chr(39)}{e(json.dumps(x["term"], ensure_ascii=False))}{chr(39)}></div>' if x.get("term") else ''}</div></div></section>'''


def coppia(x):
    c = ''.join(f'<div data-su="{i+1}"><div class="cr" style="--acc:{v.get("c", "var(--acc)")}"><img src="{v["img"]}" alt="{e(v["alt"])}" loading="lazy"{" class=ct" if v.get("ct") else ""} style="object-position:{v.get("pos", "50% 50%")}"></div><h3>{v["t"]}</h3><p class="mu" style="margin-top:10px;max-width:46ch">{v["d"]}</p></div>' for i, v in enumerate(x))
    return f'<section class="sez" data-buio><div class="w coppia">{c}</div></section>'


def confronto(x):
    rr = ''.join(f'<div>{a}</div><div class="k v"><i>✓</i>{b}</div><div class="x"><i>✕</i>{c}</div>' for a, b, c in x['righe'])
    return f'''<section class="sez" data-buio><div class="w"><div style="display:grid;gap:28px;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));align-items:end"><div>{testa(x["chip"], x["tit"]).replace("max-width:22ch", "max-width:18ch")}</div><p class="mu" data-su>{x["sotto"]}</p></div>
<div class="cfr" style="margin-top:40px" data-su><div></div><div class="h k">{x["noi"]}</div><div class="h x">{x["loro"]}</div>{rr}</div></div></section>'''


def metodo(x):
    c = ''.join(f'<div><span class="ic" aria-hidden="true">{ic}</span><h3>{t}</h3><p>{d}</p></div>' for ic, t, d in x['passi'])
    return f'<section class="sez" data-buio><div class="w">{testa(x["chip"], x["tit"])}<div class="metodo" style="margin-top:40px" data-su>{c}</div></div></section>'


def vprod(x):
    li = ''.join(f'<li>{v}</li>' for v in x['punti'])
    return f'''<section class="sez"><div class="w"><div style="display:grid;gap:28px;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));align-items:end"><div>{testa(x["chip"], x["tit"])}</div><p class="mu" data-su>{x["sotto"]}</p></div>
<div class="vprod" style="margin-top:40px"><a class="fo" href="{x["href"]}" data-su><img src="{x["img"]}" alt="{e(x["alt"])}" loading="lazy"></a>
<div class="la" data-su="2"><span class="chipa sc" style="align-self:flex-start">{x["tag"]}</span><h3 style="margin-top:auto;font-size:2.1rem">{x["h"]}</h3><ul>{li}</ul><p style="margin-top:24px">{btn("Vedi la scheda", x["href"], "btn-b", "border-color:#111311;color:#111311")}</p></div></div></div></section>'''


def domande(x):
    return lista2({'tit': x['tit'], 'voci': x['voci'], 'sotto': x.get('sotto')})


def finali(x):
    a, b = x
    return f'''<section class="sez" style="padding-bottom:var(--sez)"><div class="w finali">
<div style="background:var(--menta)" data-su><span class="chipa sc" style="align-self:flex-start">{a["chip"]}</span><h2 style="margin-top:22px">{a["h"]}</h2><p style="margin-top:14px;max-width:46ch">{a["p"]}</p><p class="btns">{btn(a["cta"], a["href"], "btn-b", "border-color:#111311;color:#111311")}</p></div>
<div style="background:#fffffa;scroll-margin-top:90px" data-su="2"{f' id="{b["id"]}"' if b.get("id") else ""}><span class="chipa sc" style="align-self:flex-start">{b["chip"]}</span><h2 style="margin-top:22px">{b["h"]}</h2><p style="margin-top:14px;max-width:46ch">{b["p"]}</p><p class="btns">{btn(b["cta"], b["href"])}</p></div></div></section>'''


def distingue(x):
    chip, tit, txt, cta, href = x
    return f'''<section class="sez"><div class="w"><div style="display:grid;gap:clamp(24px,4vw,64px);grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));align-items:end"><div><span class="chipa" data-su>{chip}</span><h2 style="margin-top:16px;max-width:16ch" data-su>{tit}</h2></div><div data-su="2"><p class="lead mu" style="max-width:56ch">{txt}</p><p class="btns" style="margin-top:26px">{btn(cta, href)}</p></div></div></div></section>'''


def costruisci(p):
    q = [f'<link rel="stylesheet" href="/assets/ka-stile.css"><main id="app" class="ks" style="--acc:{p["acc"]}">', apertura(p), marq(p['marq']) if p.get('marq') else loghi(p['loghi'])]
    q.append(lista2(p['lista'])) if p.get('lista') else None
    q.append(palco(p['palco'])) if p.get('palco') else None
    if p.get('demo'):  # blocco già pronto (es. dimostrazione interattiva)
        q.append(p['demo'].strip())
    q.append('<div class="chiaro">')
    for k, f in [('distingue', distingue), ('kit', kit), ('righe', righe), ('prezzi', prezzi), ('giostra', giostra), ('linguette', linguette), ('grafico', grafico), ('coppia', coppia), ('confronto', confronto), ('metodo', metodo), ('vprod', vprod), ('domande', domande), ('finali', finali)]:
        if p.get(k):
            q.append(f(p[k]))
    q.append('</div></main><script src="/assets/ka-moto.js" defer></script>')
    return '\n'.join(q)


def main():
    nome = sys.argv[1]
    p = runpy.run_path(os.path.join(ROOT, '_tools', 'servizi', f'{nome}.py'))['PAGINA']
    rel = 'index.html' if nome == 'home' else f'{nome}/index.html'
    r = subprocess.run(['git', 'show', f'main:{rel}'], cwd=ROOT, capture_output=True, text=True)
    if r.returncode == 0:
        base = r.stdout
    else:  # pagina nuova: testa e piè di pagina da /iot/, con titolo, descrizione e indirizzo della pagina
        import html as _h, re as _re
        base = subprocess.run(['git', 'show', 'main:iot/index.html'], cwd=ROOT, capture_output=True, text=True, check=True).stdout
        m = p['meta']; t, d, u = _h.escape(m['title']), _h.escape(m['desc']), m['url']
        base = _re.sub(r'<title>.*?</title>', f'<title>{t}</title>', base, count=1, flags=_re.S)
        base = _re.sub(r'(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*', lambda x: x.group(1) + d, base)
        base = _re.sub(r'(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*', lambda x: x.group(1) + t, base)
        base = _re.sub(r'(<link rel="canonical" href=")[^"]*', lambda x: x.group(1) + u, base)
        base = _re.sub(r'(<meta property="og:url" content=")[^"]*', lambda x: x.group(1) + u, base)
        base = _re.sub(r'<script type="application/ld\+json">.*?</script>', '<script type="application/ld+json">' + __import__('json').dumps({'@context': 'https://schema.org', '@type': 'WebPage', 'name': m['title'], 'description': m['desc'], 'url': u, 'inLanguage': 'it-IT', 'publisher': {'@type': 'Organization', 'name': 'KonnectAlps S.r.l.', 'url': 'https://alpstore.it/'}}, ensure_ascii=False) + '</script>', base, count=1, flags=_re.S)
        os.makedirs(os.path.join(ROOT, os.path.dirname(rel)), exist_ok=True)
    if p.get('titolo'):  # pagina esistente che cambia titolo, descrizione e domande per i motori di ricerca
        import re
        t, d = e(p['titolo']), e(p['desc'])
        base = re.sub(r'<title>.*?</title>', lambda _: f'<title>{t}</title>', base, count=1, flags=re.S)
        for k, v in (('name="description"', d), ('property="og:description"', d), ('name="twitter:description"', d), ('property="og:title"', t), ('name="twitter:title"', t)):
            base = re.sub(rf'(<meta {k} content=")[^"]*', lambda m: m.group(1) + v, base)
        pulito = lambda x: H.unescape(re.sub(r'<[^>]+>', '', x))
        faq = {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': pulito(r_)}} for q, r_ in p['domande']['voci']]}

        def dati(m):
            try:
                j = json.loads(m.group(1))
            except ValueError:
                return m.group(0)
            if j.get('@type') == 'FAQPage':
                j = faq
            elif j.get('@type') == 'Service':
                j['name'], j['description'] = p['titolo'].split(' · ')[0], p['desc']
            return '<script type="application/ld+json">' + json.dumps(j, ensure_ascii=False) + '</script>'
        base = re.sub(r'<script type="application/ld\+json">(.*?)</script>', dati, base, flags=re.S)
    a = base.index('<main'); b = base.index('</main>') + 7
    out = base[:a] + costruisci(p) + base[b:]
    open(os.path.join(ROOT, rel), 'w', encoding='utf-8').write(out)
    print('ok', nome, len(out))


if __name__ == "__main__":
    main()
