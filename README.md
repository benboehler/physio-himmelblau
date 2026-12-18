# Physio Himmelblau

Dies ist das Repository für die Physio Himmelblau Website, erstellt mit Astro.

## 🚀 Projektstruktur

Innerhalb deines Astro-Projekts findest du folgende Ordner und Dateien:

```text
/
├── public/
│   └── favicon.svg
├── src
│   ├── assets
│   │   └── physio_himmelblau_web.png
│   ├── components
│   │   └── layout/ContactHome.astro
│   ├── layouts
│   │   └── BaseLayout.astro
│   └── pages
│       └── index.astro
├── package.json
└── deploy.txt
```

## Startseite auswählen

Ohne Einstellung zeigt die Website die Kontaktseite. Die Umgebungsvariable `SITE_MODE` wählt beim Start des Entwicklungsservers oder beim Build eine andere Variante.
In PowerShell lässt sich die Vollversion vorübergehend so bauen:

```powershell
$env:SITE_MODE = "full"
pnpm build
Remove-Item Env:SITE_MODE
```

Die Auswahl gilt auch für `pnpm host-deploy`, solange die Variable gesetzt ist.

| SITE_MODE | Startseite |
| --- | --- |
| `contact` | Kontaktseite (Standard) |
| `full` | Vollversion mit Navigation und Angeboten |
| `maintenance` | Wartungsseite |

AGB, Datenschutz und Impressum bleiben in allen Varianten erreichbar.
Kontaktdaten stehen in `src/config/site.ts`, die Angebote in `src/data/offers.ts`.

## Suchmaschinen und Linkvorschau

Die Hauptdomain steht in `astro.config.mjs`. Die Seitentitel, Beschreibungen und
Pfade in `src/config/seo.ts` bestimmen auch den Inhalt von `/sitemap.xml`.
Die Startseite im Wartungsmodus und die Fehlerseite tragen `noindex`.
Die regulären Startseiten in `contact` und `full` sind indexierbar.
Vor der Veröffentlichung von `full` die Platzhaltertexte ersetzen.

Die Linkvorschau verwendet `public/social-preview.png` (1200 × 630 Pixel). Bei einer
Namens- oder Ortsänderung auch den Text in dieser Grafik aktualisieren.

Der Build erstellt `404.html`. Bei Hostpoint diese Datei als lokale Fehlerseite
für HTTP 404 hinterlegen, falls der Server sie nicht automatisch ausliefert.
Der HTTP-Status muss dabei 404 bleiben.

## 🧞 Befehle

Alle Befehle werden aus dem Stammverzeichnis des Projekts über das Terminal ausgeführt:

| Befehl            | Aktion                                           |
| :---------------- | :----------------------------------------------- |
| `pnpm install`    | Installiert die Abhängigkeiten                  |
| `pnpm dev`        | Startet den lokalen Dev-Server (localhost:4321)  |
| `pnpm build`      | Erstellt die Produktionsseite in `./dist/`      |
| `pnpm host-deploy` | **Baut die Seite und lädt sie zu Hostpoint hoch** |
| `pnpm preview`    | Lokale Vorschau des Builds                      |

## 📦 Deployment (Hostpoint)

Das Deployment erfolgt automatisiert via WinSCP.

### Voraussetzungen
Um das Deployment von deinem Rechner aus zu starten, müssen folgende Bedingungen erfüllt sein:

1.  **WinSCP**: Muss installiert sein (Standardpfad: `C:\Program Files (x86)\WinSCP`).
2.  **SSH Key**: Dein privater Schlüssel (`id_ed25519`) muss im Ordner `%USERPROFILE%\.ssh\` liegen.
3.  **Zugriff**: Dein öffentlicher Schlüssel muss im Hostpoint Control Panel hinterlegt sein.

### Ausführung
```sh
pnpm host-deploy
```
Dieser Befehl führt zuerst `pnpm build` aus und startet anschließend das WinSCP-Skript (`deploy.txt`), welches die Dateien auf den Server überträgt.

> **Hinweis:** Wir verwenden `host-deploy`, da `pnpm deploy` ein reservierter interner Befehl von pnpm ist. Alternativ würde auch `pnpm run deploy` funktionieren, falls der Name in der `package.json` wieder auf `deploy` geändert wird.

## 👀 Dokumentation

Weitere Informationen zu Astro findest du in der [offiziellen Dokumentation](https://docs.astro.build).
