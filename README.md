# Physio Himmelblau

Dies ist das Repository für die Physio Himmelblau Website, erstellt mit Astro.

## Einrichtung

Node.js 24 und pnpm 10 verwenden. Im Projektordner mit `pnpm install --frozen-lockfile` installieren.
Für die Browsertests wird unter Windows das lokal installierte Chrome am Standardpfad verwendet.
Andernfalls einmal `pnpm exec playwright install chromium` ausführen.

## Startseite auswählen

Ohne Einstellung zeigt die Website die Kontaktseite. Die Umgebungsvariable `SITE_MODE` wählt beim Start des Entwicklungsservers oder beim Build eine andere Variante.
In PowerShell lässt sich die Vollversion vorübergehend so bauen:

```powershell
$env:SITE_MODE = "full"
pnpm build
Remove-Item Env:SITE_MODE
```

Die Auswahl gilt auch für `pnpm host-deploy`, solange die Variable gesetzt ist.

| SITE_MODE     | Startseite                               |
| ------------- | ---------------------------------------- |
| `contact`     | Kontaktseite (Standard)                  |
| `full`        | Vollversion mit Navigation und Angeboten |
| `maintenance` | Wartungsseite                            |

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

## Entwicklung und Qualitätssicherung

| Befehl              | Funktion                                                                            |
| ------------------- | ----------------------------------------------------------------------------------- |
| `pnpm dev`          | Entwicklungsserver starten                                                          |
| `pnpm build`        | Gewählten Modus nach `dist/` bauen                                                  |
| `pnpm preview`      | Letzten Build lokal ansehen                                                         |
| `pnpm check`        | Astro und TypeScript prüfen                                                         |
| `pnpm lint`         | ESLint ausführen                                                                    |
| `pnpm format:check` | Formatierung prüfen                                                                 |
| `pnpm format`       | Dateien mit Prettier formatieren                                                    |
| `pnpm test:e2e`     | Bestehenden Build mit Playwright und axe prüfen                                     |
| `pnpm qa`           | Typen, Lint, Formatierung, Build und Browsertests für den gewählten Modus ausführen |
| `pnpm audit:site`   | Gewählten Modus bauen und lokal mit Lighthouse in Chrome messen                     |

Die GitHub Actions in `.github/workflows/quality.yml` prüfen bei Push und Pull Request alle drei Modi.
Sie veröffentlichen keine Dateien. Playwright verwendet Port 4397 und ersetzt Google Maps im Test durch
eine lokale Antwort. Der HTML-Bericht liegt in `playwright-report/index.html`. Die bekannten
Kontrastprobleme der weissen Footerlinks und Abschnittstitel werden protokolliert. Andere von axe
gemeldete Verstösse lassen den Test fehlschlagen. Lighthouse lädt auch externe Inhalte und schreibt
den Bericht nach `reports/lighthouse-<modus>.json`.

## Veröffentlichung bei Hostpoint

**Der Upload ist unabhängig von den Tests.** `pnpm host-deploy` baut den gewählten Modus, prüft
lokal die Ausgabedateien und startet WinSCP mit `deploy.txt`. Die Übertragung bricht bei Fehlern ab.
Die Veröffentlichung erfolgt dateiweise. Vor einem Release den letzten funktionierenden Stand sichern,
um ihn bei Bedarf erneut hochladen zu können.

Windows benötigt WinSCP unter `%ProgramFiles(x86)%\WinSCP` sowie den in `deploy.txt` angegebenen
SSH-Schlüssel und den zugehörigen öffentlichen Schlüssel bei Hostpoint.
Mit `pnpm deploy:check` den Build und die lokalen Voraussetzungen ohne Verbindung zum Server prüfen.

Für die Kontaktseite in PowerShell:

```powershell
$env:SITE_MODE = "contact"
pnpm host-deploy
```

Nach einem Upload Startseite, Unterseiten und eine unbekannte URL auf der öffentlichen Domain prüfen.
Die HTTP-Header für CSP, HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy und
Permissions-Policy waren bei der Prüfung am 18.12.2026 auf der Startseite nicht gesetzt.
Das Hosting verwaltet diese Einstellungen separat. Bei einer CSP die eingebettete Karte mitprüfen.
