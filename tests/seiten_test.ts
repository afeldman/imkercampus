import { assert, hatLink, readSite } from "./helpers.ts";

const KURSE = [
  { slug: "bienen-entdecken", titel: "Bienen entdecken" },
  { slug: "bienenweide", titel: "Bienenweide" },
  { slug: "imkern-lernen", titel: "Imkern lernen" },
  { slug: "bienengesundheit", titel: "Bienengesundheit" },
  { slug: "honig", titel: "Honig" },
];

Deno.test("Startseite: drei Einstiege mit genauen hrefs", async () => {
  const html = await readSite("index.html");
  assert(
    hatLink(html, "/themen/bienen-entdecken/", "Neugierig oder in der Schule"),
    "Einstieg Schule fehlt",
  );
  assert(
    hatLink(html, "/themen/imkern-lernen/", "Ich will imkern"),
    "Einstieg imkern fehlt",
  );
  assert(
    hatLink(html, "/glossar/", "Ich imkere schon"),
    "Einstieg Glossar fehlt",
  );
});

Deno.test("Startseite: Link Für Lehrkräfte und alle fünf Kurse", async () => {
  const html = await readSite("index.html");
  assert(
    hatLink(html, "/lehrkraefte/", "Für Lehrkräfte"),
    "Link Für Lehrkräfte fehlt",
  );
  for (const kurs of KURSE) {
    assert(
      html.includes(`href="/themen/${kurs.slug}/"`),
      `Kurs ${kurs.slug} fehlt auf der Startseite`,
    );
  }
});

Deno.test("Kopfzeile: Links Fortschritt und Glossar", async () => {
  const html = await readSite("index.html");
  assert(
    hatLink(html, "/fortschritt/", "Fortschritt"),
    "Link Fortschritt fehlt",
  );
  assert(hatLink(html, "/glossar/", "Glossar"), "Link Glossar fehlt");
});

Deno.test("Kursseiten: jede Seite hat h1 mit Kurstitel", async () => {
  for (const kurs of KURSE) {
    const html = await readSite(`themen/${kurs.slug}/index.html`);
    const h1 = new RegExp(`<h1[^>]*>\\s*${kurs.titel}\\s*</h1>`);
    assert(h1.test(html), `${kurs.slug}: <h1> mit „${kurs.titel}“ fehlt`);
  }
});

Deno.test("Kursseite: Vertiefung als Text ohne Link", async () => {
  const html = await readSite("themen/bienenweide/index.html");
  assert(
    html.includes("Vertiefung: Mehr in WiesenCampus"),
    "Vertiefungszeile fehlt",
  );
  assert(
    !hatLink(html, "Mehr in WiesenCampus", "Mehr in WiesenCampus"),
    "Vertiefung ist verlinkt",
  );
});

Deno.test("Kursseite ohne bruecke: keine Vertiefungszeile", async () => {
  const html = await readSite("themen/bienen-entdecken/index.html");
  assert(!html.includes("Vertiefung:"), "Vertiefung ohne bruecke");
});

Deno.test("Kursseite: Kapitel in Reihenfolge (Fixture)", async () => {
  const html = await readSite("themen/bienen-entdecken/index.html");
  const eins = html.indexOf("/themen/bienen-entdecken/00-test-fixture/");
  const zwei = html.indexOf(
    "/themen/bienen-entdecken/01-test-fixture-selbsttest/",
  );
  assert(eins >= 0 && zwei > eins, "Kapitel fehlen oder falsch sortiert");
});

Deno.test("/themen/: listet alle fünf Kurse", async () => {
  const html = await readSite("themen/index.html");
  for (const kurs of KURSE) {
    assert(
      html.includes(`href="/themen/${kurs.slug}/"`),
      `Kurs ${kurs.slug} fehlt`,
    );
  }
});
