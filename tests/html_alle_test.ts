import { alleHtmlDateien } from "./helpers.ts";

/** Führt `pruefe` für jede Seite aus und wirft mit allen Verstößen. */
async function fuerAlleSeiten(
  regel: string,
  pruefe: (html: string) => boolean,
): Promise<void> {
  const dateien = await alleHtmlDateien();
  assert(dateien.length > 0, "keine HTML-Dateien in _site_test gefunden");
  const verstoesse: string[] = [];
  for (const datei of dateien) {
    const html = await Deno.readTextFile(datei);
    if (!pruefe(html)) verstoesse.push(datei);
  }
  if (verstoesse.length > 0) {
    throw new Error(`${regel} verletzt in:\n${verstoesse.join("\n")}`);
  }
}

function assert(bedingung: unknown, meldung: string): asserts bedingung {
  if (!bedingung) throw new Error(meldung);
}

Deno.test('Alle Seiten: <html lang="de">', async () => {
  await fuerAlleSeiten(
    'lang="de"',
    (html) => html.includes('<html lang="de">'),
  );
});

Deno.test("Alle Seiten: genau ein <h1>", async () => {
  await fuerAlleSeiten("genau ein <h1>", (html) => {
    return (html.match(/<h1[\s>]/g)?.length ?? 0) === 1;
  });
});

Deno.test("Alle Seiten: jedes <img> hat alt", async () => {
  await fuerAlleSeiten("<img> ohne alt", (html) => {
    const tags = html.match(/<img\b[^>]*>/g) ?? [];
    return tags.every((tag) => /\salt=/.test(tag));
  });
});

Deno.test("Alle Seiten: keine externen src/href in script, link, img", async () => {
  await fuerAlleSeiten(
    "externe Quelle",
    (html) =>
      !/<(script|link|img)\b[^>]*\b(src|href)=["']https?:\/\//.test(html),
  );
});

/** Liefert den Wert `eigenschaft` aus dem ersten Regelblock, dessen Selektorliste `selektor` enthält. */
function regelWert(
  css: string,
  selektor: string,
  eigenschaft: string,
): string | undefined {
  for (const [, sel, body] of css.matchAll(/([^{}]+)\{([^}]*)\}/g)) {
    const selektoren = sel.split(",").map((s) => s.trim());
    if (!selektoren.includes(selektor)) continue;
    const treffer = body.match(new RegExp(`${eigenschaft}:\\s*([^;]+)`));
    if (treffer) return treffer[1].trim();
  }
  return undefined;
}

Deno.test("CSS: body-Text mit hyphens: auto", async () => {
  const css = await Deno.readTextFile("src/css/basis.css");
  assert(
    regelWert(css, "body", "hyphens") === "auto",
    "body ohne hyphens: auto",
  );
});

Deno.test("CSS: Überschriften mit overflow-wrap: anywhere", async () => {
  const css = await Deno.readTextFile("src/css/basis.css");
  assert(
    regelWert(css, "h1", "overflow-wrap") === "anywhere",
    "h1 ohne overflow-wrap: anywhere",
  );
  assert(
    regelWert(css, "h2", "overflow-wrap") === "anywhere",
    "h2 ohne overflow-wrap: anywhere",
  );
});
