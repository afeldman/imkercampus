import { readSite } from "./helpers.ts";

const FIXTURE = "themen/bienen-entdecken/00-test-fixture/index.html";

function assert(bedingung: unknown, meldung: string): void {
  if (!bedingung) throw new Error(meldung);
}

Deno.test("Fixture: Entwurf-Hinweis steht im HTML", async () => {
  const html = await readSite(FIXTURE);
  assert(
    html.includes("Entwurf – dieser Text ist noch nicht fachlich geprüft."),
    "Entwurf-Hinweis fehlt",
  );
});

Deno.test("Fixture: Heikel-Hinweis steht im HTML", async () => {
  const html = await readSite(FIXTURE);
  assert(
    html.includes(
      "Für Mittel, Mengen und Fristen gilt nur die verlinkte amtliche Quelle.",
    ),
    "Heikel-Hinweis fehlt",
  );
});

Deno.test("Fixture: Quellen als Link-Liste", async () => {
  const html = await readSite(FIXTURE);
  assert(
    html.includes('<a href="https://www.bienenkunde.rlp.de/"'),
    "erste Quelle fehlt als <a href>",
  );
  assert(
    html.includes('<a href="https://www.bienenkunde.rlp.de/bienen/"'),
    "zweite Quelle fehlt als <a href>",
  );
});

Deno.test("Fixture: genau ein <h1>", async () => {
  const html = await readSite(FIXTURE);
  const anzahl = html.match(/<h1[\s>]/g)?.length ?? 0;
  assert(anzahl === 1, `erwartet 1 <h1>, gefunden ${anzahl}`);
});

Deno.test("Fixture: @font-face nur mit lokalen ../fonts/-Pfaden", async () => {
  const css = await readSite("css/fonts.css");
  assert(css.includes("@font-face"), "kein @font-face in basis.css");
  assert(!css.includes("http"), "fonts.css enthält eine externe URL");
  const urls = [...css.matchAll(/url\(\s*["']?([^"')]+)/g)].map((m) => m[1]);
  assert(urls.length > 0, "keine url() in @font-face");
  for (const url of urls) {
    assert(
      url.startsWith("../fonts/"),
      `Schrift nicht unter ../fonts/: ${url}`,
    );
  }
});

Deno.test("Fixture: kein Skript von externer Quelle", async () => {
  const html = await readSite(FIXTURE);
  assert(
    !html.includes('<script src="http'),
    "externes <script src> gefunden",
  );
});

Deno.test('Fixture: Skip-Link und <main id="inhalt">', async () => {
  const html = await readSite(FIXTURE);
  assert(
    html.includes(
      '<a class="sprunglink" href="#inhalt">Zum Inhalt springen</a>',
    ),
    "Skip-Link fehlt",
  );
  assert(html.includes('<main id="inhalt">'), '<main id="inhalt"> fehlt');
});

Deno.test("Fixture: --kurs-farbe am body", async () => {
  const html = await readSite(FIXTURE);
  assert(
    html.includes('<body style="--kurs-farbe: #5B7A2E"'),
    "Kursfarbe fehlt am body",
  );
});

Deno.test("Fixture: fehlendes Bild wird als Platzhalter mit Alt-Text gerendert", async () => {
  const html = await readSite(FIXTURE);
  assert(
    html.includes(
      '<div class="bild-platzhalter" role="img" aria-label="Eine Arbeiterin sitzt auf einer Blüte">',
    ),
    "Bild-Platzhalter fehlt",
  );
});

/** Prüft, ob die Regel für `selektor` (in einer Selektorliste) eine Mindesthöhe von 44px setzt. */
function hatMindesthoehe(css: string, selektor: string): boolean {
  const regeln = [...css.matchAll(/([^{}]+)\{([^}]*)\}/g)];
  return regeln.some(([, sel, body]) =>
    sel.split(",").map((s) => s.trim()).includes(selektor) &&
    /min-height:\s*44px/.test(body)
  );
}

Deno.test("CSS: Quellen- und Brotkrumen-Links mind. 44px hoch", async () => {
  const css = await readSite("css/kapitel.css");
  for (const selektor of [".quellen a", ".brotkrumen a"]) {
    assert(hatMindesthoehe(css, selektor), `${selektor} ohne min-height: 44px`);
  }
});
