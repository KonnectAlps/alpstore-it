#!/usr/bin/env python3
"""Importazione iniziale e controllo dei dati prodotto di AlpStore.

Serve solo a creare i dati di partenza. Dopo la consegna fanno fede i file in content/:
la build del sito non esegue questo script.

Uso (dalla cartella sito/):
  python3 scripts/importazione/importa_dati.py                         solo controllo, non scrive
  python3 scripts/importazione/importa_dati.py --scrivi                crea content/prodotti/ se è vuota
  python3 scripts/importazione/importa_dati.py --scrivi --sovrascrivi  riscrive (cancella le modifiche a mano)

Le fonti vengono lette da alpstore/ e non vengono modificate.
"""
import argparse
import collections
import csv
import json
import re
import sys
import unicodedata
from pathlib import Path

SITO = Path(__file__).resolve().parents[2]
ALPSTORE = SITO.parents[1]

REGISTRO = ALPSTORE / "03-registri/prodotti-konnectalps-provvisorio.csv"
DESCRIZIONI = ALPSTORE / "10-contenuti/prodotti-descrizioni.csv"
SPECIFICHE = ALPSTORE / "08-ricerca-prodotti/specifiche/specifiche-prodotti.csv"
COMPATIBILITA = ALPSTORE / "08-ricerca-prodotti/compatibilita-servizi-proposta.csv"

# Valori attesi: servono solo a controllare i dati iniziali.
ATTESI = {"prodotti": 57, "con_prezzo": 33, "relazioni": 77, "con_specifiche": 55}
AMBITI_ATTESI = {"connettivita-rete": 24, "iot": 14, "videosorveglianza-accessi": 13, "wireless": 6}
SENZA_SPECIFICHE_ATTESI = {"P33", "P55"}

AMBITI = {
    "Connettività e rete": "connettivita-rete",
    "IoT": "iot",
    "Videosorveglianza e accessi": "videosorveglianza-accessi",
    "Wireless": "wireless",
    "Cybersecurity": "cybersecurity",
}
# La fonte ha una colonna unica per le due linee 5G.
SERVIZI = {
    "Connettività IoT": ["connettivita-iot"],
    "Connessione 5G / Backup 5G": ["connessione-5g", "backup-5g"],
    "IP statico": ["ip-statico"],
    "DNS protetto": ["dns-protetto"],
    "VPN gestita": ["vpn-gestita"],
}
ESITI = {
    "sì (confermato)": "confermato",
    "sì (documentato)": "documentato",
    "proposta (dedotta)": "dedotto",
    "da verificare": "da-verificare",
}
SERVIZI_LINEA = {"connettivita-iot", "connessione-5g", "backup-5g"}
ESITI_ATTIVI = {"confermato", "documentato", "dedotto"}

# «Prima della consegna»: assegnazione approvata da Ruggi il 26/11. Da validare dal consulente legale.
AVVISO_LINEA = "P33 P34 P35 P36 P37 P38 P39 P40 P46 P47 P48 P49 P50 P51 P53 P55".split()
AVVISO_DOCUMENTI = {
    "documenti-telecamere": "P01 P02 P03 P04 P05 P06 P07 P12".split(),
    "documenti-accessi": ["P11"],
    "documenti-personale": ["P52", "P53"],
}

# Righe delle specifiche che sono appunti di lavoro: non vanno pubblicate.
GRUPPI_INTERNI = {"Non indicati", "Non confermati", "ATTENZIONE", "Nota", "Disponibilità"}
# Valori che citano la fonte dentro il testo: vanno rivisti a mano, qui non si toccano.
CITA_FONTE = re.compile(
    r"https?://|\((?:[^()]*\b(?:manuale|datasheet|pagina|sito|store|wiki|rivenditor\w*|brochure|guida|"
    r"dal testo|scheda)\b[^()]*)\)",
    re.I,
)
DA_CONFERMARE = re.compile(r"rivenditor|da riconfermare|frammento", re.I)
MOTIVO_FONTE = "cita la fonte nel testo: da ripulire"

errori: list[str] = []
note: list[str] = []


def errore(file: Path, testo: str) -> None:
    errori.append(f"{file.name}: {testo}")


def leggi_csv(percorso: Path) -> tuple[list[str], list[list[str]]]:
    if not percorso.is_file():
        sys.exit(f"Manca il file sorgente: {percorso}")
    with percorso.open(encoding="utf-8-sig", newline="") as f:
        righe = list(csv.reader(f))
    return righe[0], [r for r in righe[1:] if r]


def slug(nome: str) -> str:
    base = unicodedata.normalize("NFKD", nome).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", base).strip("-")


def euro(testo: str) -> float | int:
    valore = float(testo.replace(",", "."))
    return int(valore) if valore.is_integer() else valore


def leggi_registro() -> dict[str, dict]:
    testata, righe = leggi_csv(REGISTRO)
    if len(testata) != 12:
        errore(REGISTRO, f"attese 12 colonne in testata, trovate {len(testata)}")
    prodotti: dict[str, dict] = {}
    irregolari = 0
    for r in righe:
        if len(r) < 12:
            errore(REGISTRO, f"riga {r[0]} con solo {len(r)} colonne")
            continue
        if len(r) > 12:
            irregolari += 1
            r = r[:11] + [",".join(r[11:])]
        d = dict(zip(testata, r))
        pid = d["id"]
        if pid in prodotti:
            errore(REGISTRO, f"id doppio {pid}")
        ambito = AMBITI.get(d["ambito_principale_proposto"])
        if not ambito:
            errore(REGISTRO, f"{pid}: ambito sconosciuto «{d['ambito_principale_proposto']}»")
        secondari = []
        for nome in filter(None, (s.strip() for s in re.split(r"[;|]", d["ambiti_secondari_proposti"]))):
            if nome not in AMBITI:
                errore(REGISTRO, f"{pid}: ambito secondario sconosciuto «{nome}»")
            else:
                secondari.append(AMBITI[nome])
        prodotto = {
            "id": pid,
            "nome": d["nome"],
            "marca": "ZTE" if d["brand"] == "Zte" else d["brand"],
            "ambito": ambito,
            "ambitiSecondari": secondari,
            "descrizione": None,
            "prezzo": None,
            "varianti": [],
            "primaDellaConsegna": [],
            "compatibilita": [],
            "specifiche": [],
            "immagine": None,
        }
        prezzo = re.search(r"prezzo nel JSON-LD: (\d+(?:[.,]\d+)?) EUR", d["note"])
        if prezzo:
            prodotto["prezzo"] = euro(prezzo.group(1))
        blocco = re.search(r"per lunghezza: (.+?) \(IVA esclusa\)", d["note"])
        if blocco:
            for voce in blocco.group(1).split("|"):
                m = re.fullmatch(r"\s*([\d,]+ m)\s+([\d,]+)\s*", voce)
                if not m:
                    errore(REGISTRO, f"{pid}: variante illeggibile «{voce}»")
                    continue
                prodotto["varianti"].append(
                    {"id": slug(m.group(1).replace(",", "-")), "etichetta": m.group(1), "prezzo": euro(m.group(2))}
                )
            prodotto["prezzo"] = min(v["prezzo"] for v in prodotto["varianti"])
        prodotti[pid] = prodotto
    note.append(f"Registro: {irregolari} righe con 13 o più colonne, ricomposte dalla dodicesima in poi.")
    return prodotti


def aggiungi_descrizioni(prodotti: dict) -> None:
    testata, righe = leggi_csv(DESCRIZIONI)
    for r in righe:
        d = dict(zip(testata, r))
        p = prodotti.get(d["id"])
        if not p:
            errore(DESCRIZIONI, f"id {d['id']} non presente nel registro")
            continue
        if d["nome"] != p["nome"]:
            errore(DESCRIZIONI, f"{d['id']}: nome diverso dal registro («{d['nome']}»)")
        p["descrizione"] = d["descrizione_proposta"].strip() or None
    for p in prodotti.values():
        if not p["descrizione"]:
            errore(DESCRIZIONI, f"{p['id']}: descrizione mancante")


def aggiungi_compatibilita(prodotti: dict) -> list[list[str]]:
    testata, righe = leggi_csv(COMPATIBILITA)
    viste = set()
    for r in righe:
        d = dict(zip(testata, r))
        p = prodotti.get(d["id"])
        if len(r) != len(testata):
            errore(COMPATIBILITA, f"{r[0]}: numero di colonne errato")
        if not p:
            errore(COMPATIBILITA, f"id {d['id']} non presente nel registro")
            continue
        if d["prodotto"] != p["nome"]:
            errore(COMPATIBILITA, f"{d['id']}: nome diverso dal registro («{d['prodotto']}»)")
        if (d["id"], d["servizio"]) in viste:
            errore(COMPATIBILITA, f"relazione doppia {d['id']} / {d['servizio']}")
        viste.add((d["id"], d["servizio"]))
        if d["servizio"] not in SERVIZI or d["esito"] not in ESITI:
            errore(COMPATIBILITA, f"{d['id']}: servizio o esito sconosciuto ({d['servizio']} / {d['esito']})")
            continue
        for sid in SERVIZI[d["servizio"]]:
            p["compatibilita"].append({"servizio": sid, "esito": ESITI[d["esito"]], "motivo": d["base"]})
    return righe


def aggiungi_specifiche(prodotti: dict) -> tuple[list, list, list]:
    testata, righe = leggi_csv(SPECIFICHE)
    escluse, con_fonte, da_confermare = [], [], []
    per_prodotto: dict[str, dict[str, list]] = collections.defaultdict(dict)
    for r in righe:
        if len(r) != len(testata):
            errore(SPECIFICHE, f"{r[0]}: numero di colonne errato")
            continue
        d = dict(zip(testata, r))
        p = prodotti.get(d["id"])
        if not p:
            errore(SPECIFICHE, f"id {d['id']} non presente nel registro")
            continue
        if d["prodotto"] != p["nome"]:
            errore(SPECIFICHE, f"{d['id']}: nome diverso dal registro («{d['prodotto']}»)")
        if d["gruppo"] in GRUPPI_INTERNI:
            escluse.append(d)
            continue
        if CITA_FONTE.search(d["valore"]):
            con_fonte.append(d)
        riga = {"voce": d["voce"], "valore": d["valore"]}
        if DA_CONFERMARE.search(d["valore"]):
            da_confermare.append(d)
            # Decisione del 26/11: restano nascosti finché non sono confermati.
            riga["nascosta"] = True
            riga["motivoNascosta"] = "dato da confermare"
        per_prodotto[d["id"]].setdefault(d["gruppo"], []).append(riga)
    for pid, gruppi in per_prodotto.items():
        prodotti[pid]["specifiche"] = [{"gruppo": g, "righe": v} for g, v in gruppi.items()]
    return escluse, con_fonte, da_confermare


# --- Decisioni di Ruggi del 26/11 (prima fermata) ---
# Si applicano sopra le fonti, che restano invariate.

# Tipo di prodotto: filtro del catalogo, modificabile poi in content/.
TIPI = {
    "Router e modem 5G": "P33 P34 P35 P36 P37 P38 P39 P49 P50 P51 P55",
    "Router e gateway di rete": "P13 P14 P15 P16 K01 K02",
    "Switch": "P17 P18 P19 P20 P27",
    "Access point Wi-Fi": "P21 P22 P23 P24 P25 P26",
    "Telecamere e videocitofoni": "P01 P02 P03 P04 P05 P06 P12",
    "Registrazione e accessi": "P07 P11",
    "Gateway IoT": "P10 P40 P42 P46 P47 P48",
    "Sensori": "P08 P09 P41 P43 P44 P45",
    "Localizzatori": "P52 P53",
    "Alimentazione, montaggio e cavi": "P28 P29 P30 P31 P32 P54",
}

# RUTX50 e RUTM50: stesso criterio degli altri router Teltonika (compatibilità dedotta
# dalle schede tecniche del produttore: due SIM e client VPN). Non è una conferma aziendale.
CORREZIONI_COMPATIBILITA = {
    (pid, servizio): ("dedotto", "Scheda tecnica Teltonika letta il 26/11 (copia ospitata da un distributore): " + motivo)
    for pid in ("P33", "P55")
    for servizio, motivo in (("connettivita-iot", "modulo cellulare e due slot SIM"),
                             ("vpn-gestita", "client VPN tra cui OpenVPN, IPsec e WireGuard"))
}

# (id, gruppo, voce) -> nuovo valore; None toglie la riga.
CORREZIONI_SPECIFICHE = {
    # Base inclinata: le pagine dello store Ubiquiti (risultati di ricerca) includono la G6 Bullet.
    ("P31", "Compatibilità", "Versione bianca (-W)"): "UVC-G4-Pro, UVC-G5-Pro, UVC-AI-Pro-W, UVC-G6-Bullet",
    ("P31", "Compatibilità", "Versione nera (-B)"): "UVC-AI-Bullet, UVC-AI-Pro, UVC-AI-DSLR, UVC-G6-Bullet",
    # Cavi: il titolare vende solo fino a 5 m.
    ("P54", "Generale", "Lunghezze disponibili (ufficiale)"): None,
    ("P54", "Generale", "Diametro cavo"): "2.5 mm",
}


# Pulizia delle note di lavoro rimaste dentro i valori. Rivista a mano, riga per riga.
# Per ora copre solo le tre schede campione della prima prova; il resto si rivede nella fase 2.
# Cambia la forma del testo, non il dato. Dove le fonti davano due valori si tiene il datasheet.
# Ruolo per il titolo della pagina: solo dove i testi approvati lo scrivono (lotti 1 e 2).
RUOLI = {"P01": "telecamera per esterni", "P34": "router 5G"}

PULIZIA_SPECIFICHE = {
    ("P34", "Mobile", "Potenza RF massima"): "25 dBm (4G e 5G), 28 dBm sulle bande HPUE",
    ("P34", "SIM", "Slot"): "2 x Mini SIM (2FF), 1,8 V / 3 V, portaschede a due livelli",
    ("P34", "Fisico", "Peso"): "132 g",
    ("P54", "Generale", "Velocità supportata"): "10 GbE",
    ("P01", "Ambiente", "Temperatura operativa"): "da -20 a 50 °C (da -4 a 122 °F)",
    ("P01", "Ambiente", "Umidità operativa"): "da 0 a 90% senza condensa",
}


# Descrizioni corrette, approvate da Ruggi il 26/11.
CORREZIONI_DESCRIZIONE = {
    # MC889: l'azienda vende solo l'unità esterna, senza Wi-Fi.
    "P39": "Unità 5G da esterno, senza Wi-Fi: richiede un router con porta Ethernet.",
}


def applica_correzioni(prodotti: dict) -> None:
    for pid, ruolo in RUOLI.items():
        prodotti[pid]["ruolo"] = ruolo
    for pid, testo in CORREZIONI_DESCRIZIONE.items():
        prodotti[pid]["descrizione"] = testo
    for tipo, ids in TIPI.items():
        for pid in ids.split():
            if prodotti[pid].get("tipo"):
                errore(REGISTRO, f"{pid}: due tipi assegnati")
            prodotti[pid]["tipo"] = tipo
    for p in prodotti.values():
        if not p.get("tipo"):
            errore(REGISTRO, f"{p['id']}: tipo di prodotto mancante")
    for (pid, servizio), (esito, motivo) in CORREZIONI_COMPATIBILITA.items():
        trovate = [c for c in prodotti[pid]["compatibilita"] if c["servizio"] == servizio]
        if len(trovate) != 1:
            errore(COMPATIBILITA, f"{pid}/{servizio}: correzione senza relazione di partenza")
            continue
        trovate[0].update(esito=esito, motivo=motivo)
    for (pid, gruppo, voce), valore in CORREZIONI_SPECIFICHE.items():
        righe = next((g["righe"] for g in prodotti[pid]["specifiche"] if g["gruppo"] == gruppo), [])
        riga = next((r for r in righe if r["voce"] == voce), None)
        if riga is None:
            errore(SPECIFICHE, f"{pid}: manca la riga da correggere «{gruppo} · {voce}»")
        elif valore is None:
            righe.remove(riga)
        else:
            riga["valore"] = valore
    for (pid, gruppo, voce), valore in PULIZIA_SPECIFICHE.items():
        righe = next((g["righe"] for g in prodotti[pid]["specifiche"] if g["gruppo"] == gruppo), [])
        riga = next((r for r in righe if r["voce"] == voce), None)
        if riga is None:
            errore(SPECIFICHE, f"{pid}: manca la riga da ripulire «{gruppo} · {voce}»")
            continue
        riga["valore"] = valore
        if riga.get("motivoNascosta") == MOTIVO_FONTE:
            del riga["nascosta"], riga["motivoNascosta"]
    # Le righe che citano ancora la fonte non si pubblicano finché non sono riviste.
    for p in prodotti.values():
        for g in p["specifiche"]:
            for riga in g["righe"]:
                if CITA_FONTE.search(riga["valore"]) and not riga.get("nascosta"):
                    riga["nascosta"] = True
                    riga["motivoNascosta"] = MOTIVO_FONTE


def assegna_avvisi(prodotti: dict) -> None:
    for pid in AVVISO_LINEA:
        prodotti[pid]["primaDellaConsegna"].append("linea")
    for tipo, ids in AVVISO_DOCUMENTI.items():
        for pid in ids:
            prodotti[pid]["primaDellaConsegna"].append(tipo)
    # Coerenza: l'avviso sulla linea c'è se, e solo se, il prodotto può ricevere una linea.
    for p in prodotti.values():
        linea = any(c["servizio"] in SERVIZI_LINEA and c["esito"] in ESITI_ATTIVI for c in p["compatibilita"])
        if linea != ("linea" in p["primaDellaConsegna"]):
            errore(COMPATIBILITA, f"{p['id']}: avviso linea e compatibilità con una linea non coincidono")


def controlla_totali(prodotti: dict, relazioni: list) -> dict:
    ottenuti = {
        "prodotti": len(prodotti),
        "con_prezzo": sum(p["prezzo"] is not None for p in prodotti.values()),
        "relazioni": len(relazioni),
        "con_specifiche": sum(bool(p["specifiche"]) for p in prodotti.values()),
    }
    for chiave, atteso in ATTESI.items():
        if ottenuti[chiave] != atteso:
            errori.append(f"Totale «{chiave}»: atteso {atteso}, trovato {ottenuti[chiave]}")
    ambiti = collections.Counter(p["ambito"] for p in prodotti.values())
    if dict(ambiti) != AMBITI_ATTESI:
        errori.append(f"Conteggi per ambito diversi dagli attesi: {dict(ambiti)}")
    senza = {p["id"] for p in prodotti.values() if not p["specifiche"]}
    if senza != SENZA_SPECIFICHE_ATTESI:
        errori.append(f"Prodotti senza specifiche diversi dagli attesi: {sorted(senza)}")
    doppi = [s for s, n in collections.Counter(slug(p["nome"]) for p in prodotti.values()).items() if n > 1]
    if doppi:
        errori.append(f"Indirizzi doppi: {doppi}")
    ottenuti["ambiti"] = dict(ambiti)
    return ottenuti


def rapporto(prodotti, relazioni, totali, escluse, con_fonte, da_confermare) -> str:
    righe = ["# Controllo dei dati iniziali", "", "Generato da `importa_dati.py`. Non modificare a mano.", ""]
    righe += ["## Totali", ""]
    for chiave in ATTESI:
        righe.append(f"- {chiave.replace('_', ' ')}: {totali[chiave]} (attesi {ATTESI[chiave]})")
    righe.append("- per ambito: " + ", ".join(f"{k} {v}" for k, v in sorted(totali["ambiti"].items())))
    righe.append(f"- «Su richiesta»: {totali['prodotti'] - totali['con_prezzo']}")
    def esito_finale(r):
        corretto = CORREZIONI_COMPATIBILITA.get((r[0], SERVIZI[r[2]][0]))
        return corretto[0] if corretto else ESITI.get(r[3], r[3])

    esiti = collections.Counter(esito_finale(r) for r in relazioni)
    righe.append("- relazioni per esito: " + ", ".join(f"{k} {v}" for k, v in sorted(esiti.items())))
    righe.append(f"- prodotti con almeno una relazione: {len({r[0] for r in relazioni})}")
    righe += ["", "## Note", ""] + [f"- {n}" for n in note]
    righe += ["", "## Errori", ""] + ([f"- {e}" for e in errori] or ["- nessuno"])
    righe += ["", "## Relazioni dedotte (non confermate dall'azienda)", ""]
    righe += [f"- {r[0]} {r[1]}: {r[2]}" for r in relazioni if esito_finale(r) == "dedotto"]
    righe += ["", "## Correzioni applicate sopra le fonti (26/11)", ""]
    righe += [f"- {pid} · {servizio}: {esito}. {motivo}" for (pid, servizio), (esito, motivo) in CORREZIONI_COMPATIBILITA.items()]
    righe += [f"- {pid} · {gruppo} · {voce}: {valore or 'riga tolta'}" for (pid, gruppo, voce), valore in CORREZIONI_SPECIFICHE.items()]
    righe += ["", "## Pulizie riviste a mano (solo le schede campione)", ""]
    righe += [f"- {pid} · {gruppo} · {voce}: {valore}" for (pid, gruppo, voce), valore in PULIZIA_SPECIFICHE.items()]
    nascoste = collections.Counter(
        r.get("motivoNascosta") for p in prodotti.values() for g in p["specifiche"] for r in g["righe"] if r.get("nascosta")
    )
    righe += ["", "## Righe nascoste nel sito", ""] + [f"- {motivo}: {n}" for motivo, n in sorted(nascoste.items())]
    for titolo, elenco in (
        ("Specifiche escluse perché appunti di lavoro", escluse),
        ("Valori da non pubblicare senza conferma (rivenditori, frammenti)", da_confermare),
        ("Valori che citano la fonte nel testo: da rivedere a mano (importati invariati)", con_fonte),
    ):
        righe += ["", f"## {titolo} ({len(elenco)})", ""]
        righe += [f"- {d['id']} · {d['gruppo']} · {d['voce']}: {d['valore']}" for d in elenco]
    return "\n".join(righe) + "\n"


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--scrivi", action="store_true", help="scrive content/prodotti/ e il rapporto")
    ap.add_argument("--sovrascrivi", action="store_true", help="permette di riscrivere file già presenti")
    args = ap.parse_args()

    prodotti = leggi_registro()
    aggiungi_descrizioni(prodotti)
    relazioni = aggiungi_compatibilita(prodotti)
    escluse, con_fonte, da_confermare = aggiungi_specifiche(prodotti)
    applica_correzioni(prodotti)
    assegna_avvisi(prodotti)
    totali = controlla_totali(prodotti, relazioni)
    testo = rapporto(prodotti, relazioni, totali, escluse, con_fonte, da_confermare)

    print(testo.split("## Relazioni dedotte")[0])
    print(f"Specifiche escluse: {len(escluse)} · da confermare: {len(da_confermare)} · "
          f"con fonte nel testo: {len(con_fonte)} (in {len({d['id'] for d in con_fonte})} prodotti)")

    if errori:
        print("\nImportazione interrotta: correggi gli errori. Nessun file scritto.", file=sys.stderr)
        return 1
    if not args.scrivi:
        print("\nSolo controllo: nessun file scritto.")
        return 0

    destinazione = SITO / "content/prodotti"
    presenti = sorted(destinazione.glob("*.json")) if destinazione.is_dir() else []
    if presenti and not args.sovrascrivi:
        print(f"\nIn {destinazione} ci sono già {len(presenti)} file: non li tocco. "
              "Per riscriverli (perdendo le modifiche a mano) aggiungi --sovrascrivi.", file=sys.stderr)
        return 2
    destinazione.mkdir(parents=True, exist_ok=True)
    for p in prodotti.values():
        percorso = destinazione / f"{slug(p['nome'])}.json"
        percorso.write_text(json.dumps(p, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    (Path(__file__).parent / "rapporto-controllo.md").write_text(testo, encoding="utf-8")
    print(f"\nScritti {len(prodotti)} file in {destinazione} e il rapporto di controllo.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
