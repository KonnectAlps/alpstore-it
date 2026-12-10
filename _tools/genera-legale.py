#!/usr/bin/env python3
"""Stile documentale (bozza per approvazione di Ezio): prende una pagina legale di main e ne rifà solo la forma. Il testo
legale resta IDENTICO (verificato parola per parola). Intestazione, piè di pagina, title e meta restano quelli della pagina.
Uso:  python3 _tools/genera-legale.py privacy <cartella-di-uscita>     (scrive <cartella>/privacy/index.html)"""
import html as H, os, re, subprocess, sys
from bs4 import BeautifulSoup

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
e = H.escape
FR = '<i aria-hidden="true">↗</i>'


def git(path):
    return subprocess.run(['git', 'show', f'main:{path}'], cwd=ROOT, capture_output=True, text=True, check=True).stdout


def pulisci(x):
    x = re.sub(r'<colgroup>.*?</colgroup>', '', x, flags=re.S)
    x = re.sub(r' class="(odd|even|header)"', '', x)
    return x


def costruisci(pagina, pdf):
    s = git(f'{pagina}/index.html')
    a = s.index('<main'); b = s.index('</main>') + 7
    pre, post = s[:a], s[b:]
    pre = re.sub(r'<style>[^<]*?data:font/woff2.*?</style>', '', pre, flags=re.S)  # il vecchio foglio con i caratteri incorporati
    m = BeautifulSoup(s[a:b], 'html.parser').find('main')
    over = m.find('div', class_='over').get_text().strip(); h1 = m.find('h1').get_text().strip()
    lead = m.find('p', class_='lead')
    agg = re.search(r'aggiornamento:\s*([0-9/]+)', lead.get_text()).group(1)
    toc = ''; corpo = f'<p class="lead">{lead.decode_contents()}</p>'
    started = False
    for el in m.find_all(recursive=False):
        if el.name in ('h1',) or el.get('class') == ['over'] or el is lead: continue
        if el.name == 'h2':
            t = el.get_text().strip(); mm = re.match(r'^(\d+)\.\s+(.*)$', t)
            n, tt = (mm.group(1), mm.group(2)) if mm else ('', t)
            id_ = el['id']
            toc += f'<li><a href="#{id_}"><span class="n">{n or "·"}</span><span>{e(tt)}</span></a></li>'
            corpo += f'<h2 id="{id_}">' + (f'<span class="n">{n}.</span> ' if n else '') + f'<span>{e(tt)}</span></h2>'
        else:
            corpo += pulisci(str(el))
    testa = (f'<section class="doc-testa" id="top"><div class="w" style="padding-top:clamp(3rem,2rem + 4vw,6rem);padding-bottom:clamp(2rem,1rem + 3vw,4rem)">'
             f'<span class="chipa" data-su>{e(over)}</span><h1 style="margin-top:18px;max-width:18ch" data-su>{e(h1)}</h1>'
             f'<div class="meta" data-su="2"><span class="agg">Ultimo aggiornamento · <b>{e(agg)}</b></span>'
             f'<a class="btn btn-m" href="{pdf}" download>Scarica il PDF{FR}</a>'
             f'<button type="button" class="btn btn-b" onclick="window.print()">Stampa{FR}</button></div></div></section>')
    indice = lambda cl: f'<ol>{toc}</ol>'
    corpo_html = (f'<div class="chiaro"><section class="sez" style="padding-bottom:var(--sez)"><div class="w"><div class="doc-grid">'
                  f'<div><details class="toc-m doc-toc"><summary>Indice del documento</summary>{indice("m")}</details>'
                  f'<nav class="toc-d doc-toc" aria-label="Indice del documento"><span class="ov">Indice</span>{indice("d")}</nav></div>'
                  f'<article class="doc-corpo">{corpo}</article></div></div></section></div>')
    js = ('<script>(function(){var l=document.querySelectorAll(".toc-d a"),h=[].map.call(l,function(a){return document.getElementById(a.getAttribute("href").slice(1))});'
          'if(!("IntersectionObserver" in window))return;var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){l.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+x.target.id)})}})},{rootMargin:"-10% 0px -80% 0px"});h.forEach(function(x){x&&io.observe(x)})})();</script>')
    link = '<link rel="stylesheet" href="/assets/ka-stile.css"><link rel="stylesheet" href="/assets/ka-documento.css">'
    return pre + link + '<main id="app" class="ks" style="--acc:#c4dfd8">' + testa + corpo_html + '</main>' + js + '<script src="/assets/ka-moto.js" defer></script>' + post


if __name__ == '__main__':
    pagina, out = sys.argv[1], sys.argv[2]
    pdf = {'privacy': '/privacy/informativa-privacy-konnectalps.pdf'}[pagina]
    os.makedirs(os.path.join(out, pagina), exist_ok=True)
    open(os.path.join(out, pagina, 'index.html'), 'w').write(costruisci(pagina, pdf))
