const ERSETZUNGEN: Record<string, string> = {
  ä: "ae",
  ö: "oe",
  ü: "ue",
  ß: "ss",
};

/**
 * Anker-Slug für Glossar-Begriffe: klein, Umlaute ausgeschrieben,
 * alles außer a–z und 0–9 wird zu einem Bindestrich.
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[äöüß]/g, (zeichen) => ERSETZUNGEN[zeichen])
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
