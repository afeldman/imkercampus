import { assert } from "./helpers.ts";
import { kapitelUrl, sammleBilder } from "../lib/bilder/sammle_bilder.ts";
import { altTextAus, promptPfad } from "../lib/bilder/prompt_datei.ts";

const bilder = await sammleBilder();

Deno.test("sammleBilder: findet Bilder aus Kapiteln, ohne Entwürfe", () => {
  assert(bilder.length > 0, "keine Bilder gefunden");
  assert(
    !bilder.some((b) => b.datei === "fehlendes-bild.jpg"),
    "Test-Fixture (draft: true) darf nicht gezählt werden",
  );
});

Deno.test("jedes Kapitelbild hat eine Prompt-Datei", async () => {
  const fehlend: string[] = [];
  for (const bild of bilder) {
    try {
      await Deno.stat(promptPfad(bild.datei));
    } catch {
      fehlend.push(`${bild.datei} (${promptPfad(bild.datei)})`);
    }
  }
  assert(
    fehlend.length === 0,
    `Prompt-Datei fehlt:\n${fehlend.join("\n")}`,
  );
});

Deno.test("Alt-Text in Prompt-Datei ist identisch zum Frontmatter", async () => {
  const falsch: string[] = [];
  for (const bild of bilder) {
    const pfad = promptPfad(bild.datei);
    let text: string;
    try {
      text = await Deno.readTextFile(pfad);
    } catch {
      continue; // fehlende Datei meldet der Test oben
    }
    if (altTextAus(text) !== bild.alt) {
      falsch.push(`${pfad} (${kapitelUrl(bild)})`);
    }
  }
  assert(
    falsch.length === 0,
    `Alt-Text weicht ab oder fehlt:\n${falsch.join("\n")}`,
  );
});
