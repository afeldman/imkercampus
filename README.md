# ImkerCampus

Freies Lernportal rund um Biene, Imkerei und Honig. Statisch gebaut mit
[Lume](https://lume.land) auf Deno, ohne npm.

## Start

```sh
deno task serve
```

Dann http://localhost:3000 öffnen.

## Befehle

| Befehl                   | Zweck                                         |
| ------------------------ | --------------------------------------------- |
| `deno task build`        | Erzeugt `_site/`                              |
| `deno task build:test`   | Erzeugt `_site_test/` inkl. Entwurfs-Fixtures |
| `deno task serve`        | Entwicklungsserver auf Port 3000              |
| `deno task test`         | Tests ausführen                               |
| `deno task check`        | Format, Lint, beide Builds und Tests          |
| `deno task bilder:offen` | Offene Kapitelbilder anzeigen                 |

Mehr zu Konventionen und Inhalten in `CLAUDE.md`, `PRODUCT.md` und `DESIGN.md`.
