# Lernraum mit Payload CMS

Cyberpunk-Onepager für angehende Fachinformatiker mit Payload 3, Next.js und einer lokalen SQLite-Datenbank.

## Lokal starten

1. `.env.example` als `.env` kopieren und `PAYLOAD_SECRET` durch einen langen zufälligen Wert ersetzen.
2. Abhängigkeiten installieren: `pnpm install`
3. Entwicklungsserver starten: `pnpm dev`
4. Webseite öffnen: `http://localhost:3000`
5. CMS öffnen: `http://localhost:3000/admin`

Beim ersten Aufruf von `/admin` wird der erste Administrator angelegt. Die beiden Lernpfade und ihre fünf Lernmodule werden beim ersten Start automatisch in SQLite eingetragen.

## Inhalte verwalten

Im Payload-Adminbereich unter **Lerninhalte → Lernpfade** können die Lernbereiche und ihre Beschreibungen gepflegt werden. Unter **Lerninhalte → Unterlagen** werden ausschließlich PDF-Dateien hochgeladen. Diese PDFs können anschließend den einzelnen Lernbereichen zugeordnet werden und erscheinen dort als Download.

Der IT-Newsbereich liest den offiziellen Heise-Atomfeed serverseitig ein und aktualisiert ihn alle 30 Minuten. Angezeigt werden nur Überschrift, Anrisstext und ein aktiver Link zum Originalartikel. Feedbilder werden nicht übernommen.

## Wichtige Befehle

- `pnpm dev` – Entwicklungsserver
- `pnpm build` – Produktions-Build
- `pnpm start` – gebaute Anwendung starten
- `pnpm generate:types` – Payload-Typen aktualisieren
- `pnpm generate:importmap` – Admin-Import-Map aktualisieren

Die frühere statische `index.html` bleibt als Referenz erhalten. Die aktive CMS-Webseite befindet sich unter `src/app/(frontend)`.
