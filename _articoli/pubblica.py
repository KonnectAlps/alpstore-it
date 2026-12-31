#!/usr/bin/env python3
"""Publish at most one scheduled AlpStore article per day, touching nothing else.

Each run (daily GitHub Action, or by hand) looks in _articoli/testi/*.md for articles that are:
  - `stato: approvato` in the front matter (missing or any other value = draft, never published);
  - due: `data` has arrived and it is at least 08:00 in Italy (Europe/Rome);
  - not yet online (articoli/<slug>.html does not exist).
If one exists and no article was published today, it publishes the oldest one:
  1. creates articoli/<slug>.html, copying the shell (head styles, header, footer, scripts) of the newest
     article already online, so the page always carries the current site graphics;
  2. adds its card at the top of articoli/index.html (plus the Blog JSON-LD entry and og:image);
  3. adds its row to sitemap.xml, after the /articoli/ row, and its cover to that row.
Every other file stays byte-identical. The published date is the actual day of publication.

Stop switch: the file _articoli/STOP exists, or the environment variable ARTICOLI_STOP is set to a non-empty
value other than 0/false (the Action passes the repository variable ARTICOLI_STOP). Nothing is published.

Usage: python3 _articoli/pubblica.py [--sito DIR] [--adesso 2027-01-05T08:10] [--prova]
  --prova   prints what it would do, writes nothing.
Exit code 0 also when there is nothing to publish. Standard library only.
"""
from __future__ import annotations

import argparse
import html
import json
import os
import re
import sys
from datetime import date, datetime
from pathlib import Path
from zoneinfo import ZoneInfo

BASE = "https://alpstore.it"
ROME = ZoneInfo("Europe/Rome")
HOUR = 8
MONTHS = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto",
          "settembre", "ottobre", "novembre", "dicembre"]
REQUIRED = ["titolo", "slug", "data", "sottotitolo", "descrizione", "tema", "copertina", "copertina_alt"]
CTA_TITLE = "Hai un impianto da collegare?"
CTA_TEXT = "Raccontaci dove si trova, cosa deve comunicare e chi deve accedervi."
CHIP = "#c4dfd8"


class Stop(Exception):
    """A check failed: nothing is written."""


# ---------- sources ----------

def parse(path: Path, site: Path) -> dict:
    text = path.read_text(encoding="utf-8")
    m = re.match(r"^---\n(.*?)\n---\n(.*)$", text, re.S)
    if not m:
        raise Stop(f"{path.name}: front matter missing")
    meta: dict = {}
    for line in m.group(1).splitlines():
        if line.strip():
            k, _, v = line.partition(":")
            meta[k.strip()] = v.strip()
    meta["file"] = path.name
    meta["approved"] = meta.get("stato", "").lower() == "approvato"
    if not meta["approved"]:
        return meta  # drafts are never checked nor published
    missing = [k for k in REQUIRED if not meta.get(k)]
    if missing:
        raise Stop(f"{path.name}: missing {', '.join(missing)}")
    if not re.fullmatch(r"[a-z0-9-]+", meta["slug"]):
        raise Stop(f"{path.name}: slug must be lowercase letters, digits and dashes")
    if meta.get("colore") and not re.fullmatch(r"#[0-9a-fA-F]{6}", meta["colore"]):
        raise Stop(f"{path.name}: colore must be like #c4dfd8")
    try:
        meta["date"] = date.fromisoformat(meta["data"])
    except ValueError:
        raise Stop(f"{path.name}: data must be YYYY-MM-DD") from None
    meta["body"] = m.group(2).strip()
    meta["tags"] = [t.strip() for t in meta.get("tag", "").split(",") if t.strip()]
    for img in [meta["copertina"], *re.findall(r"!\[[^\]]*\]\(([^)]+)\)", meta["body"])]:
        if not (site / "articoli" / "img" / img).is_file():
            raise Stop(f"{path.name}: image not found: articoli/img/{img}")
    return meta


def inline(s: str) -> str:
    s = html.escape(s, quote=False)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])", r"<em>\1</em>", s)
    s = re.sub(r"\[([^\]]+)\]\((https?://[^)\s]+|/[^)\s]*)\)", r'<a href="\2">\1</a>', s)
    return s


def render_body(md: str) -> tuple[str, list[str]]:
    out: list[str] = []
    heads: list[str] = []
    para: list[str] = []
    items: list[str] = []

    def flush() -> None:
        if para:
            out.append(f"<p>{inline(' '.join(para))}</p>")
            para.clear()
        if items:
            out.append("<ul>" + "".join(f"<li>{inline(i)}</li>" for i in items) + "</ul>")
            items.clear()

    for line in md.splitlines():
        s = line.strip()
        if not s:
            flush()
        elif s.startswith("## "):
            flush()
            heads.append(s[3:])
            out.append(f'<h2 id="d{len(heads)}">{inline(s[3:])}</h2>')
        elif s == "---":
            flush()
            out.append("<hr>")
        elif m := re.fullmatch(r"!\[([^\]]*)\]\(([^)]+)\)", s):
            flush()
            alt = html.escape(m.group(1))
            out.append(f'<figure><img src="/articoli/img/{m.group(2)}" alt="{alt}" loading="lazy" width="1600" height="900">'
                       f"<figcaption>{alt}</figcaption></figure>")
        elif s.startswith("- "):
            if para:
                flush()
            items.append(s[2:])
        else:
            if items:
                flush()
            para.append(s)
    flush()
    return "\n".join(out), heads


def nice_date(d: date) -> str:
    return f"{d.day} {MONTHS[d.month - 1]} {d.year}"


def minutes(md: str) -> int:
    return max(1, round(len(re.findall(r"\w+", md)) / 200))


# ---------- pages online ----------

def online(site: Path) -> list[dict]:
    """Articles already published, newest first, read from their own pages."""
    pages = []
    for p in (site / "articoli").glob("*.html"):
        if p.name == "index.html":
            continue
        s = p.read_text(encoding="utf-8")
        m = re.search(r'"datePublished": "(\d{4}-\d{2}-\d{2})"', s)
        t = re.search(r"<h1>(.*?)</h1>", s, re.S)
        if not (m and t):
            raise Stop(f"articoli/{p.name}: datePublished or <h1> not found")
        pages.append({"slug": p.stem, "date": date.fromisoformat(m.group(1)), "titolo_html": t.group(1),
                      "path": p, "html": s})
    return sorted(pages, key=lambda a: (a["date"], a["slug"]), reverse=True)


def sub_once(pattern: str, repl: str, s: str, what: str) -> str:
    new, n = re.subn(pattern, lambda _m: repl, s, flags=re.S)
    if n != 1:
        raise Stop(f"template: {what} found {n} times, expected 1")
    return new


def esc(s: str) -> str:
    return html.escape(s, quote=True)


def article_page(a: dict, day: date, template: str, others: list[dict]) -> str:
    url = f"{BASE}/articoli/{a['slug']}"
    img = f"{BASE}/articoli/img/{a['copertina']}"
    title = f"{a['titolo']} · AlpStore"
    body_html, heads = render_body(a["body"])
    toc = "".join(f'<li><a href="#d{i}">{inline(re.sub(r"^[0-9]+[.]\s*", "", h))}</a></li>'
                  for i, h in enumerate(heads, 1))
    more = "".join(f'<a href="/articoli/{o["slug"]}">{o["titolo_html"]}</a>' for o in others[:3])
    tags = "".join(f"<span>#{esc(t.replace(' ', ''))}</span>" for t in a["tags"])
    li = f'<p class="li">Pubblicato anche su <a href="{esc(a["linkedin"])}">LinkedIn</a></p>' if a.get("linkedin") else ""
    org = {"@type": "Organization", "@id": "https://konnectalps.it/#org", "name": "KonnectAlps S.r.l.",
           "url": "https://konnectalps.it/", "logo": f"{BASE}/icon-512.png"}
    ld = {"@context": "https://schema.org", "@graph": [
        org,
        {"@type": "BlogPosting", "headline": a["titolo"], "description": a["descrizione"], "image": img,
         "datePublished": day.isoformat(), "dateModified": day.isoformat(), "inLanguage": "it-IT",
         "mainEntityOfPage": url, "author": {"@id": org["@id"]}, "publisher": {"@id": org["@id"]}},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "AlpStore", "item": f"{BASE}/"},
            {"@type": "ListItem", "position": 2, "name": "Articoli", "item": f"{BASE}/articoli/"},
            {"@type": "ListItem", "position": 3, "name": a["titolo"], "item": url}]}]}
    ld_json = json.dumps(ld, ensure_ascii=False).replace("</", "<\\/")
    tema = a["tema"].split("·")[0].strip()
    subject = esc("Articolo AlpStore: " + a["titolo"])
    main = f"""<main>
<div class="wrap">
<nav class="crumb" aria-label="Percorso"><a href="/">Home</a> › <a href="/articoli/">Articoli</a> › {esc(tema)}</nav>
<div class="head">
<span class="over">{esc(a['tema'])}</span>
<h1>{esc(a['titolo'])}</h1>
<p class="sub">{esc(a['sottotitolo'])}</p>
<span class="meta"><time datetime="{day.isoformat()}">{nice_date(day)}</time> · {minutes(a['body'])} min di lettura · AlpStore by KonnectAlps</span>
</div>
<figure class="cover"><img src="/articoli/img/{esc(a['copertina'])}" alt="{esc(a['copertina_alt'])}" width="1600" height="900"></figure>
<div class="layout">
<article class="body">
{body_html}
<p class="pay">Configurato da noi<i>.</i> Controllato da te<i>.</i></p>
{li}
</article>
<aside>
{f'<div class="box"><span class="over">In breve</span><h3>Le {len(heads)} domande</h3><ol>{toc}</ol></div>' if heads else ''}
<div class="box"><span class="over">Ne parliamo?</span><h3>{esc(a.get('cta_titolo') or CTA_TITLE)}</h3><p>{esc(a.get('cta_testo') or CTA_TEXT)}</p>
<a class="btn" href="mailto:commerciale@konnectalps.it?subject={subject}">Scrivici</a><a class="tel" href="tel:+390471840048">0471 840048</a></div>
{f'<div class="box more"><span class="over">Altri articoli</span>{more}</div>' if more else ''}
{f'<div class="tags">{tags}</div>' if tags else ''}
</aside>
</div>
</div>
</main>"""
    t, d = esc(title), esc(a["descrizione"])
    s = template
    s = sub_once(r"<title>.*?</title>", f"<title>{t}</title>", s, "<title>")
    s = sub_once(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{d}">', s, "description")
    s = sub_once(r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="{url}">', s, "canonical")
    s = sub_once(r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{t}">', s, "og:title")
    s = sub_once(r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{d}">', s, "og:description")
    s = sub_once(r'<meta property="og:url" content="[^"]*">', f'<meta property="og:url" content="{url}">', s, "og:url")
    s = sub_once(r'<meta property="og:image" content="[^"]*">', f'<meta property="og:image" content="{img}">', s, "og:image")
    s = sub_once(r'<script type="application/ld\+json">.*?</script>', f'<script type="application/ld+json">{ld_json}</script>', s, "JSON-LD")
    s = sub_once(r"<main>.*?</main>", main, s, "<main>")
    return s


def index_with(index: str, a: dict, day: date) -> str:
    chip = a.get("colore") or CHIP
    parts = [p.strip() for p in a["tema"].split("·")]
    label, family = (parts[-1], parts[0]) if len(parts) > 1 else (parts[0], parts[0])
    card = (f'<a class="t caso art" href="/articoli/{a["slug"]}" data-su="1"><div class="ft">'
            f'<img alt="{esc(label)}" src="/articoli/img/{esc(a["copertina"])}" loading="lazy" width="1600" height="900"></div>'
            f'<div class="pad"><p style="display:flex;gap:8px;flex-wrap:wrap"><span class="chipa" style="background:{chip}">{esc(label)}</span>'
            f'<span class="chipa sc" style="background:#f3f3ee;color:#111311">{nice_date(day)} · {esc(family)}</span></p>'
            f'<h3 style="margin-top:14px;font-size:clamp(1.6rem,1.4rem + .6vw,2.1rem)">{esc(a["titolo"])}</h3>'
            f'<p class="mu" style="margin-top:8px">{esc(a["sottotitolo"])}</p>'
            f'<p style="margin-top:16px;font-weight:600">Leggi l’articolo <span class="fr">→</span></p></div></a>')
    first = re.search(r'<a class="t caso art" href="/articoli/', index)
    if not first or index.count('<a class="t caso art"') < 1:
        raise Stop("articoli/index.html: list of cards not found")
    s = index[:first.start()] + card + index[first.start():]
    post = json.dumps({"@type": "BlogPosting", "headline": a["titolo"], "url": f"{BASE}/articoli/{a['slug']}",
                       "datePublished": day.isoformat()}, ensure_ascii=False).replace("</", "<\\/")
    s = sub_once(r'"blogPost": \[', '"blogPost": [' + post + ", ", s, "index blogPost")
    s = sub_once(r'<meta property="og:image" content="[^"]*">',
                 f'<meta property="og:image" content="{BASE}/articoli/img/{a["copertina"]}">', s, "index og:image")
    return s


def sitemap_with(sm: str, a: dict, day: date) -> str:
    imgs = [a["copertina"], *re.findall(r"!\[[^\]]*\]\(([^)]+)\)", a["body"])]
    img_xml = "".join(f"<image:image><image:loc>{BASE}/articoli/img/{esc(i)}</image:loc></image:image>"
                      for i in dict.fromkeys(imgs))
    row = re.search(r"(?m)^(\s*)<url><loc>https://alpstore\.it/articoli/</loc>(.*?)<lastmod>[^<]*</lastmod></url>$", sm)
    if not row:
        raise Stop("sitemap.xml: /articoli/ row not found")
    if f"<loc>{BASE}/articoli/{a['slug']}</loc>" in sm:
        raise Stop("sitemap.xml: article already listed")
    indent, imgs_old = row.group(1), row.group(2)
    cover = f"<image:image><image:loc>{BASE}/articoli/img/{esc(a['copertina'])}</image:loc></image:image>"
    new_index_row = f"{indent}<url><loc>{BASE}/articoli/</loc>{cover}{imgs_old}<lastmod>{day.isoformat()}</lastmod></url>"
    new_row = f"{indent}<url><loc>{BASE}/articoli/{a['slug']}</loc>{img_xml}<lastmod>{day.isoformat()}</lastmod></url>"
    return sm[:row.start()] + new_index_row + "\n" + new_row + sm[row.end():]


# ---------- run ----------

def stopped(site: Path) -> str | None:
    if (site / "_articoli" / "STOP").exists():
        return "file _articoli/STOP"
    v = os.environ.get("ARTICOLI_STOP", "").strip().lower()
    if v and v not in ("0", "false", "no"):
        return "ARTICOLI_STOP"
    return None


def run(site: Path, now: datetime, dry: bool = False) -> str:
    why = stopped(site)
    if why:
        return f"STOP ({why}): nothing published"
    now = now.astimezone(ROME)
    today = now.date()
    pages = online(site)
    if not pages:
        raise Stop("no article online to use as template")
    if any(p["date"] == today for p in pages):
        return f"already one article published on {today}: nothing more today"
    if now.hour < HOUR:
        return f"before {HOUR}:00 in Italy: nothing published"
    arts = [parse(p, site) for p in sorted((site / "_articoli" / "testi").glob("*.md"))]
    have = {p["slug"] for p in pages}
    slugs = [a["slug"] for a in arts if a.get("approved")]
    if len(set(slugs)) != len(slugs):
        raise Stop("duplicate slug among approved articles")
    due = sorted((a for a in arts if a["approved"] and a["date"] <= today and a["slug"] not in have),
                 key=lambda a: (a["date"], a["slug"]))
    if not due:
        waiting = sum(1 for a in arts if a["approved"] and a["slug"] not in have)
        return f"nothing due today ({waiting} approved and scheduled later)"
    a = due[0]
    page = article_page(a, today, pages[0]["html"], pages)
    own = re.sub(r'<div class="box more">.*?</div>', "", page, flags=re.S)  # links to other articles are expected
    for old in (pages[0]["slug"], pages[0]["titolo_html"]):
        if old in own:
            raise Stop(f"template text left in the new page: {old[:40]}")
    idx_path, sm_path = site / "articoli" / "index.html", site / "sitemap.xml"
    idx = index_with(idx_path.read_text(encoding="utf-8"), a, today)
    sm = sitemap_with(sm_path.read_text(encoding="utf-8"), a, today)
    msg = f"published {a['slug']} ({a['file']}) on {today}" + (f", {len(due) - 1} more due" if len(due) > 1 else "")
    if dry:
        return "[prova] would have " + msg
    (site / "articoli" / f"{a['slug']}.html").write_text(page, encoding="utf-8")
    idx_path.write_text(idx, encoding="utf-8")
    sm_path.write_text(sm, encoding="utf-8")
    return msg


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--sito", default=str(Path(__file__).resolve().parent.parent))
    ap.add_argument("--adesso", help="ISO time in Italy, for tests (default: now)")
    ap.add_argument("--prova", action="store_true", help="write nothing")
    o = ap.parse_args()
    now = datetime.fromisoformat(o.adesso).replace(tzinfo=ROME) if o.adesso else datetime.now(ROME)
    try:
        print(run(Path(o.sito), now, o.prova))
    except Stop as e:
        sys.exit(f"error, nothing written: {e}")


if __name__ == "__main__":
    main()
