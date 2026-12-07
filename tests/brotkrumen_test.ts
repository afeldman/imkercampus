import { anker, assert, hatLink, readSite } from "./helpers.ts";

const KAPITEL = "kurse/bienen-entdecken/01-test-fixture-selbsttest/index.html";

Deno.test("Brotkrumen: Start, Kurse, Kurs und Kapitel als Pfad", async () => {
  const html = await readSite(KAPITEL);
  const nav = html.match(/<nav class="brotkrumen"[\s\S]*?<\/nav>/)?.[0] ?? "";
  assert(nav !== "", "Brotkrumen fehlen");
  const reihenfolge = [
    'href="/"',
    'href="/kurse/"',
    'href="/kurse/bienen-entdecken/"',
    'aria-current="page"',
  ].map((m) => nav.indexOf(m));
  assert(
    reihenfolge.every((i) => i >= 0) &&
      reihenfolge.every((i, k) => k === 0 || i > reihenfolge[k - 1]),
    `Reihenfolge falsch: ${reihenfolge.join(",")}`,
  );
});

Deno.test("Brotkrumen: Kurs ist Link auf /kurse/<slug>/, Kurse auf /kurse/", async () => {
  const html = await readSite(KAPITEL);
  assert(hatLink(html, "/kurse/", "Kurse"), "Link Kurse fehlt");
  assert(
    hatLink(html, "/kurse/bienen-entdecken/", "Bienen entdecken"),
    "Kurs ist nicht verlinkt",
  );
  const brot = anker(html).filter((a) => a.href.startsWith("/kurse/"));
  assert(brot.length >= 2, "zu wenige Kurs-Links");
});
