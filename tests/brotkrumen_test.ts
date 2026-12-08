import { anker, assert, hatLink, readSite } from "./helpers.ts";

const KAPITEL = "themen/bienen-entdecken/01-test-fixture-selbsttest/index.html";

Deno.test("Brotkrumen: Start, Kurse, Kurs und Kapitel als Pfad", async () => {
  const html = await readSite(KAPITEL);
  const nav = html.match(/<nav class="brotkrumen"[\s\S]*?<\/nav>/)?.[0] ?? "";
  assert(nav !== "", "Brotkrumen fehlen");
  const reihenfolge = [
    'href="/"',
    'href="/themen/"',
    'href="/themen/bienen-entdecken/"',
    'aria-current="page"',
  ].map((m) => nav.indexOf(m));
  assert(
    reihenfolge.every((i) => i >= 0) &&
      reihenfolge.every((i, k) => k === 0 || i > reihenfolge[k - 1]),
    `Reihenfolge falsch: ${reihenfolge.join(",")}`,
  );
});

Deno.test("Brotkrumen: Kurs ist Link auf /themen/<slug>/, Kurse auf /themen/", async () => {
  const html = await readSite(KAPITEL);
  assert(hatLink(html, "/themen/", "Themen"), "Link Themen fehlt");
  assert(
    hatLink(html, "/themen/bienen-entdecken/", "Bienen entdecken"),
    "Kurs ist nicht verlinkt",
  );
  const brot = anker(html).filter((a) => a.href.startsWith("/themen/"));
  assert(brot.length >= 2, "zu wenige Kurs-Links");
});
