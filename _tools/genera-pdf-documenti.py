#!/usr/bin/env python3
"""Carta dei servizi e Condizioni di vendita nello stile AlpStore chiaro e pastello, come AS-01/AS-02 (Ezio, 12/12/2026).
Il testo resta IDENTICO a quello dei PDF pubblicati (si legge dal PDF di main e si verifica parola per parola).
Uso: python3 _tools/genera-pdf-documenti.py"""
import html as H, importlib.util, os, re, subprocess, tempfile
import pymupdf
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
spec = importlib.util.spec_from_file_location('sim', os.path.join(ROOT, '_tools/genera-pdf-sim.py'))
sim = importlib.util.module_from_spec(spec); spec.loader.exec_module(sim)
e = H.escape


def da_main(path):
    raw = subprocess.run(['git', 'show', f'main:{path}'], cwd=ROOT, capture_output=True, check=True).stdout
    return pymupdf.open(stream=raw, filetype='pdf')


def testata(ov, titolo, sub, chips):
    cl = ['c1', 'c2', 'c3', 'c4']
    c = ''.join(f'<span class="chip {cl[i % 4]}">{e(t)}</span>' for i, t in enumerate(chips))
    return (f'<div class="testa"><div class="marchio"><i>Λ</i>AlpStore<span class="ov" style="margin-left:6px">by KonnectAlps</span></div>'
            f'<div class="ov" style="margin-top:12px">{e(ov)}</div><h1>{e(titolo)}</h1><p class="sub">{e(sub)}</p><div class="meta">{c}</div></div>')


# Correzioni decise da Ezio il 12/12/2026: orario d'ufficio 8-18, support@ per assistenza e reclami, info@ per le informazioni.
CORREZIONI = {
    'Telefono: +39 0471 840048 nella fascia oraria 8.30-19.30 nei giorni feriali':
        'Telefono: +39 0471 840048, dal lunedì al venerdì dalle 8 alle 18',
    'E-mail: info@konnectalps.it':
        'Assistenza, guasti e reclami: support@konnectalps.it\nInformazioni: info@konnectalps.it\nPagina di supporto: konnectalps.it/supporto',
}
AGGIORNAMENTO = '12/12/2026'


def carta():
    d = da_main('documenti/carta-dei-servizi-konnectalps.pdf')
    out, testo, aggiorn = [], [], None
    for n, p in enumerate(d):
        for b in p.get_text('dict')['blocks']:
            if 'lines' not in b:
                continue
            y = b['bbox'][1]
            s0 = b['lines'][0]['spans'][0]
            righe = [' '.join(sp['text'] for sp in l['spans']).strip() for l in b['lines']]
            corretto = any(r in CORREZIONI for r in righe)
            righe = [x for r in righe for x in CORREZIONI.get(r, r).split('\n')]
            t = ' '.join(righe).strip()
            if y < 45 or y > 805 or (n == 0 and y < 190) or not t:
                continue  # testata, piè di pagina e frontespizio del vecchio PDF
            if t.startswith('Konnect') and 'lps' in t and len(t) < 20:
                continue
            if '$' in t and '#' in t:
                continue  # barra contatti finale: rifatta sotto
            m = re.match(r'^Ultimo aggiornamento:\s*(.+)$', t)
            if m:
                aggiorn = AGGIORNAMENTO; continue
            font, size = s0['font'], round(s0['size'], 1)
            testo.append(t)
            if font.startswith('DejaVuSansMono') and t.startswith('PARTE'):
                mm = re.match(r'^PARTE\s+([IVX]+)\s+(.*)$', t)
                out.append(f'<h2><span class="n">Parte {mm.group(1)}</span> {e(mm.group(2).capitalize())}</h2>' if mm else f'<h2>{e(t)}</h2>')
            elif font == 'DejaVuSans-Bold' and size >= 9:
                out.append(f'<h3>{e(t)}</h3>')
            elif t.startswith('//'):
                items, cur = [], ''
                for r in righe:
                    if r.startswith('//'):
                        if cur: items.append(cur)
                        cur = r[2:].strip()
                    else:
                        cur += ' ' + r
                items.append(cur)
                out.append('<ul>' + ''.join(f'<li>{e(i)}</li>' for i in items) + '</ul>')
            elif font.startswith('DejaVuSansMono') or t.isupper():
                out.append(f'<div class="nota" style="background:#c4dfd8">' + '<br>'.join(e(r) for r in righe) + '</div>')
            elif corretto:
                out.extend(f'<p>{e(r)}</p>' for r in righe)
            else:
                out.append(f'<p>{e(t)}</p>')
    assert aggiorn, 'data di aggiornamento non trovata'
    body = testata('Documentazione contrattuale', 'Carta dei Servizi', 'Principi, rapporti con i Clienti, assistenza, standard di qualità e indennizzi',
                   ['KonnectAlps S.r.l. · Trento', 'P.IVA 02805640220 · REA TN-251228', f'Aggiornamento {aggiorn}']) + ''.join(out)
    body += (f'<p class="ov" style="margin-top:14px">Ultimo aggiornamento: {e(aggiorn)}</p>'
             '<div class="nota" style="background:#c4dfd8">Supporto clienti 0471 840048 (lun–ven 8–18) · support@konnectalps.it · info@konnectalps.it · PEC konnectalps@pec.it</div>')
    return body, aggiorn


def vendita():
    d = da_main('documenti/AlpStore-condizioni-vendita.pdf')
    p = d[0]
    blocchi = [b for b in p.get_text('dict')['blocks'] if 'lines' in b]
    righe = [(round(b['bbox'][1]), b['lines'][0]['spans'][0], ' '.join(' '.join(sp['text'] for sp in l['spans']).strip() for l in b['lines']).strip()) for b in blocchi]
    titoli = {'Prezzi', 'Linee 5G e Alps IoT', 'Apparati', 'Spedizioni', 'Pagamenti', 'Contratto'}
    out, dopo = [], False
    for y, s, t in righe:
        if t in titoli:
            out.append(f'<h2>{e(t)}</h2>'); dopo = True
        elif dopo and not t.startswith('alpstore.it ·') and 'P.IVA' not in t:
            out.append(f'<p>{e(t)}</p>')
    body = testata('Allegato all’offerta', 'Condizioni di vendita', 'Configurato da noi. Controllato da te.', ['AlpStore by KonnectAlps', 'Solo imprese con partita IVA']) + ''.join(out)
    body += '<div class="nota" style="background:#c4dfd8;margin-top:14px">alpstore.it · 0471 840048 · commerciale@konnectalps.it</div>'
    return body


CSS_PIU = 'h3{font:700 11pt/1.25 Roboto,sans-serif;margin:12px 0 4px;color:#111311;break-after:avoid} h2 .n{white-space:nowrap}'


def stampa(pg, body, out, sinistra, destra):
    pg.set_content(f'<!doctype html><html lang="it"><meta charset="utf-8"><style>{sim.CSS}{CSS_PIU}</style><body>{body}</body></html>', wait_until='load')
    pg.evaluate('document.fonts.ready')
    s = 'font:7pt Roboto,Arial,sans-serif;color:#5f6663;width:100%;padding:0 15mm;display:flex;justify-content:space-between'
    pg.pdf(path=out, format='A4', print_background=True, display_header_footer=True, header_template='<div></div>',
           footer_template=f'<div style="{s}"><span>{sinistra}</span><span>{destra} · Pag. <span class="pageNumber"></span>/<span class="totalPages"></span></span></div>',
           margin={'top': '16mm', 'bottom': '18mm', 'left': '15mm', 'right': '15mm'})


def parole(pdf_bytes_or_path):
    t = subprocess.run(['pdftotext', pdf_bytes_or_path, '-'], capture_output=True, text=True).stdout
    return re.findall(r'\w+', t.lower())


if __name__ == '__main__':
    bc, agg = carta()
    bv = vendita()
    piede = 'KonnectAlps S.r.l. · Via Praga 5, 38121 Trento · P.IVA 02805640220'
    with sync_playwright() as p:
        br = p.chromium.launch(); pg = br.new_page()
        stampa(pg, bc, os.path.join(ROOT, 'documenti/carta-dei-servizi-konnectalps.pdf'), piede, 'Carta dei Servizi')
        stampa(pg, bv, os.path.join(ROOT, 'documenti/AlpStore-condizioni-vendita.pdf'), 'AlpStore è un marchio di ' + piede, 'Condizioni di vendita')
        br.close()
    # Verifica: ogni parola del vecchio PDF c'è nel nuovo, nello stesso ordine
    import difflib
    for f in ['documenti/carta-dei-servizi-konnectalps.pdf', 'documenti/AlpStore-condizioni-vendita.pdf']:
        with tempfile.NamedTemporaryFile(suffix='.pdf') as tmp:
            tmp.write(subprocess.run(['git', 'show', f'main:{f}'], cwd=ROOT, capture_output=True).stdout); tmp.flush()
            a, b = parole(tmp.name), parole(os.path.join(ROOT, f))
        manca = [x[2:] for x in difflib.ndiff(a, b) if x.startswith('- ')]
        print(f, 'parole vecchie', len(a), 'nuove', len(b), 'mancanti:', manca)
