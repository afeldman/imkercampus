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

| Datei                                      | Kapitel                                                          | erledigt |
| ------------------------------------------ | ---------------------------------------------------------------- | -------- |
| bienengesundheit-drohnenrahmen.jpg         | /themen/bienengesundheit/03-varroa-behandlung/                   | [ ]      |
| bienengesundheit-schutzausruestung.jpg     | /themen/bienengesundheit/03-varroa-behandlung/                   | [ ]      |
| bienengesundheit-brutnest.jpg              | /themen/bienengesundheit/01-gesunde-voelker-erkennen/            | [ ]      |
| bienengesundheit-flugloch.jpg              | /themen/bienengesundheit/01-gesunde-voelker-erkennen/            | [ ]      |
| bienengesundheit-varroa-milbe.jpg          | /themen/bienengesundheit/02-varroa/                              | [ ]      |
| bienengesundheit-faulbrut-brutbild.jpg     | /themen/bienengesundheit/04-faulbrut-und-meldepflicht/           | [ ]      |
| bienengesundheit-weitere-krankheiten.jpg   | /themen/bienengesundheit/05-weitere-krankheiten-und-schaedlinge/ | [ ]      |
| bienengesundheit-schaedlinge.jpg           | /themen/bienengesundheit/05-weitere-krankheiten-und-schaedlinge/ | [ ]      |
| bienengesundheit-bestandsbuch.jpg          | /themen/bienengesundheit/06-bestandsbuch-und-tierarzneimittel/   | [ ]      |
| bienen-entdecken-wintertraube.jpg          | /themen/bienen-entdecken/06-das-bienenjahr/                      | [ ]      |
| bienen-entdecken-sommertracht.jpg          | /themen/bienen-entdecken/06-das-bienenjahr/                      | [ ]      |
| bienen-entdecken-schwaenzeltanz.jpg        | /themen/bienen-entdecken/03-wie-bienen-sich-verstaendigen/       | [ ]      |
| bienen-entdecken-wachterinnen.jpg          | /themen/bienen-entdecken/03-wie-bienen-sich-verstaendigen/       | [ ]      |
| bienen-entdecken-bestaeubung.jpg           | /themen/bienen-entdecken/04-bestaeubung/                         | [ ]      |
| bienen-entdecken-ei-larve.jpg              | /themen/bienen-entdecken/02-ein-bienenleben/                     | [ ]      |
| bienen-entdecken-sammlerin.jpg             | /themen/bienen-entdecken/02-ein-bienenleben/                     | [ ]      |
| bienen-entdecken-koenigin.jpg              | /themen/bienen-entdecken/01-wer-lebt-im-bienenstock/             | [ ]      |
| bienen-entdecken-arbeiterinnen.jpg         | /themen/bienen-entdecken/01-wer-lebt-im-bienenstock/             | [ ]      |
| bienen-entdecken-honigbiene.jpg            | /themen/bienen-entdecken/05-honigbiene-und-wildbienen/           | [ ]      |
| bienen-entdecken-wildbiene.jpg             | /themen/bienen-entdecken/05-honigbiene-und-wildbienen/           | [ ]      |
| bienenweide-blumenwiese.jpg                | /themen/bienenweide/04-wiese-und-bluehstreifen/                  | [ ]      |
| bienenweide-bluehkalender.jpg              | /themen/bienenweide/02-bluehkalender-und-trachtluecken/          | [ ]      |
| bienenweide-wildblumenwiese.jpg            | /themen/bienenweide/01-was-ist-bienenweide/                      | [ ]      |
| bienenweide-kraeuter.jpg                   | /themen/bienenweide/03-balkon-und-kuebel/                        | [ ]      |
| bienenweide-nisthilfe.jpg                  | /themen/bienenweide/03-balkon-und-kuebel/                        | [ ]      |
| bienenweide-salweide.jpg                   | /themen/bienenweide/05-baeume-und-straeucher/                    | [ ]      |
| honig-honigqualitaet.jpg                   | /themen/honig/04-honigqualitaet/                                 | [ ]      |
| honig-schleuder.jpg                        | /themen/honig/03-ernte-und-schleudern/                           | [ ]      |
| honig-kristallisation.jpg                  | /themen/honig/06-lagerung-und-kristallisation/                   | [ ]      |
| honig-lagerung.jpg                         | /themen/honig/06-lagerung-und-kristallisation/                   | [ ]      |
| honig-bluetenhonig-waldhonig.jpg           | /themen/honig/02-honigsorten/                                    | [ ]      |
| honig-sortenglaeser.jpg                    | /themen/honig/02-honigsorten/                                    | [ ]      |
| honig-wabe-mit-nektar.jpg                  | /themen/honig/01-wie-honig-entsteht/                             | [ ]      |
| honig-verdeckelte-zellen.jpg               | /themen/honig/01-wie-honig-entsteht/                             | [ ]      |
| honig-kennzeichnung-etikett.jpg            | /themen/honig/05-kennzeichnung-und-recht/                        | [ ]      |
| imkern-lernen-einfuetterung.jpg            | /themen/imkern-lernen/07-spaetsommer-und-einfuetterung/          | [ ]      |
| imkern-lernen-varroakontrolle.jpg          | /themen/imkern-lernen/07-spaetsommer-und-einfuetterung/          | [ ]      |
| imkern-lernen-wintertraube.jpg             | /themen/imkern-lernen/02-winter/                                 | [ ]      |
| imkern-lernen-windel-totenfall.jpg         | /themen/imkern-lernen/02-winter/                                 | [ ]      |
| imkern-lernen-einwinterung-volk.jpg        | /themen/imkern-lernen/08-einwinterung/                           | [ ]      |
| imkern-lernen-einwinterung-muesegitter.jpg | /themen/imkern-lernen/08-einwinterung/                           | [ ]      |
| imkern-lernen-ausruestung.jpg              | /themen/imkern-lernen/01-was-brauche-ich-zum-anfangen/           | [ ]      |
| imkern-lernen-fruehjahr-volk.jpg           | /themen/imkern-lernen/04-fruehjahr/                              | [ ]      |
| imkern-lernen-honigraum.jpg                | /themen/imkern-lernen/06-tracht-und-ernte/                       | [ ]      |
| imkern-lernen-stockwaage.jpg               | /themen/imkern-lernen/06-tracht-und-ernte/                       | [ ]      |
| imkern-lernen-schwarmtraube.jpg            | /themen/imkern-lernen/05-schwarmzeit/                            | [ ]      |
| imkern-lernen-reinigungsflug.jpg           | /themen/imkern-lernen/03-auswinterung/                           | [ ]      |
| imkern-lernen-erste-durchsicht.jpg         | /themen/imkern-lernen/03-auswinterung/                           | [ ]      |
