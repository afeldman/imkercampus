import type Site from "lume/core/site.ts";
import type { Page } from "lume/core/file.ts";
import { pruefeKapitel } from "../inhalt/pruefe_kapitel.ts";

/** Seiten unter diesem Pfad müssen ein Kurs-Frontmatter haben. */
const KURS_ORDNER = "/themen/";

/** Ob eine Seite geprüft wird: Kurs-Frontmatter oder Pfad unter `/themen/`. */
export function sollGeprueftWerden(
  srcPfad: string,
  data: Record<string, unknown>,
): boolean {
  return data.kurs !== undefined || srcPfad.startsWith(KURS_ORDNER);
}

/**
 * Lume-Plugin: prüft das Frontmatter aller Markdown-Seiten mit `kurs`
 * oder unter `src/themen/`.
 * Warnungen gehen an `console.warn`, Fehler werden gesammelt und am Ende
 * als ein Build-Fehler geworfen.
 */
export function inhaltCheck() {
  return (site: Site) => {
    site.preprocess([".md"], (pages: Page[]) => {
      const fehler: string[] = [];
      for (const page of pages) {
        const pfad = `${page.src.path}${page.src.ext ?? ""}`;
        if (!sollGeprueftWerden(pfad, page.data)) continue;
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
