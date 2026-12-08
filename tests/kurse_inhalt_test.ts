import { assert } from "./helpers.ts";

const BUILD_DIR = "_site";

const HEIKEL_SATZ =
  "Für Mittel, Mengen und Fristen gilt nur die verlinkte amtliche Quelle.";

const BIENENWEIDE = [
  "01-was-ist-bienenweide",
  "02-bluehkalender-und-trachtluecken",
  "03-balkon-und-kuebel",
  "04-wiese-und-bluehstreifen",
  "05-baeume-und-straeucher",
];

const HONIG = [
  "01-wie-honig-entsteht",
  "02-honigsorten",
  "03-ernte-und-schleudern",
  "04-honigqualitaet",
  "05-kennzeichnung-und-recht",
  "06-lagerung-und-kristallisation",
];

const HEIKEL_HONIG = [
  "03-ernte-und-schleudern",
  "04-honigqualitaet",
  "05-kennzeichnung-und-recht",
];

/** Liest eine Datei aus dem Produktions-Build `_site/`. */
async function lese(pfad: string): Promise<string> {
  try {
    return await Deno.readTextFile(`${BUILD_DIR}/${pfad}`);
  } catch (error) {
    if (error instanceof Deno.errors.NotFound) {
      throw new Error(
        `${BUILD_DIR}/${pfad} fehlt. Erst \`deno task build\` ausführen.`,
      );
    }
    throw error;
  }
}

/** Kapitel-Slugs in der Reihenfolge ihres ersten Auftretens auf der Kursseite. */
function kapitelLinks(html: string, kurs: string): string[] {
  const pattern = new RegExp(`href="/themen/${kurs}/([^"/]+)/"`, "g");
  const slugs: string[] = [];
  for (const m of html.matchAll(pattern)) {
    if (!slugs.includes(m[1])) slugs.push(m[1]);
  }
  return slugs;
}

function gleich(ist: string[], erwartet: string[], titel: string): void {
  assert(
    JSON.stringify(ist) === JSON.stringify(erwartet),
    `${titel}: erwartet ${erwartet.join(", ")}, ist ${ist.join(", ")}`,
  );
}

Deno.test("Kurs Bienenweide: 5 Kapitel in fester Reihenfolge", async () => {
  const html = await lese("themen/bienenweide/index.html");
  gleich(
    kapitelLinks(html, "bienenweide"),
    BIENENWEIDE,
    "Bienenweide-Kursseite",
  );
});

Deno.test("Kurs Honig: 6 Kapitel in fester Reihenfolge", async () => {
  const html = await lese("themen/honig/index.html");
  gleich(kapitelLinks(html, "honig"), HONIG, "Honig-Kursseite");
});

Deno.test("Kapitel Bienenweide: genau eine h1 und Selbsttest", async () => {
  for (const slug of BIENENWEIDE) {
    const html = await lese(`themen/bienenweide/${slug}/index.html`);
    const h1 = html.match(/<h1[\s>]/g)?.length ?? 0;
    assert(h1 === 1, `${slug}: ${h1} h1-Elemente, erwartet 1`);
    assert(html.includes('id="selbsttest"'), `${slug}: Selbsttest fehlt`);
  }
});

Deno.test("Kapitel Honig: genau eine h1 und Selbsttest", async () => {
  for (const slug of HONIG) {
    const html = await lese(`themen/honig/${slug}/index.html`);
    const h1 = html.match(/<h1[\s>]/g)?.length ?? 0;
    assert(h1 === 1, `${slug}: ${h1} h1-Elemente, erwartet 1`);
    assert(html.includes('id="selbsttest"'), `${slug}: Selbsttest fehlt`);
  }
});

Deno.test("Kapitel Honig heikel: Hinweissatz vorhanden", async () => {
  for (const slug of HEIKEL_HONIG) {
    const html = await lese(`themen/honig/${slug}/index.html`);
    assert(html.includes(HEIKEL_SATZ), `${slug}: Hinweissatz fehlt`);
  }
});

Deno.test("Kapitel Honig nicht heikel: kein Hinweissatz", async () => {
  for (const slug of HONIG.filter((s) => !HEIKEL_HONIG.includes(s))) {
    const html = await lese(`themen/honig/${slug}/index.html`);
    assert(!html.includes(HEIKEL_SATZ), `${slug}: Hinweissatz unerwartet`);
  }
});
