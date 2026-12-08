import { extract } from "@std/front-matter/yaml";

export interface BildEintrag {
  /** Dateiname aus dem Frontmatter, z. B. `honig-honigqualitaet.jpg`. */
  datei: string;
  alt: string;
  kurs: string;
  /** Kapitel-Slug, z. B. `04-honigqualitaet`. */
  kapitel: string;
}

interface Kopf {
  draft?: unknown;
  bilder?: { datei?: unknown; alt?: unknown }[];
}

/** Alle Bilder aus Kapiteln unter `wurzel` (ohne `draft: true`). */
export async function sammleBilder(
  wurzel = "src/themen",
): Promise<BildEintrag[]> {
  const eintraege: BildEintrag[] = [];
  for await (const pfad of markdownDateien(wurzel)) {
    const text = await Deno.readTextFile(pfad);
    const kopf = extract<Kopf>(text).attrs;
    if (kopf.draft === true) continue;
    for (const bild of kopf.bilder ?? []) {
      if (typeof bild.datei !== "string" || typeof bild.alt !== "string") {
        throw new Error(`${pfad}: bilder-Eintrag braucht datei und alt`);
      }
      eintraege.push({ ...kapitelOrt(pfad), datei: bild.datei, alt: bild.alt });
    }
  }
  return eintraege;
}

/** Kurs und Slug aus `src/themen/<kurs>/<slug>.md`. */
function kapitelOrt(pfad: string): { kurs: string; kapitel: string } {
  const teile = pfad.split("/");
  const kapitel = teile[teile.length - 1].replace(/\.md$/, "");
  return { kurs: teile[teile.length - 2], kapitel };
}

async function* markdownDateien(verzeichnis: string): AsyncGenerator<string> {
  for await (const eintrag of Deno.readDir(verzeichnis)) {
    const pfad = `${verzeichnis}/${eintrag.name}`;
    if (eintrag.isDirectory) yield* markdownDateien(pfad);
    else if (eintrag.name.endsWith(".md")) yield pfad;
  }
}

/** Kapitel-URL wie im Build: `/themen/<kurs>/<slug>/`. */
export function kapitelUrl(eintrag: Pick<BildEintrag, "kurs" | "kapitel">) {
  return `/themen/${eintrag.kurs}/${eintrag.kapitel}/`;
}
