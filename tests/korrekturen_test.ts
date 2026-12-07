import { alleHtmlDateien, assert, readSite } from "./helpers.ts";

Deno.test("CSS: leerer Selbsttest-Abschluss ist versteckt", async () => {
  const css = await readSite("css/selbsttest.css");
  assert(
    css.includes(".selbsttest__abschluss:empty"),
    "Regel für leeren Abschluss fehlt",
  );
  assert(
    /\.selbsttest__abschluss:empty\s*\{[^}]*display:\s*none/.test(css),
    "leerer Abschluss nicht mit display: none",
  );
});

Deno.test("Schreibweise: Varroamilbe einheitlich, nie Varroa-Milbe", async () => {
  for (const datei of await alleHtmlDateien()) {
    const html = await Deno.readTextFile(datei);
    assert(!html.includes("Varroa-Milbe"), `Varroa-Milbe in ${datei}`);
  }
});

Deno.test("Lehrkräfte: Lösung Aufgabe 1 nennt die Lücken in Reihenfolge", async () => {
  const html = await readSite("lehrkraefte/bienen-entdecken/index.html");
  assert(
    /\(1\) Königin, \(2\) Arbeiterinnen,\s+\(3\) Drohnen/.test(html),
    "Lösung Aufgabe 1 ohne Lückenzuordnung",
  );
});
