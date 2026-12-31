# Steam-Bewerbungsseite – Deployment und Nutzung

## Was enthalten ist
- `index.html`: Bewerbungsformular und Admin-Oberfläche
- `functions/api/applications.js`: Backend-API zum Speichern, Anzeigen, Bewerten und Löschen
- `schema.sql`: D1-Datenbanktabellen
- `wrangler.toml`: Cloudflare Pages/D1-Bindung

## Lokal ansehen
Einfach `index.html` öffnen: Das Layout ist sichtbar. Zum Absenden und Admin-Zugriff braucht die Seite aber das Backend und eine D1-Datenbank; nur die HTML-Datei allein speichert nichts.

## Kostenlos online stellen (Cloudflare)
1. Cloudflare-Konto erstellen/anmelden und ein privates GitHub-Repository für dieses Projekt anlegen.
2. Projektdateien ins Repository laden. Keine echten Bewerbungen oder Geheimnisse committen.
3. Cloudflare Dashboard → Workers & Pages → Create → Pages → mit Git verbinden. Framework preset: None; Build command leer; output directory `.`. Alternativ per Wrangler Pages deployen.
4. In der Cloudflare-Konsole D1-Datenbank `steam-applications` anlegen. `schema.sql` im D1 SQL-Editor ausführen.
5. Die D1-ID aus Cloudflare in `wrangler.toml` bei `database_id` eintragen. Im Pages-Projekt unter Settings → Functions → D1 database bindings `DB` auf die erstellte Datenbank binden.
6. Unter Settings → Variables and Secrets ein zufälliges, langes `ADMIN_TOKEN` als **Secret** anlegen. Nicht in HTML, GitHub oder Chat eintragen. Ohne dieses Secret ist der Adminzugriff geschlossen.
7. Neu deployen. Die öffentliche URL endet typischerweise auf `pages.dev`. Bewerbung absenden, danach Admin-Bereich mit dem Secret testen. Vor dem Teilen Testbewerbungen löschen.

## Was kostenlos ist und Grenzen
Cloudflare Pages bietet einen Gratis-Tarif mit Limits; Pages Functions zählen gegen Workers-Quoten. Prüft die aktuellen Limits vor dem Start: https://developers.cloudflare.com/pages/platform/limits/ und https://developers.cloudflare.com/pages/functions/

## Sicherheits- und Datenschutz-Hinweise
- Diese Demo hat einen gemeinsamen Admin-Schlüssel, keinen individuellen Admin-Login. Teilt ihn nur mit den zuständigen Admins und rotiert ihn, falls er bekannt wird.
- Das Secret wird serverseitig geprüft; Bewerbungen können öffentlich abgesendet werden. Vor echtem Betrieb ergänzen: Missbrauchsschutz/Rate-Limit, Datenlöschfrist, Datenschutzhinweis und sichere Admin-Konten.
- Keine sensiblen Daten abfragen. Die Adminansicht enthält private Bewerbungsantworten.
- Verwende nur HTTPS (Pages stellt die Seite über HTTPS bereit). Beschränkt GitHub-Repository und Cloudflare-Zugriff auf eure Admins.
- Für kleine Gruppen ist das als Beispiel gut zum Ausprobieren; keine Sicherheitsprüfung oder Rechtsberatung.

## Datenexport
Aktuell zeigt die Adminseite Antworten direkt an und erlaubt Bewertung/Löschen. Für einen CSV-Export kann die API später ergänzt werden.
