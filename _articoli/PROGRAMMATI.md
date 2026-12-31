# Articoli programmati su alpstore.it

Ogni mattina la GitHub Action `articoli` lancia `_articoli/pubblica.py`, che pubblica **al massimo un
articolo al giorno**, solo se:

- il file in `_articoli/testi/` ha `stato: approvato` (senza questa riga, o con `stato: bozza`, non esce mai);
- la `data` è arrivata ed è almeno le 8 italiane;
- la pagina non è già online.

Se ce ne sono più di uno in attesa esce il più vecchio; gli altri nei giorni dopo. La data mostrata
nella pagina è quella in cui esce davvero.

Cosa cambia quando esce: la pagina nuova `articoli/<slug>.html` (con la grafica attuale, copiata
dall'ultimo articolo online), la scheda in cima a `/articoli/` e la riga nella sitemap. Nient'altro.

**Non usare `build.py`**: è rimasto alla grafica vecchia e riscriverebbe tutte le pagine e la sitemap.

## Un articolo nuovo

File `_articoli/testi/AAAA-MM-GG-nome.md`, con le immagini in `articoli/img/`:

```
---
titolo: …
slug: lettere-numeri-e-trattini
data: 2027-01-12
stato: bozza            ← diventa «approvato» solo con il sì di Ezio
sottotitolo: …
descrizione: …          (anteprima su Google e sui social)
tema: Alps IoT · Energia   (la parte dopo «·» è l'etichetta della scheda)
copertina: nome.jpg
copertina_alt: …
tag: Alps IoT, Energia
colore: #c9d7ff         (facoltativo, colore dell'etichetta)
cta_titolo: …           (facoltativi, il riquadro «Ne parliamo?»)
cta_testo: …
linkedin: https://…     (facoltativo)
---
Testo: paragrafi, «## Titolo» per le sezioni, «- » per gli elenchi, **grassetto**, [link](/pagina/), ![didascalia](immagine.jpg)
```

Un articolo modificato dopo l'approvazione torna `stato: bozza` finché Ezio non lo riapprova.

## Stop

Uno dei due ferma tutto, anche gli articoli già approvati:
- creare il file `_articoli/STOP` (si toglie cancellandolo);
- su GitHub, Settings › Secrets and variables › Actions › Variables: `ARTICOLI_STOP` = `1` (si toglie mettendo `0`).

## Prove

`python3 -B _articoli/test_pubblica.py` (girano anche prima di ogni pubblicazione, nella Action).
Per vedere cosa farebbe senza scrivere nulla: `python3 _articoli/pubblica.py --prova`.
