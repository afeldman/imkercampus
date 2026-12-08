# CLAUDE.md

Hinweise für Claude Code in diesem Repo.

## Befehle

- `deno task serve`: Entwicklungsserver auf Port 3000
- `deno task build`: Build nach `_site/`
- `deno task build:test`: Build nach `_site_test/` mit `LUME_DRAFTS=true`
  (Test-Fixtures mit `draft: true`)
- `deno task test`: Tests (`deno test -A tests/`), ohne externe Dienste
- `deno task check`: `fmt --check`, `lint`, beide Builds, Tests. Muss grün sein
  vor Commit.

## Global Constraints

- Nur Deno-Tooling. Kein npm, yarn oder package.json. Lume: `lume/` →
  `https://deno.land/x/lume@v3.2.5/`.
- Deploy: GitHub Pages unter `https://afeldman.github.io/imkercampus/`
  (`.github/workflows/deploy.yml`). Absolute Links nur in HTML-Seiten; Lume
  `base_path` setzt den Unterpfad. Kopierte Dateien (CSS, JS) nutzen relative
  Pfade. `deno task build:basis` prüft das.
- Keine Cookies, kein Tracking, keine externen Fonts, CDNs oder Skripte.
- Fortschritt nur in `localStorage`, Schlüssel `imkercampus:fortschritt`.
- Dateien höchstens ~150 Zeilen, eine Verantwortung pro Datei.
- UI-Texte und Inhalte auf Deutsch, duzend. `<html lang="de">`.
- Kein Honig-Kitsch, keine Gamification.
- Farben und Schriften aus `DESIGN.md`. WCAG 2.2 AA.
- Inhalte: Frontmatter `status: entwurf-ki` für KI-Texte. Nur Anton setzt
  `geprueft`.
- `heikel: true`: keine Dosierungen, Konzentrationen, Wartezeiten, Grenzwerte
  oder Paragrafen mit Zahlen. Nur Verweis auf amtliche Quelle.
- Nichts aus `imkerei/honigmacher/` (Mirror) übernehmen.

## Struktur

- `_config.ts`: Lume-Konfiguration (`src/` als Quelle)
- `src/_includes/layouts/`: Vento-Layouts
- `src/index.vto`: Startseite
- Sichtbar heißen die Bereiche „Themen“ (URLs `/themen/<slug>/`). Intern bleiben
  `kurs:`, `kurse.yml`, `lib/kurse/` und CSS-Klassen `kurs-*`.
- `src/_data/`: Daten (`kurse.yml`, `glossar.yml`)
- `src/js/`: Browser-Module (Selbsttest, Fortschritt), ohne Build-Schritt
- `lib/`: Reine Logik für Build und Vorlagen, mit Tests in `tests/`
- `bilder/prompts/`: Prompts für Kapitelbilder, Liste mit
  `deno task bilder:offen`
- `scripts/`: Hilfsskripte, z. B. `bild_prompts_liste.ts`
- `tests/helpers.ts`: `readSite()` liest aus `_site_test/`
- `tests/`: Tests gegen den generierten Build
