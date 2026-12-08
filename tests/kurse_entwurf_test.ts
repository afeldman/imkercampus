import { alleHtmlDateien, assert } from "./helpers.ts";

const BUILD_DIR = "_site";

const HEIKEL_SATZ =
  "Für Mittel, Mengen und Fristen gilt nur die verlinkte amtliche Quelle.";

const IMKERN_LERNEN = [
  "01-was-brauche-ich-zum-anfangen",
  "02-winter",
  "03-auswinterung",
  "04-fruehjahr",
  "05-schwarmzeit",
  "06-tracht-und-ernte",
  "07-spaetsommer-und-einfuetterung",
  "08-einwinterung",
];

const BIENENGESUNDHEIT = [
  "01-gesunde-voelker-erkennen",
  "02-varroa",
  "03-varroa-behandlung",
  "04-faulbrut-und-meldepflicht",
  "05-weitere-krankheiten-und-schaedlinge",
  "06-bestandsbuch-und-tierarzneimittel",
];

const HEIKEL_IMKERN_LERNEN = [
  "01-was-brauche-ich-zum-anfangen",
  "07-spaetsommer-und-einfuetterung",
];

const HEIKEL_BIENENGESUNDHEIT = BIENENGESUNDHEIT.slice(1);

/** Liest eine Seite aus dem Produktions-Build `_site/`. */
async function lese(pfad: string): Promise<string> {
  return await Deno.readTextFile(`${BUILD_DIR}/${pfad}`);
}

/** Kapitel-Slugs eines Kurses in der Reihenfolge ihres ersten Auftretens auf der Kursseite. */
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

async function kapitelSeiten(kurs: string, slugs: string[]): Promise<void> {
  for (const slug of slugs) {
    const html = await lese(`themen/${kurs}/${slug}/index.html`);
    const h1 = html.match(/<h1[\s>]/g)?.length ?? 0;
    assert(h1 === 1, `${slug}: ${h1} h1-Elemente, erwartet 1`);
    assert(html.includes('id="selbsttest"'), `${slug}: Selbsttest fehlt`);
  }
}

Deno.test("Kurs Imkern lernen: 8 Kapitel in fester Reihenfolge", async () => {
  const html = await lese("themen/imkern-lernen/index.html");
  gleich(
    kapitelLinks(html, "imkern-lernen"),
    IMKERN_LERNEN,
    "Imkern-lernen-Kursseite",
  );
});

Deno.test("Kurs Bienengesundheit: 6 Kapitel in fester Reihenfolge", async () => {
  const html = await lese("themen/bienengesundheit/index.html");
  gleich(
    kapitelLinks(html, "bienengesundheit"),
    BIENENGESUNDHEIT,
    "Bienengesundheit-Kursseite",
  );
});

Deno.test("Kapitel Imkern lernen: genau eine h1 und Selbsttest", async () => {
  await kapitelSeiten("imkern-lernen", IMKERN_LERNEN);
});

Deno.test("Kapitel Bienengesundheit: genau eine h1 und Selbsttest", async () => {
  await kapitelSeiten("bienengesundheit", BIENENGESUNDHEIT);
});

Deno.test("Kapitel heikel: Hinweissatz vorhanden, sonst nicht", async () => {
  const heikel = [
    ...HEIKEL_IMKERN_LERNEN.map((s) => ["imkern-lernen", s] as const),
    ...HEIKEL_BIENENGESUNDHEIT.map((s) => ["bienengesundheit", s] as const),
  ];
  for (const [kurs, slug] of heikel) {
    const html = await lese(`themen/${kurs}/${slug}/index.html`);
    assert(html.includes(HEIKEL_SATZ), `${slug}: Hinweissatz fehlt`);
  }
  const nichtHeikel = [
    ...IMKERN_LERNEN.filter((s) => !HEIKEL_IMKERN_LERNEN.includes(s))
      .map((s) => ["imkern-lernen", s] as const),
    ["bienengesundheit", BIENENGESUNDHEIT[0]] as const,
  ];
  for (const [kurs, slug] of nichtHeikel) {
    const html = await lese(`themen/${kurs}/${slug}/index.html`);
    assert(!html.includes(HEIKEL_SATZ), `${slug}: Hinweissatz unerwartet`);
  }
});

Deno.test("Alle Seiten: jeder interne /themen/-Link zeigt auf eine Datei", async () => {
  const seiten = await alleHtmlDateien(BUILD_DIR);
  assert(seiten.length > 0, "keine HTML-Dateien in _site gefunden");
  const kaputt: string[] = [];
  for (const seite of seiten) {
    const html = await Deno.readTextFile(seite);
    for (const m of html.matchAll(/href="(\/kurse\/[^"#?]*)"/g)) {
      const ziel = m[1];
      const datei = ziel.endsWith("/")
        ? `${BUILD_DIR}${ziel}index.html`
        : `${BUILD_DIR}${ziel}`;
      const existiert = await Deno.stat(datei).then(
        (s) => s.isFile,
        () => false,
      );
      if (!existiert) kaputt.push(`${seite}: ${ziel}`);
    }
  }
  assert(
    kaputt.length === 0,
    `kaputte Kurs-Links:\n${kaputt.join("\n")}`,
  );
});
