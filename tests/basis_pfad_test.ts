import { assert } from "./helpers.ts";

/** Build mit Unterpfad (`deno task build:basis`), wie auf GitHub Pages. */
const WURZEL = "_site_basis";
const BASIS = "/imkercampus/";

async function* htmlDateien(dir: string): AsyncGenerator<string> {
  for await (const e of Deno.readDir(dir)) {
    const pfad = `${dir}/${e.name}`;
    if (e.isDirectory) yield* htmlDateien(pfad);
    else if (e.name.endsWith(".html")) yield pfad;
  }
}

Deno.test("Basis-Pfad: alle absoluten Links beginnen mit /imkercampus/", async () => {
  const falsch: string[] = [];
  for await (const pfad of htmlDateien(WURZEL)) {
    const html = await Deno.readTextFile(pfad);
    const re = /(?:href|src|data-kapitel)="(\/[^"]*)"/g;
    for (const m of html.matchAll(re)) {
      if (!m[1].startsWith(BASIS)) falsch.push(`${pfad}: ${m[1]}`);
    }
  }
  assert(falsch.length === 0, `Ohne Basis-Pfad:\n${falsch.join("\n")}`);
});

Deno.test("Basis-Pfad: Schriften in fonts.css relativ", async () => {
  const css = await Deno.readTextFile(`${WURZEL}/css/fonts.css`);
  assert(!css.includes('url("/'), "fonts.css enthält absolute URLs");
});

Deno.test("Basis-Pfad: 404-Seite verlinkt die Startseite mit Basis", async () => {
  const html = await Deno.readTextFile(`${WURZEL}/404.html`);
  assert(html.includes(`href="${BASIS}"`), "Startseiten-Link ohne Basis");
});
