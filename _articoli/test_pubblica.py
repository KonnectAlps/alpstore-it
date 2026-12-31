#!/usr/bin/env python3
"""Tests for pubblica.py, on a temporary copy of the site. Run: python3 _articoli/test_pubblica.py"""
from __future__ import annotations

import hashlib
import os
import re
import shutil
import sys
import tempfile
import unittest
from datetime import datetime
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import pubblica as P  # noqa: E402

SITE = HERE.parent
ROME = P.ROME

ART = """---
titolo: Articolo di prova {n}
slug: articolo-di-prova-{n}
data: {data}
stato: {stato}
sottotitolo: Sottotitolo di prova.
descrizione: Descrizione di prova per il test.
tema: Alps IoT · Prova
copertina: fotovoltaico-dati-copertina.jpg
copertina_alt: Copertina di prova.
tag: Prova, Test
---
Primo paragrafo con **grassetto** e un [collegamento](/iot/).

## Prima domanda

- uno
- due

## Seconda domanda

Fine.
"""


def at(s: str) -> datetime:
    return datetime.fromisoformat(s).replace(tzinfo=ROME)


def tree(root: Path) -> dict[str, str]:
    return {str(p.relative_to(root)): hashlib.sha256(p.read_bytes()).hexdigest()
            for p in root.rglob("*") if p.is_file()}


class Pubblica(unittest.TestCase):
    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp())
        self.site = self.tmp / "site"
        (self.site / "_articoli").mkdir(parents=True)
        shutil.copytree(SITE / "articoli", self.site / "articoli")
        shutil.copytree(SITE / "_articoli" / "testi", self.site / "_articoli" / "testi")
        shutil.copy(SITE / "sitemap.xml", self.site / "sitemap.xml")
        os.environ.pop("ARTICOLI_STOP", None)

    def tearDown(self):
        shutil.rmtree(self.tmp)
        os.environ.pop("ARTICOLI_STOP", None)

    def add(self, n: int, data: str, stato: str = "approvato") -> None:
        (self.site / "_articoli" / "testi" / f"{data}-prova-{n}.md").write_text(
            ART.format(n=n, data=data, stato=stato), encoding="utf-8")

    def page(self, n: int) -> Path:
        return self.site / "articoli" / f"articolo-di-prova-{n}.html"

    def test_existing_sources_publish_nothing(self):
        before = tree(self.site)
        self.assertIn("nothing due", P.run(self.site, at("2027-01-05T09:00")))
        self.assertEqual(before, tree(self.site))

    def test_draft_and_missing_state_never_published(self):
        self.add(1, "2027-01-02", stato="bozza")
        self.add(2, "2027-01-02", stato="")
        before = tree(self.site)
        P.run(self.site, at("2027-01-05T09:00"))
        self.assertEqual(before, tree(self.site))

    def test_future_and_before_eight(self):
        self.add(1, "2027-01-05")
        before = tree(self.site)
        P.run(self.site, at("2027-01-04T23:00"))
        P.run(self.site, at("2027-01-05T07:59"))
        self.assertEqual(before, tree(self.site))
        self.assertIn("published", P.run(self.site, at("2027-01-05T08:00")))
        self.assertTrue(self.page(1).exists())

    def test_publish_touches_only_three_files(self):
        self.add(1, "2027-01-05")
        before = tree(self.site)
        P.run(self.site, at("2027-01-05T08:10"))
        after = tree(self.site)
        changed = {k for k in before if before[k] != after.get(k)}
        added = set(after) - set(before)
        self.assertEqual(changed, {"articoli/index.html", "sitemap.xml"})
        self.assertEqual(added, {"articoli/articolo-di-prova-1.html"})

    def test_page_content(self):
        self.add(1, "2027-01-05")
        P.run(self.site, at("2027-01-05T08:10"))
        s = self.page(1).read_text(encoding="utf-8")
        tpl = (SITE / "articoli" / "i-pannelli-producono-i-dati-devono-arrivare.html").read_text(encoding="utf-8")
        for needle in ["<title>Articolo di prova 1 · AlpStore</title>",
                       '<link rel="canonical" href="https://alpstore.it/articoli/articolo-di-prova-1">',
                       '"datePublished": "2027-01-05"', '<time datetime="2027-01-05">5 gennaio 2027</time>',
                       "<strong>grassetto</strong>", '<a href="/iot/">collegamento</a>', "<li>uno</li>",
                       "<h3>Le 2 domande</h3>", "<span>#Prova</span>"]:
            self.assertIn(needle, s)
        # same shell as the current pages: everything before <main> except the per-article head tags, and after </main>
        self.assertEqual(s[s.index("</main>"):], tpl[tpl.index("</main>"):])
        strip = lambda x: re.sub(r'<title>.*?</title>|<meta (name="description"|property="og:(title|description|url|image)") content="[^"]*">'
                                 r'|<link rel="canonical"[^>]*>|<script type="application/ld\+json">.*?</script>', "", x[:x.index("<main>")], flags=re.S)
        self.assertEqual(strip(s), strip(tpl))
        self.assertNotIn("I pannelli producono", re.sub(r'<div class="box more">.*?</div>', "", s, flags=re.S))

    def test_index_and_sitemap(self):
        self.add(1, "2027-01-05")
        old_idx = (self.site / "articoli" / "index.html").read_text(encoding="utf-8")
        P.run(self.site, at("2027-01-05T08:10"))
        idx = (self.site / "articoli" / "index.html").read_text(encoding="utf-8")
        cards = re.findall(r'<a class="t caso art" href="/articoli/([^"]+)"', idx)
        self.assertEqual(cards[0], "articolo-di-prova-1")
        self.assertEqual(cards[1:], re.findall(r'<a class="t caso art" href="/articoli/([^"]+)"', old_idx))
        self.assertIn('"blogPost": [{"@type": "BlogPosting", "headline": "Articolo di prova 1"', idx)
        sm = (self.site / "sitemap.xml").read_text(encoding="utf-8")
        self.assertIn("<loc>https://alpstore.it/articoli/articolo-di-prova-1</loc>"
                      "<image:image><image:loc>https://alpstore.it/articoli/img/fotovoltaico-dati-copertina.jpg</image:loc>"
                      "</image:image><lastmod>2027-01-05</lastmod>", sm)
        old_sm = (SITE / "sitemap.xml").read_text(encoding="utf-8")
        self.assertEqual(sm.count("<url>"), old_sm.count("<url>") + 1)
        removed = set(old_sm.splitlines()) - set(sm.splitlines())
        self.assertEqual(len(removed), 1)  # only the /articoli/ row, updated
        self.assertIn("<loc>https://alpstore.it/articoli/</loc>", removed.pop())

    def test_one_per_day_and_order(self):
        self.add(1, "2027-01-04")
        self.add(2, "2027-01-03")
        r = P.run(self.site, at("2027-01-05T08:10"))
        self.assertIn("articolo-di-prova-2", r)  # oldest first
        before = tree(self.site)
        self.assertIn("already one", P.run(self.site, at("2027-01-05T20:00")))
        self.assertEqual(before, tree(self.site))
        self.assertIn("articolo-di-prova-1", P.run(self.site, at("2027-01-06T08:10")))
        s = self.page(1).read_text(encoding="utf-8")
        self.assertIn('"datePublished": "2027-01-06"', s)  # actual publication day
        self.assertIn("Articolo di prova 2", s)  # the previous one is among the "other articles"
        self.assertIn("nothing due", P.run(self.site, at("2027-01-07T08:10")))

    def test_stop_file_and_env(self):
        self.add(1, "2027-01-05")
        before = tree(self.site)
        (self.site / "_articoli" / "STOP").write_text("", encoding="utf-8")
        self.assertIn("STOP", P.run(self.site, at("2027-01-05T09:00")))
        (self.site / "_articoli" / "STOP").unlink()
        os.environ["ARTICOLI_STOP"] = "1"
        self.assertIn("STOP", P.run(self.site, at("2027-01-05T09:00")))
        self.assertEqual(before, tree(self.site))
        os.environ["ARTICOLI_STOP"] = "0"
        self.assertIn("published", P.run(self.site, at("2027-01-05T09:00")))

    def test_errors_write_nothing(self):
        self.add(1, "2027-01-05")
        p = self.site / "_articoli" / "testi" / "2027-01-05-prova-1.md"
        p.write_text(p.read_text(encoding="utf-8").replace("fotovoltaico-dati-copertina.jpg", "manca.jpg"), encoding="utf-8")
        before = tree(self.site)
        with self.assertRaises(P.Stop):
            P.run(self.site, at("2027-01-05T09:00"))
        self.assertEqual(before, tree(self.site))

    def test_dry_run(self):
        self.add(1, "2027-01-05")
        before = tree(self.site)
        self.assertIn("[prova]", P.run(self.site, at("2027-01-05T09:00"), dry=True))
        self.assertEqual(before, tree(self.site))


if __name__ == "__main__":
    unittest.main(verbosity=2)
