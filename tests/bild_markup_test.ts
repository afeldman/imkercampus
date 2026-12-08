import { assert, readSite } from "./helpers.ts";

const FIXTURE = "themen/bienen-entdecken/00-test-fixture/index.html";

Deno.test("Bild: vorhandenes Bild als img mit Lazy-Loading und Maßen", async () => {
  const html = await readSite(FIXTURE);
  assert(
    html.includes(
      '<img src="/bilder/test-fixture-3x2.png" alt="Kleines Testbild" loading="lazy" decoding="async" width="1536" height="1024">',
    ),
    "img-Markup falsch oder unvollständig",
  );
});

Deno.test("Bild: Alt-Text nicht doppelt als figcaption", async () => {
  const html = await readSite(FIXTURE);
  const figur = html.match(/<figure class="bild">[\s\S]*?<\/figure>/)?.[0] ??
    "";
  assert(figur !== "", "figure fehlt");
  assert(!figur.includes("<figcaption>"), "figcaption dupliziert den Alt-Text");
});

Deno.test("Bild: Bilddatei wird in die Seite kopiert", async () => {
  const info = await Deno.stat("_site_test/bilder/test-fixture-3x2.png");
  assert(info.isFile, "Bilddatei fehlt im Build");
});
