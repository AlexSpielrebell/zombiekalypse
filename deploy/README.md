# Auf dem netcup-Server

Der Spieltisch läuft unter **https://zombiekalypse.spielrebellen.de** auf demselben Server wie TOP-IT. Den Webserver (Caddy, mit HTTPS) teilt er sich mit TOP-IT; dieses Projekt bringt nur seinen eigenen Container mit.

- Programm: `/opt/topit/apps/zombiekalypse/app`
- Daten (`db.json`, `users.json`): `/opt/topit/apps/zombiekalypse/data` — bleiben beim Ausrollen erhalten.
- Zugangscode (optional): in `/opt/topit/apps/zombiekalypse/.env` die Zeile `ACCESS_CODE=...` eintragen, dann `docker compose up -d` im selben Ordner.

Jeder Merge in den Hauptzweig rollt automatisch aus (GitHub Actions → Deploy). Dafür braucht dieses Repository unter **Settings → Secrets and variables → Actions** dieselben Einträge wie TOP-IT: die Variable `DEPLOY_HOST` (IP des Servers) und das Secret `DEPLOY_SSH_KEY` (privater Schlüssel `topit-deploy`).

Die Dateien `render.yaml` und der Render-Abschnitt in der README gelten nur für Render.
