# Offene Punkte nach dem MVP-Lauf (2026-12-07/08)

Alle 31 Kapitel haben `status: entwurf-ki`. Jeder Kurs wurde von einem
KI-Reviewer fachlich durchgesehen und korrigiert. Die fachliche Freigabe
(`status: geprueft`, `geprueft_von`) setzt nur Anton.

## Für die Textprüfung (Anton)

- **Quellen:** Viele Kapitel verweisen nur auf Startseiten von Instituten
  (LAVES, LLH Kirchhain, LWG, DIB). Deep-Links auf passende Fachseiten ergänzen.
- **Fakten aus Allgemeinwissen:** Lebensdauern, Blühzeiten (Tabelle in
  `bienenweide/02`), Tanzsprache, Drohnenbrut-Präferenz u. Ä. sind nicht direkt
  durch die Quellen belegt.
- `bienenweide/02`: Herbstaster ist gebietsfremd – ersetzen oder kennzeichnen.
- `bienen-entdecken/01` und `/04` sind kürzer als geplant (unter 400 Wörter).
- `bienengesundheit/03`: Grenzen der Drohnenbrutentnahme nicht ausdrücklich
  beschrieben (Verweis aus `imkern-lernen/04`).
- `bienengesundheit/05`: Aussage zu Tropilaelaps („bisher nicht nachgewiesen“)
  gegen aktuelle Behördenlage prüfen.
- `bienengesundheit/06` und `imkern-lernen/01`: Bestandsbuch-Pflichten gegen
  Tierarzneimittelgesetz prüfen.
- `honig/05`: Rechtsaussagen (Registrierung, Hygiene für Primärerzeuger) gegen
  Lebensmittelüberwachung prüfen.
- Glossar: Entwurfshinweis steht dauerhaft auf der Seite, bis die Einträge
  geprüft sind.

## Bilder

- 48 Prompts unter `bilder/prompts/`, Anleitung in `bilder/README.md`, offene
  Bilder: `deno task bilder:offen`.
- Lizenz von FLUX.2 Klein 4B vor Veröffentlichung auf der Modellseite prüfen.
- `honig-kennzeichnung-etikett`: Alt-Text sagt „beschriftetes Etikett“, Prompt
  erzeugt ein leeres Etikett – Alt-Text anpassen.
- `bienengesundheit-weitere-krankheiten`: Bildmotiv ist allgemein, ggf.
  konkretes Krankheitsbild wählen.
- FLUX.2 Klein nutzt Negativ-Prompts je nach Workflow nicht – Abschnitt
  „Negativ“ dient als Prüfliste.

## Technik (kleinere Punkte)

- Druck: Auf der Arbeitsblattseite steht der Entwurfshinweis allein auf Seite 1
  (`druck.css`, `.arbeitsblatt { break-before: page }`).
- `.frage__hinweis` („Mehrere Antworten sind richtig.“) hat noch kein eigenes
  CSS.

## Vor dem Deploy (GitHub → Cloudflare)

- **Schriftlizenz:** `src/fonts/OFL.txt` (SIL OFL 1.1) fehlt noch. Der globale
  Trivy-Pre-commit-Hook stuft die Datei als „UNKNOWN“-Lizenz ein und blockiert
  den Commit – Hook-Ausnahme oder anderes Vorgehen entscheiden.
- Impressum und Datenschutzerklärung (Betreiber: Anton privat; Cloudflare
  protokolliert IP-Adressen).
- `location` in `_config.ts` auf die echte Domain setzen.
- Optional: CI (GitHub Actions mit `deno task check`).
