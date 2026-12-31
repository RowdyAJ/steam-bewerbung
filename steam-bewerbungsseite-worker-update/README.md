# Steam-Bewerbungsseite

Deploybares Beispiel für Cloudflare Workers, Static Assets und D1.

- `index.html`: Bewerbungsformular und Adminansicht
- `worker.js`: API zum Speichern, Anzeigen, Bewerten und Löschen
- `schema.sql`: Datenbankschema
- `wrangler.toml`: Worker, Asset und D1-Konfiguration
- `.assetsignore`: verhindert, dass Projektquellen und SQL-Schema öffentlich als Assets ausgeliefert werden

Siehe `START-HIER.md` für den Start. Das `ADMIN_TOKEN` muss in Cloudflare als verschlüsseltes Secret gesetzt werden, nie in GitHub.
