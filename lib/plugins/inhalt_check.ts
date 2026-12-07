import type Site from "lume/core/site.ts";
import type { Page } from "lume/core/file.ts";
import { pruefeKapitel } from "../inhalt/pruefe_kapitel.ts";

/**
 * Lume-Plugin: prüft das Frontmatter aller Markdown-Seiten mit `kurs`.
 * Warnungen gehen an `console.warn`, Fehler werden gesammelt und am Ende
 * als ein Build-Fehler geworfen.
 */
export function inhaltCheck() {
  return (site: Site) => {
    site.preprocess([".md"], (pages: Page[]) => {
      const fehler: string[] = [];
      for (const page of pages) {
        if (page.data.kurs === undefined) continue;
        const pfad = `${page.src.path}${page.src.ext ?? ""}`;
        const body = page.data.content ?? page.content;
        const { fehler: f, warnungen } = pruefeKapitel(
          { ...page.data, content: body },
          pfad,
        );
        warnungen.forEach((w) => console.warn(w));
        fehler.push(...f);
      }
      if (fehler.length > 0) {
        throw new Error(`Frontmatter-Fehler:\n${fehler.join("\n")}`);
      }
    });
  };
}
