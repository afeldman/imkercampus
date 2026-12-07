/** Ein Eintrag aus `src/_data/kurse.yml`. */
export interface KursDaten {
  slug: string;
  titel: string;
  farbe: string;
  kurzbeschreibung?: string;
  zielgruppe?: string[];
  bruecke?: string;
}

/** Sucht den Kurs mit `slug`. Ohne Treffer oder ohne slug: undefined. */
export function kursDaten(
  kurse: KursDaten[],
  slug: string | undefined,
): KursDaten | undefined {
  if (!slug) return undefined;
  return kurse.find((k) => k.slug === slug);
}
