# ImkerCampus – Gestaltung

Tokens übernommen aus HonigCampus. Alle Kontraste für Text erfüllen WCAG 2.2 AA
(≥ 4.5:1).

## Farben

| Token             | Hex       | Verwendung                             |
| ----------------- | --------- | -------------------------------------- |
| `papier`          | `#F7F3EA` | Seitenhintergrund                      |
| `flaeche`         | `#FFFDF8` | Karten, Eingabefelder                  |
| `flaeche-tief`    | `#EFE9DC` | Abgesetzte Bereiche                    |
| `tinte`           | `#1C2420` | Fließtext                              |
| `tinte-gedaempft` | `#4F5A53` | Sekundärtext                           |
| `linie`           | `#DDD5C4` | Trennlinien, Rahmen                    |
| `rand`            | `#857C6C` | Feine Ränder, Icons                    |
| `primaer`         | `#2E4A38` | Links, Buttons, Kopfzeile              |
| `auf-primaer`     | `#FFFDF8` | Text auf `primaer`                     |
| `honig`           | `#8F5400` | Akzent, Hinweise                       |
| `honig-weich`     | `#F3E2BE` | Hinweis-Hintergrund                    |
| `erfolg`          | `#1E6B3F` | Richtige Antwort (Text)                |
| `erfolg-flaeche`  | `#E2EEE3` | Richtige Antwort (Fläche)              |
| `fehler`          | `#A3322A` | Falsche Antwort, Fehlerhinweise (Text) |
| `fehler-flaeche`  | `#F6E1DC` | Fehlerhinweis (Fläche)                 |

## Kurs-Akzentfarben

Akzent nur für Linien und Marker, nie als Fläche hinter Text unter 4.5:1.

| Kurs             | Slug               | Farbe     |
| ---------------- | ------------------ | --------- |
| Bienen entdecken | `bienen-entdecken` | `#5B7A2E` |
| Bienenweide      | `bienenweide`      | `#2F6B5A` |
| Imkern lernen    | `imkern-lernen`    | `#8F5400` |
| Bienengesundheit | `bienengesundheit` | `#7A3B2E` |
| Honig            | `honig`            | `#6B4A12` |

## Schrift

- Lesetext: Source Serif 4, Small Text, 18px, Zeilenhöhe 1.6.
- Bedienung und Überschriften: Source Sans 3, 16px, Gewicht 600 für
  Bedienelemente.
- Fonts selbst gehostet (kommt in Task 3), keine externen CDNs.

## Bedienung

- Fokus immer sichtbar.
- Klickziele ≥ 44px.
- Layout funktioniert ab 320px Breite ohne horizontales Scrollen.
- Lange Komposita in Überschriften umbrechen (`hyphens: auto`,
  `overflow-wrap: anywhere`).

## Vermeiden

Comic-Bienen, Waben-Deko, flächiges Goldgelb, Behördengrau, SaaS-Optik, Konfetti
und Punkte-Anzeigen.
