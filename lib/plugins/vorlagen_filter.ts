import type Site from "lume/core/site.ts";
import { kursDaten } from "../kurse/kurs_daten.ts";
import { nachbarn } from "../navigation/nachbarn.ts";
import { sortiereGlossar } from "../glossar/sortiere.ts";
import { mischeFrage } from "../selbsttest/mischen.ts";

/** Prüft, ob `pfad` eine existierende Datei ist. */
function dateiExistiert(pfad: string): boolean {
  try {
    return Deno.statSync(pfad).isFile;
  } catch {
    return false;
  }
}

/**
 * Lume-Plugin: Vento-Filter für Layouts.
 * - `bildVorhanden`: Datei unter `src/bilder/` vorhanden?
 * - `kursDaten`: Kurs-Eintrag aus `kurse` per slug.
 * - `nachbarn`: Vor/Zurück-Seiten aus `search.pages(...)`.
 * - `glossarSortiert`: Glossar-Einträge sortiert, mit Anker-Slug.
 * - `mischeFrage`: Optionen einer Selbsttest-Frage deterministisch mischen.
 */
export function vorlagenFilter() {
  return (site: Site) => {
    site.filter(
      "bildVorhanden",
      (datei: string) => dateiExistiert(site.src("bilder", datei)),
    );
    site.filter("kursDaten", kursDaten);
    site.filter("nachbarn", nachbarn);
    site.filter("glossarSortiert", sortiereGlossar);
    site.filter("mischeFrage", mischeFrage);
  };
}
