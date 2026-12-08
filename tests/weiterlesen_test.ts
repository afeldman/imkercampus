import { assert, hatLink, readSite } from "./helpers.ts";

const FIXTURE = "themen/bienen-entdecken/02-test-fixture-escaping/index.html";

Deno.test("Weiterlesen: Seite mit Überschrift und Gruppen", async () => {
  const html = await readSite("weiterlesen/index.html");
  assert(html.includes("<h1>Weiterlesen</h1>"), "Überschrift fehlt");
  assert(html.includes('class="weiterlesen-gruppe"'), "keine Linkgruppe");
  assert(
    html.includes('href="https://www.apis-ev.de/broschueren.html"'),
    "Broschüren-Link fehlt",
  );
});

Deno.test("Weiterlesen: in der Hauptnavigation verlinkt", async () => {
  const html = await readSite("index.html");
  assert(hatLink(html, "/weiterlesen/", "Weiterlesen"), "Nav-Link fehlt");
});

Deno.test("Kapitel: Kasten Mehr dazu mit Anbieter und Text", async () => {
  const html = await readSite(FIXTURE);
  assert(html.includes('id="mehr-titel"'), "Kasten Mehr dazu fehlt");
  assert(
    html.includes(
      '<a href="https://www.apis-ev.de/">Merkblatt &quot;Honig&quot;</a>',
    ),
    "Mehr-Link nicht escaped",
  );
  assert(html.includes("Apis &amp; Co."), "Anbieter nicht escaped");
  assert(!html.includes("<em>roh</em>"), "rohes HTML im Mehr-Text");
});

Deno.test("Kapitel: Mehr dazu steht vor den Quellen", async () => {
  const html = await readSite(FIXTURE);
  const mehr = html.indexOf('id="mehr-titel"');
  const quellen = html.indexOf('id="quellen-titel"');
  assert(mehr > 0 && quellen > mehr, "Reihenfolge Mehr dazu/Quellen falsch");
});

Deno.test("Weiterlesen: leere Bücherliste ohne Überschrift", async () => {
  const html = await readSite("weiterlesen/index.html");
  assert(!html.includes('id="gruppe-buecher"'), "leere Gruppe Bücher");
});
