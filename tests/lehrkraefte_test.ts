import { anker, assert, hatLink, readSite } from "./helpers.ts";

const SEITE = "lehrkraefte/bienen-entdecken/index.html";
const PROD_KURS = "_site/themen/bienen-entdecken/index.html";

const KAPITEL = [
  {
    url: "/themen/bienen-entdecken/01-wer-lebt-im-bienenstock/",
    titel: "Wer lebt im Bienenstock?",
  },
  {
    url: "/themen/bienen-entdecken/02-ein-bienenleben/",
    titel: "Ein Bienenleben",
  },
  {
    url: "/themen/bienen-entdecken/03-wie-bienen-sich-verstaendigen/",
    titel: "Wie Bienen sich verständigen",
  },
  {
    url: "/themen/bienen-entdecken/04-bestaeubung/",
    titel: "Bestäubung: Warum wir Bienen brauchen",
  },
  {
    url: "/themen/bienen-entdecken/05-honigbiene-und-wildbienen/",
    titel: "Honigbiene und Wildbienen",
  },
  {
    url: "/themen/bienen-entdecken/06-das-bienenjahr/",
    titel: "Das Bienenjahr",
  },
];

Deno.test("Lehrkräfte-Übersicht: Link auf Material Bienen entdecken", async () => {
  const html = await readSite("lehrkraefte/index.html");
  assert(
    hatLink(
      html,
      "/lehrkraefte/bienen-entdecken/",
      "Bienen entdecken – Material für Klasse 3/4",
    ),
    "Link auf Material fehlt",
  );
});

Deno.test("Lehrkräfte-Material: genau ein <h1>", async () => {
  const html = await readSite(SEITE);
  const anzahl = html.match(/<h1[\s>]/g)?.length ?? 0;
  assert(anzahl === 1, `erwartet 1 <h1>, gefunden ${anzahl}`);
});

const ARBEITSBLATT = "lehrkraefte/bienen-entdecken/arbeitsblatt/index.html";

Deno.test("Lehrkräfte-Material: Entwurfshinweis und Link Arbeitsblatt drucken", async () => {
  const html = await readSite(SEITE);
  assert(
    html.includes("Entwurf – dieser Text ist noch nicht fachlich geprüft."),
    "Entwurfshinweis fehlt",
  );
  assert(
    hatLink(
      html,
      "/lehrkraefte/bienen-entdecken/arbeitsblatt/",
      "Arbeitsblatt drucken",
    ),
    "Link Arbeitsblatt drucken fehlt",
  );
});

Deno.test("Lehrkräfte-Material: Lösungen, aber kein Arbeitsblatt", async () => {
  const html = await readSite(SEITE);
  assert(
    html.includes('class="loesungen"'),
    "Lösungen fehlen auf Materialseite",
  );
  assert(
    !html.includes('class="arbeitsblatt"'),
    "Arbeitsblatt noch auf Materialseite",
  );
});

Deno.test("Arbeitsblatt-Seite: nur Arbeitsblatt, keine Lösungen, genau ein <h1>", async () => {
  const html = await readSite(ARBEITSBLATT);
  assert(html.includes('class="arbeitsblatt"'), "Arbeitsblatt fehlt");
  assert(
    !html.includes('class="loesungen"'),
    "Lösungen auf Arbeitsblatt-Seite",
  );
  const anzahl = html.match(/<h1[\s>]/g)?.length ?? 0;
  assert(anzahl === 1, `erwartet 1 <h1>, gefunden ${anzahl}`);
  assert(
    html.includes(
      '<link rel="stylesheet" href="/css/druck.css" media="print">',
    ),
    "druck.css fehlt auf Arbeitsblatt-Seite",
  );
});

Deno.test("Lehrkräfte-Material: verlinkt alle sechs Kapitel", async () => {
  const html = await readSite(SEITE);
  const hrefs = new Set(anker(html).map((a) => a.href));
  for (const kapitel of KAPITEL) {
    assert(hrefs.has(kapitel.url), `Kapitel fehlt: ${kapitel.url}`);
  }
});

Deno.test("Lehrkräfte-Material: Druck-CSS nur für print eingebunden", async () => {
  const html = await readSite(SEITE);
  assert(
    html.includes(
      '<link rel="stylesheet" href="/css/druck.css" media="print">',
    ),
    "druck.css nicht mit media=print eingebunden",
  );
});

Deno.test("druck.css: enthält @media print", async () => {
  const css = await readSite("css/druck.css");
  assert(css.includes("@media print"), "@media print fehlt");
});

Deno.test("Produktion: Kursseite listet alle sechs Kapitel, keine Fixtures", async () => {
  const html = await Deno.readTextFile(PROD_KURS);
  for (const kapitel of KAPITEL) {
    assert(
      html.includes(kapitel.titel),
      `Kapitel fehlt in Produktion: ${kapitel.titel}`,
    );
  }
  for (const fixture of ["test-fixture", "Testkapitel"]) {
    assert(!html.includes(fixture), `Fixture in Produktion: ${fixture}`);
  }
});
