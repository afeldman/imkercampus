# Bilder für ImkerCampus

Dieser Ordner enthält die Prompts für alle Kapitelbilder. Die Bilder selbst
liegen in `src/bilder/` und werden über `_config.ts` kopiert.

- `BILDSPRACHE.md`: Stil- und Inhaltsregeln für alle Bilder.
- `prompts/<datei-ohne-endung>.md`: ein Prompt je Bild mit Ziel-Datei, Alt-Text,
  Kapitel, Prompt, Negativ-Hinweisen und Format.

## Bilder erzeugen mit ComfyUI

1. ComfyUI starten. Ist ComfyUI mit uv eingerichtet, so:

   ```sh
   cd ~/Documents/comfy/ComfyUI && uv run python main.py
   ```

   Sonst ohne uv:

   ```sh
   cd ~/Documents/comfy/ComfyUI && python main.py
   ```

2. Im Browser http://127.0.0.1:8188 öffnen.

3. Modelle wählen:
   - Diffusion-Modell (unet): `unet/flux-2-klein-base-4b.safetensors`
   - Text-Encoder (clip): `clip/qwen_3_4b.safetensors`
   - VAE: `vae/flux2-vae.safetensors`

4. Prompt aus `bilder/prompts/<datei>.md` in den Abschnitt „Prompt“ kopieren,
   Negativ-Hinweise übernehmen, Seitenverhältnis 3:2 und Größe 1536 × 1024
   einstellen.

5. Ergebnis als `src/bilder/<datei>` ablegen (JPEG). Die Breite darf 1600 px
   nicht überschreiten. Bei Bedarf skalieren.

6. Offene Bilder anzeigen:

   ```sh
   deno task bilder:offen
   ```

## Lizenz

Vor Veröffentlichung prüfen: Die Lizenz der verwendeten Modellvariante
(`flux-2-klein-base-4b`) muss die Nutzung der erzeugten Bilder auf der Website
erlauben. Lizenzbedingungen des Modells und des Text-Encoders im Modellkatalog
nachlesen und in dieser Datei festhalten, sobald geprüft.

## Checkliste

| Datei                                      | Kapitel                                                         | erledigt |
| ------------------------------------------ | --------------------------------------------------------------- | -------- |
| bienengesundheit-drohnenrahmen.jpg         | /kurse/bienengesundheit/03-varroa-behandlung/                   | [ ]      |
| bienengesundheit-schutzausruestung.jpg     | /kurse/bienengesundheit/03-varroa-behandlung/                   | [ ]      |
| bienengesundheit-brutnest.jpg              | /kurse/bienengesundheit/01-gesunde-voelker-erkennen/            | [ ]      |
| bienengesundheit-flugloch.jpg              | /kurse/bienengesundheit/01-gesunde-voelker-erkennen/            | [ ]      |
| bienengesundheit-varroa-milbe.jpg          | /kurse/bienengesundheit/02-varroa/                              | [ ]      |
| bienengesundheit-faulbrut-brutbild.jpg     | /kurse/bienengesundheit/04-faulbrut-und-meldepflicht/           | [ ]      |
| bienengesundheit-weitere-krankheiten.jpg   | /kurse/bienengesundheit/05-weitere-krankheiten-und-schaedlinge/ | [ ]      |
| bienengesundheit-schaedlinge.jpg           | /kurse/bienengesundheit/05-weitere-krankheiten-und-schaedlinge/ | [ ]      |
| bienengesundheit-bestandsbuch.jpg          | /kurse/bienengesundheit/06-bestandsbuch-und-tierarzneimittel/   | [ ]      |
| bienen-entdecken-wintertraube.jpg          | /kurse/bienen-entdecken/06-das-bienenjahr/                      | [ ]      |
| bienen-entdecken-sommertracht.jpg          | /kurse/bienen-entdecken/06-das-bienenjahr/                      | [ ]      |
| bienen-entdecken-schwaenzeltanz.jpg        | /kurse/bienen-entdecken/03-wie-bienen-sich-verstaendigen/       | [ ]      |
| bienen-entdecken-wachterinnen.jpg          | /kurse/bienen-entdecken/03-wie-bienen-sich-verstaendigen/       | [ ]      |
| bienen-entdecken-bestaeubung.jpg           | /kurse/bienen-entdecken/04-bestaeubung/                         | [ ]      |
| bienen-entdecken-ei-larve.jpg              | /kurse/bienen-entdecken/02-ein-bienenleben/                     | [ ]      |
| bienen-entdecken-sammlerin.jpg             | /kurse/bienen-entdecken/02-ein-bienenleben/                     | [ ]      |
| bienen-entdecken-koenigin.jpg              | /kurse/bienen-entdecken/01-wer-lebt-im-bienenstock/             | [ ]      |
| bienen-entdecken-arbeiterinnen.jpg         | /kurse/bienen-entdecken/01-wer-lebt-im-bienenstock/             | [ ]      |
| bienen-entdecken-honigbiene.jpg            | /kurse/bienen-entdecken/05-honigbiene-und-wildbienen/           | [ ]      |
| bienen-entdecken-wildbiene.jpg             | /kurse/bienen-entdecken/05-honigbiene-und-wildbienen/           | [ ]      |
| bienenweide-blumenwiese.jpg                | /kurse/bienenweide/04-wiese-und-bluehstreifen/                  | [ ]      |
| bienenweide-bluehkalender.jpg              | /kurse/bienenweide/02-bluehkalender-und-trachtluecken/          | [ ]      |
| bienenweide-wildblumenwiese.jpg            | /kurse/bienenweide/01-was-ist-bienenweide/                      | [ ]      |
| bienenweide-kraeuter.jpg                   | /kurse/bienenweide/03-balkon-und-kuebel/                        | [ ]      |
| bienenweide-nisthilfe.jpg                  | /kurse/bienenweide/03-balkon-und-kuebel/                        | [ ]      |
| bienenweide-salweide.jpg                   | /kurse/bienenweide/05-baeume-und-straeucher/                    | [ ]      |
| honig-honigqualitaet.jpg                   | /kurse/honig/04-honigqualitaet/                                 | [ ]      |
| honig-schleuder.jpg                        | /kurse/honig/03-ernte-und-schleudern/                           | [ ]      |
| honig-kristallisation.jpg                  | /kurse/honig/06-lagerung-und-kristallisation/                   | [ ]      |
| honig-lagerung.jpg                         | /kurse/honig/06-lagerung-und-kristallisation/                   | [ ]      |
| honig-bluetenhonig-waldhonig.jpg           | /kurse/honig/02-honigsorten/                                    | [ ]      |
| honig-sortenglaeser.jpg                    | /kurse/honig/02-honigsorten/                                    | [ ]      |
| honig-wabe-mit-nektar.jpg                  | /kurse/honig/01-wie-honig-entsteht/                             | [ ]      |
| honig-verdeckelte-zellen.jpg               | /kurse/honig/01-wie-honig-entsteht/                             | [ ]      |
| honig-kennzeichnung-etikett.jpg            | /kurse/honig/05-kennzeichnung-und-recht/                        | [ ]      |
| imkern-lernen-einfuetterung.jpg            | /kurse/imkern-lernen/07-spaetsommer-und-einfuetterung/          | [ ]      |
| imkern-lernen-varroakontrolle.jpg          | /kurse/imkern-lernen/07-spaetsommer-und-einfuetterung/          | [ ]      |
| imkern-lernen-wintertraube.jpg             | /kurse/imkern-lernen/02-winter/                                 | [ ]      |
| imkern-lernen-windel-totenfall.jpg         | /kurse/imkern-lernen/02-winter/                                 | [ ]      |
| imkern-lernen-einwinterung-volk.jpg        | /kurse/imkern-lernen/08-einwinterung/                           | [ ]      |
| imkern-lernen-einwinterung-muesegitter.jpg | /kurse/imkern-lernen/08-einwinterung/                           | [ ]      |
| imkern-lernen-ausruestung.jpg              | /kurse/imkern-lernen/01-was-brauche-ich-zum-anfangen/           | [ ]      |
| imkern-lernen-fruehjahr-volk.jpg           | /kurse/imkern-lernen/04-fruehjahr/                              | [ ]      |
| imkern-lernen-honigraum.jpg                | /kurse/imkern-lernen/06-tracht-und-ernte/                       | [ ]      |
| imkern-lernen-stockwaage.jpg               | /kurse/imkern-lernen/06-tracht-und-ernte/                       | [ ]      |
| imkern-lernen-schwarmtraube.jpg            | /kurse/imkern-lernen/05-schwarmzeit/                            | [ ]      |
| imkern-lernen-reinigungsflug.jpg           | /kurse/imkern-lernen/03-auswinterung/                           | [ ]      |
| imkern-lernen-erste-durchsicht.jpg         | /kurse/imkern-lernen/03-auswinterung/                           | [ ]      |
