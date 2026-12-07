import { slugify } from "./slug.ts";

/** Ein Eintrag aus `src/_data/glossar.yml`. */
export interface GlossarEintrag {
  begriff: string;
  erklaerung: string;
  kapitel?: string;
}

export interface GlossarPunkt extends GlossarEintrag {
  slug: string;
}

/**
 * Sortiert nach deutscher Collation und ergänzt den Anker-Slug.
 * Die Eingabe bleibt unverändert.
 */
export function sortiereGlossar(eintraege: GlossarEintrag[]): GlossarPunkt[] {
  return [...eintraege]
    .sort((a, b) => a.begriff.localeCompare(b.begriff, "de"))
    .map((eintrag) => ({ ...eintrag, slug: slugify(eintrag.begriff) }));
}
