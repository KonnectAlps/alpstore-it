# Controllo dei dati iniziali

Generato da `importa_dati.py`. Non modificare a mano.

## Totali

- prodotti: 57 (attesi 57)
- con prezzo: 33 (attesi 33)
- relazioni: 77 (attesi 77)
- con specifiche: 55 (attesi 55)
- per ambito: connettivita-rete 24, iot 14, videosorveglianza-accessi 13, wireless 6
- «Su richiesta»: 24
- relazioni per esito: confermato 39, da-verificare 4, dedotto 30, documentato 4
- prodotti con almeno una relazione: 22

## Note

- Registro: 32 righe con 13 o più colonne, ricomposte dalla dodicesima in poi.

## Errori

- nessuno

## Relazioni dedotte (non confermate dall'azienda)

- P55 Teltonika RUTM50: Connettività IoT
- P55 Teltonika RUTM50: VPN gestita
- P13 UniFi Cloud Gateway Ultra: VPN gestita
- P14 UniFi Dream Machine Pro: VPN gestita
- P16 UniFi Cloud Gateway Industrial: VPN gestita
- P33 Teltonika RUTX50: Connettività IoT
- P33 Teltonika RUTX50: VPN gestita
- P34 Teltonika RUT276: Connettività IoT
- P34 Teltonika RUT276: IP statico
- P34 Teltonika RUT276: VPN gestita
- P35 Teltonika RUTM30: Connettività IoT
- P35 Teltonika RUTM30: IP statico
- P35 Teltonika RUTM30: VPN gestita
- P36 Teltonika RUTC50: Connettività IoT
- P36 Teltonika RUTC50: IP statico
- P36 Teltonika RUTC50: VPN gestita
- P37 Teltonika TRB500: Connettività IoT
- P37 Teltonika TRB500: VPN gestita
- P38 MikroTik Chateau 5G R17 ax: Connettività IoT
- P38 MikroTik Chateau 5G R17 ax: VPN gestita
- P40 MikroTik KNOT Gateway LR8: Connettività IoT
- P46 MikroTik KNOT: Connettività IoT
- P47 MikroTik KNOT Embedded LTE4 Global: Connettività IoT
- P48 MikroTik CME Gateway: Connettività IoT
- P49 Teltonika OTD500: Connettività IoT
- P49 Teltonika OTD500: IP statico
- P49 Teltonika OTD500: VPN gestita
- P50 MikroTik ATL 5G R16: Connettività IoT
- P51 MikroTik LAMP 5G R16: Connettività IoT
- P53 Teltonika FMC130: Connettività IoT

## Correzioni applicate sopra le fonti (26/11)

- P33 · connettivita-iot: dedotto. Scheda tecnica Teltonika letta il 26/11 (copia ospitata da un distributore): modulo cellulare e due slot SIM
- P33 · vpn-gestita: dedotto. Scheda tecnica Teltonika letta il 26/11 (copia ospitata da un distributore): client VPN tra cui OpenVPN, IPsec e WireGuard
- P55 · connettivita-iot: dedotto. Scheda tecnica Teltonika letta il 26/11 (copia ospitata da un distributore): modulo cellulare e due slot SIM
- P55 · vpn-gestita: dedotto. Scheda tecnica Teltonika letta il 26/11 (copia ospitata da un distributore): client VPN tra cui OpenVPN, IPsec e WireGuard
- P31 · Compatibilità · Versione bianca (-W): UVC-G4-Pro, UVC-G5-Pro, UVC-AI-Pro-W, UVC-G6-Bullet
- P31 · Compatibilità · Versione nera (-B): UVC-AI-Bullet, UVC-AI-Pro, UVC-AI-DSLR, UVC-G6-Bullet
- P54 · Generale · Lunghezze disponibili (ufficiale): riga tolta
- P54 · Generale · Diametro cavo: 2.5 mm

## Pulizie riviste a mano (solo le schede campione)

- P34 · Mobile · Potenza RF massima: 25 dBm (4G e 5G), 28 dBm sulle bande HPUE
- P34 · SIM · Slot: 2 x Mini SIM (2FF), 1,8 V / 3 V, portaschede a due livelli
- P34 · Fisico · Peso: 132 g
- P54 · Generale · Velocità supportata: 10 GbE
- P01 · Ambiente · Temperatura operativa: da -20 a 50 °C (da -4 a 122 °F)
- P01 · Ambiente · Umidità operativa: da 0 a 90% senza condensa

## Righe nascoste nel sito

- cita la fonte nel testo: da ripulire: 95
- dato da confermare: 7

## Specifiche escluse perché appunti di lavoro (29)

- P08 · Non confermati · Dato: modello EU: verificare il codice europeo (la pagina ufficiale elenca le tre varianti di frequenza)
- P20 · Disponibilità · Nota: lo store spagnolo riporta "Disponible Nov 2026": verificare disponibilità reale
- P20 · ATTENZIONE · Non confondere: USW-Industrial (8 PoE + 2 RJ45, 430 W, 254x235x60 mm, 3.85 kg) è un prodotto diverso
- P20 · Non indicati · IP, umidità: non letti
- P23 · Nota · Coerenza: Seconda fonte: scheda tecnica citraweb (PDF Ubiquiti) conferma 465 m², 250+ client, uplink 2.5 GbE, dim. 170x208x54.5 mm
- P28 · Nota · Lacune: Ingresso AC, temperatura, certificazioni non letti: da completare
- P30 · Nota · Lacune: Elenco telecamere compatibili e grado IP non letti: da completare
- P31 · Nota · Attenzione: Compatibilità elencata NON include UVC-G6-Bullet (da verificare: la compatibilità con G6 Bullet nel catalogo AlpStore non risulta dalla scheda)
- P34 · Non confermati · Dato: I/O digitali e USB non indicati nel datasheet
- P37 · Nota · Datasheet precedenti: versioni 2022-2023 indicano 1 ingresso + 1 uscita digitali: vale il datasheet 2025
- P38 · Non indicati · Peso, PoE: non presenti nel manuale
- P39 · Non confermati · Dato: la scheda ZTE ospitata da Conrad ha campi contraddittori sul Wi-Fi (vuoto) e un titolo di modello non chiaro: bande e velocità vanno riconfermate sul codice esatto che si ordina (esistono MC889A e MC889 Ultra, con bande diverse)
- P40 · Non indicati · Peso: non presente nel manuale
- P41 · Non indicati · Peso, durata batteria, portata BLE, umidità: non presenti
- P42 · ATTENZIONE · LTE: il kit NON ha modem LTE integrato: lo slot SIM funziona solo sostituendo la scheda LoRa con un modem LTE (modello non specificato). Verificare la coerenza con la descrizione prodotto AlpStore
- P42 · Non indicati · Dimensioni, peso: non presenti nel manuale
- P43 · Non indicati · Peso, sensibilità RX, classe LoRaWAN, durata batteria: non presenti nel manuale
- P44 · Non indicati · Peso, temperatura operativa, umidità operativa, materiale: non presenti nel manuale né nella brochure; IP 20 dalla pagina prodotto
- P45 · Non indicati · Peso, temperatura operativa, IP: non presenti nella brochure
- P46 · Non indicati · Peso, IP: non presenti
- P47 · Non indicati · Peso, IP: non presenti nel manuale
- P48 · Non indicati · Dimensioni, peso, temperatura operativa, IP, bande LTE-M/NB-IoT: non presenti nel manuale
- P50 · Non indicati · Peso: non presente nel manuale
- P51 · Non indicati · Peso: non presente nel manuale
- P52 · ATTENZIONE · Stato prodotto: la pagina ufficiale Teltonika Telematics riporta "End of life" e titolo "Autonomous 2G tracker"; le date di fine ordine, produzione e supporto non sono compilate. L'azienda ha deciso di mantenerlo a catalogo (26/11)
- P52 · Non confermati · Autonomia in ore, certificazioni: non letti
- P54 · Nota · Decisione utente 25/11: Sul sito si tengono le lunghezze del vecchio sito 0.15–5 m
- K01 · Non indicati · Peso: non presente nel manuale
- K02 · Non indicati · Dimensioni, peso: non presenti nel manuale

## Valori da non pubblicare senza conferma (rivenditori, frammenti) (7)

- P08 · Ambiente · Umidità operativa: 10-90 % senza condensa (valore del frammento ufficiale troncato; coincide con la copia di un rivenditore e con gli altri sensori SuperLink)
- P10 · Ambiente · Temperatura operativa: 0 to 40 °C (rivenditore CDW; da riconfermare)
- P10 · Ambiente · Umidità operativa: 10-90% (rivenditore CDW; da riconfermare)
- P20 · Meccanica · Involucro: alluminio senza ventole (rivenditori)
- P30 · Generale · Montaggio: Superficie piana, palo, pendente (rivenditore); ingressi conduit laterale e posteriore 3/4"
- P31 · Generale · Materiale: Lega di alluminio (rivenditore PB Tech)
- P54 · Generale · PoE supportato: fino a PoE+++ (rivenditori)

## Valori che citano la fonte nel testo: da rivedere a mano (importati invariati) (106)

- P04 · Prodotto · Codice prodotto: UVC-G6-Instant (pagina tecnica «uvc-g6-ins»; il codice non è scritto nel testo letto)
- P08 · Ambiente · Umidità operativa: 10-90 % senza condensa (valore del frammento ufficiale troncato; coincide con la copia di un rivenditore e con gli altri sensori SuperLink)
- P08 · Requisito · Gateway: SuperLink Gateway necessario (store UniFi)
- P10 · Ambiente · Temperatura operativa: 0 to 40 °C (rivenditore CDW; da riconfermare)
- P10 · Ambiente · Umidità operativa: 10-90% (rivenditore CDW; da riconfermare)
- P18 · Termica · Dissipazione: 51.2 (escluso PoE in uscita; unità non indicata nella pagina)
- P20 · Ambiente · Temperatura operativa: -30 a 70 °C (store UniFi)
- P20 · Meccanica · Involucro: alluminio senza ventole (rivenditori)
- P24 · Conformità · Certificazioni: FCC, IC; NDAA (CE non indicato nella pagina)
- P30 · Generale · Montaggio: Superficie piana, palo, pendente (rivenditore); ingressi conduit laterale e posteriore 3/4"
- P31 · Generale · Materiale: Lega di alluminio (rivenditore PB Tech)
- P31 · Generale · Inclinazione aggiuntiva: 22° (descrizione store)
- P34 · Fisico · Peso: 132 g (datasheet v1.07); la wiki indica 135 g
- P38 · Dimensioni · Manuale: 240 x 156 x 44 mm (manuale ufficiale https://manual.mikrotik.com/hardware/chateau-5g-r17-ax/)
- P38 · Alimentazione · Ingresso: jack DC 12-28 V; alimentatore 24 V 1,2 A; consumo max 18 W senza accessori, 27 W con accessori (manuale)
- P38 · Ambiente · Temperatura operativa: -40 to 70 °C (manuale)
- P38 · Protezione · IP: non dichiarato: solo interni (manuale)
- P38 · Mobile · Bande 5G SA/NSA: FDD 1,3,5,7,8,20,26,28,67,75,76; TDD 38,40,41,77,78 (manuale)
- P38 · SIM · Slot: 1 Micro SIM + eSIM integrata (manuale)
- P39 · Mobile · Bande 5G NR: n1, n3, n7, n8, n20, n28, n38, n40, n75, n77, n78 (scheda ZTE); 4x4 MIMO su n1, n3, n7, n38, n40, n75, n77, n78
- P39 · Mobile · Bande LTE: B1, B3, B7, B8, B20, B28, B32, B38, B40, B42, B43 (scheda ZTE); 4x4 MIMO su B1, B3, B7, B32, B38, B40, B42, B43
- P39 · Interfaccia · Porte: 1 x RJ45 2,5 Gigabit con PoE (pagina ZTE)
- P39 · Alimentazione · Consumo massimo: circa 15 W (scheda ZTE)
- P39 · SIM · Slot: solo nano-SIM; micro-SIM e SIM non standard non supportate (guida ZTE)
- P39 · Software · VPN: client PPTP e L2TP; passthrough PPTP, L2TP, IPsec (scheda ZTE)
- P39 · Fisico · Peso: 500 g (pagina ZTE); circa 510 g (scheda ZTE)
- P39 · Ambiente · Temperatura operativa: -40 a 55 °C (scheda e guida ZTE); stoccaggio -40 a 70 °C; umidità 5-95 %
- P39 · Certificazioni · Elenco: CE, RoHS, WEEE, GCF, FCC, PTCRB, REACH (scheda ZTE)
- P40 · Dimensioni · Manuale: 254 x 88 x 57 mm (manuale ufficiale https://manual.mikrotik.com/hardware/l14g-2ax-bt5-lr8-and-eg800k)
- P40 · Alimentazione · Ingresso: PoE-in 802.3af/at 18-57 V oppure morsetto 12-57 V DC; consumo max 9 W (manuale)
- P40 · Ambiente · Temperatura operativa: -40 to 50 °C (manuale)
- P40 · Protezione · IP: IP66 (manuale)
- P40 · Mobile · LTE: FDD B1,3,5,7,8,20,28; Cat 1 bis 10/5 Mbit/s, MIMO 1x1; SIM 1 Nano + eSIM (manuale)
- P40 · Wi-Fi · Standard: 2,4 GHz 802.11b/g/n/ax, fino a 287 Mbit/s (manuale)
- P40 · LoRa · Banda: 868 MHz (pagina ufficiale MikroTik https://mikrotik.com/product/knot_gateway_lr8: gateway IoT IP66 con BLE 5.1, LoRa 868 MHz, Wi-Fi, Gigabit Ethernet, LTE Cat 1 bis e GNSS; esiste una versione HaLow 915 MHz diversa); il manuale hardware non lo cita
- P41 · Generale · Dimensioni: 38x32x16 (unità non indicata nella pagina)
- P41 · Protezione · IP: IP69K (manuale ufficiale https://manual.mikrotik.com/hardware/tg-bt5-out/: dispositivo sigillato e colato); l'intestazione della pagina prodotto riporta "IP 69": prevale il manuale
- P41 · Dimensioni · Manuale: 38 x 32 x 15 mm (manuale) contro 38x32x16 (pagina prodotto): discrepanza di 1 mm, usare il manuale
- P41 · Batteria · Tipo: integrata 550 mAh LiMnO2 (manuale)
- P41 · Radio · Potenza TX: 4 dBm predefinita; dichiarazione CE: 3,5 dBm max (manuale)
- P42 · Ambiente · Temperatura operativa: -40 a +60 °C (guida di sicurezza e pagina ufficiali)
- P42 · Protezione · IP: IP54 (guida di sicurezza ufficiale)
- P42 · Alimentazione · Ingresso: 9-28 V DC con PoE passivo o jack 5,5/2 mm; 12-30 V DC connettore automotive; consumo max 7 W (manuale ufficiale)
- P42 · Ethernet · Porta: 1 x 10/100 (manuale)
- P42 · Wi-Fi · Standard: 802.11b/g/n 2,4 GHz (manuale)
- P42 · Antenne · Connettori: SMA LoRa esterna + SMA GPS; antenna interna 2 dBi non collegata di default (manuale)
- P42 · Alimentazione · Alimentatore incluso: 24 V, 0,8 A su jack DC (guida di sicurezza ufficiale)
- P42 · LoRa · Banda: 868 MHz, modulo con sensibilità RX migliorata (pagina ufficiale: gateway LoRa per esterno)
- P43 · Radio · 2.4 GHz: supportata (dal testo); portata tipica circa 1,5 km (dal testo)
- P43 · Sensori · Tipi: temperatura, umidità, movimento/inclinazione, reed magnetico (dal testo)
- P43 · Batteria · Autonomia: fino a 5 anni (dal testo)
- P43 · Dimensioni · L x A x P: 74 x 45 x 19 mm (manuale ufficiale)
- P43 · Batteria · Tipo: 1100 mAh, LiMnO2 (manuale ufficiale)
- P43 · Protezione · IP: IP67 (manuale ufficiale)
- P43 · Ambiente · Temperatura operativa: -10 to 70 °C (manuale ufficiale)
- P43 · Radio · Potenza TX: 14 dBm LoRa (863-870 MHz e 2400-2483,5 MHz) (manuale ufficiale)
- P43 · Sensori · Temperatura: TMP116N, ±0,3 °C max da -20 a 70 °C; umidità HDC2010; accelerometro LIS2DW12 (manuale ufficiale)
- P44 · Fonte · Dettaglio: manuale ufficiale https://manual.mikrotik.com/hardware/iaqm-thc2pv-w-and-iaqm-thc2pv-g e brochure PDF concordano
- P44 · Sensori · Temperatura: 0 … +50 °C, precisione tipica ±0,5 °C (manuale)
- P44 · Sensori · Umidità relativa: 0-100 %RH, precisione tipica ±4 % (manuale)
- P44 · Sensori · PM2.5: 0-1000 µg/m³, ±10 % (la brochure riporta per errore "µm/m³")
- P45 · Fonte · Dettaglio: brochure ufficiale https://cdn.mikrotik.com/web-assets/product_files/Claire_Lite_260955.pdf
- P46 · Dimensioni · Brochure: 122 x 87 x 26 mm (brochure ufficiale https://cdn.mikrotik.com/web-assets/product_files/KNOT_250310.pdf)
- P46 · Ambiente · Temperatura operativa: -40 to 70 °C (brochure)
- P46 · GNSS · Costellazioni: GPS, GLONASS, BeiDou, Galileo, QZSS (la brochure lo dà in un punto come opzionale e in un altro come integrato)
- P47 · Dimensioni · Manuale: 90 x 70 x 22 mm (manuale ufficiale https://manual.mikrotik.com/hardware/knot-embedded-lte4-global-eg25-g-and-kne/)
- P47 · Alimentazione · Ingresso: PoE-in 802.3af/at 12-57 V oppure USB-C 5 V 0,8 A; consumo max 6 W (manuale)
- P47 · Ambiente · Temperatura operativa: -40 to 70 °C (manuale)
- P47 · Mobile · Bande LTE: FDD 1,2,3,4,5,7,8,12,13,18,19,20,25,26,28; TDD 38,39,40,41 (manuale)
- P47 · Wi-Fi · Presenza: assente; Bluetooth 5.4 BLE (manuale)
- P48 · Alimentazione · Ingresso: PoE 802.3af/at 18-57 V oppure morsetto 12-57 V DC (manuale ufficiale https://manual.mikrotik.com/hardware/cme22-2n-bg77/)
- P48 · Alimentazione · Consumo: max 6 W senza accessori; 31 W con accessori (manuale)
- P48 · Mobile · Tecnologia: modem BG77, CAT-M; GNSS e CAT-M non utilizzabili contemporaneamente (manuale)
- P48 · GNSS · Costellazioni: GPS, GLONASS, BeiDou, Galileo (manuale)
- P48 · Wi-Fi · Standard: 2,4 GHz 802.11b/g/n, antenna 2 dBi (manuale)
- P48 · Ethernet · Porte: 2 x 10/100 (manuale)
- P48 · SIM · Slot: 1 Nano SIM (manuale)
- P50 · Dimensioni · Manuale: 311 x 311 x 179 mm (manuale ufficiale https://manual.mikrotik.com/hardware/atlgm-and-rg520f-eu/)
- P50 · Alimentazione · Ingresso: PoE-in 802.3af/at, 12-56 V; consumo max 10 W (manuale)
- P50 · Ambiente · Temperatura operativa: -40 to 70 °C (manuale)
- P50 · Protezione · IP: IP66 (manuale)
- P50 · Mobile · Bande 5G SA: FDD 1,3,5,7,8,20,28; TDD 38,40,41,75,76,77,78 (manuale)
- P50 · Montaggio · Tipo: su palo con fascette metalliche (manuale)
- P51 · Dimensioni · Manuale: 311 x 311 x 179 mm (manuale ufficiale https://manual.mikrotik.com/hardware/lamp-5g-r16/)
- P51 · Alimentazione · Ingresso: PoE-in 802.3af/at, 12-56 V; alimentatore 24 V 0,5 A; consumo max 10 W (manuale)
- P51 · Ambiente · Temperatura operativa: -40 to 70 °C (manuale)
- P51 · Protezione · IP: IP67 (manuale)
- P51 · Mobile · Bande 5G SA/NSA: FDD 1,3,5,7,8,20,28; TDD 38,40,41,75,76,77,78 (manuale)
- P51 · Montaggio · Tipo: su palo 25-60 mm o a parete (manuale)
- P52 · Fisico · Dimensioni: 95 x 64 x 11 mm (sito e wiki ufficiali; il datasheet 2019 riporta 93x64x10: superato)
- P52 · Cellulare · Tecnologia: solo GSM/GPRS 2G, quad-band 850/900/1800/1900 MHz (datasheet): la rete 2G è in dismissione in molti paesi
- P52 · Ambiente · Temperatura batteria: carica 0..+45 °C; scarica -20..+58 °C (wiki ufficiale)
- P52 · Ambiente · Umidità operativa: sotto 85% senza condensa (sito ufficiale; datasheet 2021: sotto 80%)
- P52 · GNSS · Costellazioni: GPS, GLONASS, Galileo, BeiDou, SBAS, QZSS, DGPS (datasheet)
- P52 · Radio · Bluetooth: max 5,22 dBm (wiki)
- P52 · Certificazioni · Elenco: CE/RED, EAC, Anatel, UKCA, RoHS, REACH (pagina ufficiale Teltonika Telematics)
- P54 · Generale · Lunghezze disponibili (ufficiale): da 0.15 a 15 m (store UniFi); varianti 0.15, 0.3, 1, 2, 3, 5, 8, 12, 15 m
- P54 · Generale · Diametro cavo: 0.15–8 m: 2.5 mm; 12–15 m: 2.9 mm (store; pagina tecnica riporta 3 mm / 3.3 mm per la variante C6A)
- P54 · Generale · PoE supportato: fino a PoE+++ (rivenditori)
- P54 · Generale · Velocità supportata: 10 GbE (pagine store.ui.com US, EU e SG: "Nano-thin patch cable with 10 GbE support"); la menzione 2.5 GbE non compare nelle pagine rilette il 26/11
- K01 · Alimentazione · Ingresso: 24-57 V DC (jack 5,5x2 mm, morsetto 2 pin o PoE-in su porta 1); alimentatore incluso 24 V 1,5 A; consumo max 20 W (manuale ufficiale)
- K01 · Porte · Elenco: 7 x GbE, 1 x 2.5G, 1 x SFP+ 10G, 1 x USB 3.0 (manuale)
- K01 · Protezione · IP: non dichiarato: solo interni, ambiente asciutto (manuale)
- K02 · Alimentazione · Ingressi: jack DC e PoE-in 802.3af/at, 24-57 V; consumo max 29 W (20 W senza accessori) (manuale ufficiale)
- K02 · Porte · Elenco: 5 x 2.5G, 3 x USB 3.0, microSD (manuale)
- K02 · Wi-Fi · Standard: Wi-Fi 7 tri-banda BE9300: 688 / 2882 / 5764 Mbit/s (manuale)
