const SITE_DIR = "_site_test";

/** Liest eine generierte Seite aus `_site_test/`. Wirft, wenn der Build fehlt. */
export async function readSite(path: string): Promise<string> {
  const file = `${SITE_DIR}/${path}`;
  try {
    return await Deno.readTextFile(file);
  } catch (error) {
    if (error instanceof Deno.errors.NotFound) {
      throw new Error(
        `${file} fehlt. Erst \`deno task build:test\` ausführen.`,
      );
    }
    throw error;
  }
}

/** Alle `.html`-Dateien unter `verzeichnis`, rekursiv. */
export async function alleHtmlDateien(
  verzeichnis = SITE_DIR,
): Promise<string[]> {
  const dateien: string[] = [];
  for await (const eintrag of Deno.readDir(verzeichnis)) {
    const pfad = `${verzeichnis}/${eintrag.name}`;
    if (eintrag.isDirectory) {
      dateien.push(...await alleHtmlDateien(pfad));
    } else if (eintrag.name.endsWith(".html")) {
      dateien.push(pfad);
    }
  }
  return dateien;
}

export function assert(bedingung: unknown, meldung: string): asserts bedingung {
  if (!bedingung) throw new Error(meldung);
}

/** Alle `<a>`-Elemente als { href, text }. */
export function anker(html: string): { href: string; text: string }[] {
  return [...html.matchAll(/<a\s[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g)]
    .map((m) => ({ href: m[1], text: m[2].replace(/<[^>]+>/g, "").trim() }));
}

export function hatLink(html: string, href: string, text: string): boolean {
  return anker(html).some((a) => a.href === href && a.text === text);
}
