<div align="center">
  <img src="header.svg" alt="Gamefamily Aufnahmeprüfung" width="100%">

  <h1>Gamefamily · Aufnahmeprüfung</h1>
  <p><strong>Eine faire, persönliche und übersichtliche Aufnahme für eure Gaming-Runde.</strong></p>

  <p><a href="https://steam-bewerbung.gamefamily.workers.dev/"><strong>Live-Demo öffnen</strong></a> · <a href="#funktionen">Funktionen</a> · <a href="#technik">Technik</a></p>

  <p>
    <img alt="Cloudflare Workers" src="https://img.shields.io/badge/Cloudflare-Workers-F38020?logo=cloudflare&logoColor=white">
    <img alt="D1 Database" src="https://img.shields.io/badge/Database-D1-2563EB">
    <img alt="HTML und CSS" src="https://img.shields.io/badge/UI-HTML%20%2F%20CSS-E34F26?logo=html5&logoColor=white">
    <img alt="JavaScript" src="https://img.shields.io/badge/Logic-JavaScript-F7DF1E?logo=javascript&logoColor=111">
  </p>
</div>

---

## Worum geht’s?

Gamefamily ist eine kleine Web-App für Gaming-Gruppen, die Bewerbungen strukturiert sammeln und gemeinsam auswerten möchten. Bewerber beantworten Fragen zu Spielinteressen, Spielweise und Motivation. Die Admins sehen die Antworten gesammelt an einem Ort.

Die Bewerbungsseite ist öffentlich erreichbar. Antworten bleiben im geschützten Adminbereich.

## Funktionen

- **Einladung per Einmal-Token:** Admins erstellen Codes; jeder Code kann genau einmal für eine Bewerbung verwendet werden.
- **Regeln vor dem Start:** Bewerber können die kompakte Regelübersicht lesen und bestätigen.
- **Zufällige Prüfung:** Pro Bewerbung erscheinen 12 Fragen aus einem Pool mit 51 Varianten. Drei wichtige Themen sind immer dabei; die übrigen Fragen wechseln.
- **Persönliche Angaben:** Vorname und Steam-Name sind erforderlich. Discord, Profil-Link und eigene Spiele sind optional.
- **Admin-Auswertung:** Antworten ansehen, Bewerbungen bewerten, Einladungstokens verwalten und eine Interessen-Grafik vergleichen.
- **Freitext ohne Mindestlänge:** Konkrete Antworten helfen bei der Einschätzung; es gibt keine Zeichen- oder Satzzeichenpflicht.

## Ablauf

`Einladungscode → Regeln lesen → zufällige Prüfung → Admins vergleichen Antworten → gemeinsame Entscheidung`

## Technik

| Bereich | Umsetzung |
| --- | --- |
| Oberfläche | HTML, CSS und JavaScript |
| Backend | Cloudflare Worker |
| Datenbank | Cloudflare D1 (SQLite) |
| Konfiguration | Wrangler TOML |

## Projektdateien

- `index.html` – öffentliche Bewerbung und Admin-Oberfläche
- `worker.js` – API, Tokenprüfung und geschützte Admin-Funktionen
- `wrangler.toml` – Worker-, Asset- und D1-Konfiguration
- `schema.sql` – Datenbankschema für Bewerbungen
- `.assetsignore` – hält Projektdateien aus den öffentlichen Assets heraus

## Für eigene Gruppen

Wer das Projekt selbst deployt, braucht ein eigenes Cloudflare-Konto, eine eigene D1-Datenbank und ein eigenes verschlüsseltes `ADMIN_TOKEN`-Secret. Die Datenbank-ID in `wrangler.toml` muss zur eigenen D1-Datenbank passen. Bewerbungsdaten und Admin-Tokens werden nicht im Repository gespeichert.

## Lizenz

Noch keine Lizenz festgelegt. Öffentlich sichtbar zu sein bedeutet nicht automatisch, dass andere das Projekt frei weiterverwenden dürfen.

---

<div align="center"><sub>Mit Sorgfalt für eine entspannte und faire Gaming-Runde gebaut.</sub></div>
