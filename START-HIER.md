# Start hier – danach brauchst du nur noch deine Konten

Ich habe den Code vorbereitet. Du musst keine Dateien selbst programmieren.

## Vor dem Onlinegang brauchst du
- ein GitHub-Konto (damit Cloudflare die Dateien abrufen kann)
- ein Cloudflare-Konto (Hosting, Backend und Datenbank)

## Deine Schritte danach
1. Melde dich bei GitHub an, erstelle ein privates leeres Repository und lade den Inhalt dieses Ordners hinein. GitHub Desktop ist dafür am einfachsten.
2. Melde dich bei Cloudflare an und importiere dieses GitHub-Repository als Pages-Projekt. Build command: `exit 0`, output directory: `.`.
3. Lege in Cloudflare eine D1-Datenbank `steam-applications` an. Führe `schema.sql` im SQL-Editor aus.
4. Trage die Database ID in `wrangler.toml` anstelle von `REPLACE_WITH_DATABASE_ID` ein und pushe die Änderung zu GitHub.
5. In Cloudflare Pages: Settings → Bindings → D1 database binding. Variable name genau `DB`, die Datenbank `steam-applications` auswählen.
6. In Settings → Variables and Secrets ein verschlüsseltes Secret `ADMIN_TOKEN` anlegen. Erzeuge selbst einen langen zufälligen Wert und speichere ihn in einem Passwortmanager.
7. Neu deployen, Testbewerbung abschicken und im Admin-Bereich mit dem Secret laden. Danach die Testbewerbung löschen.

Cloudflare-Anleitungen:
- Pages mit Git verbinden: https://developers.cloudflare.com/pages/get-started/git-integration/
- D1-Bindung und Secrets: https://developers.cloudflare.com/pages/functions/bindings/

Wichtig: `ADMIN_TOKEN` nirgendwo in GitHub oder in `index.html` eintragen. Das Formular sammelt echte Bewerbungsdaten erst, wenn die Cloudflare-Bindung und das Secret korrekt gesetzt und deployed wurden.
