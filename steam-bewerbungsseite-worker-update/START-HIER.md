# Start hier

Das Projekt ist für Cloudflare Workers mit Static Assets und D1 vorbereitet.

## Cloudflare-Setup
1. Im GitHub-Repository die aktualisierten Dateien `wrangler.toml`, `worker.js` und `.assetsignore` hochladen/ersetzen und committen.
2. In Cloudflare beim Git-Setup Build command leer lassen, Deploy command `npx wrangler deploy` und Preview command `npx wrangler dev` eintragen.
3. Nach dem Deploy im Worker unter Settings → Bindings prüfen, dass `DB` auf die D1-Datenbank `steam-applications` zeigt. Das ist durch `wrangler.toml` konfiguriert.
4. Unter Settings → Variables and Secrets ein verschlüsseltes Secret `ADMIN_TOKEN` anlegen und erneut deployen.
5. Website öffnen, eine Testbewerbung senden, im Admin-Bereich mit dem Secret laden und Testdaten löschen.

Die D1-Datenbank `steam-applications` muss bereits erstellt sein; `schema.sql` muss darin einmal ausgeführt worden sein.

Bitte `ADMIN_TOKEN` nicht in GitHub oder in eine Projektdatei schreiben.
