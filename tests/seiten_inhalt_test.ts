import { parse } from "lume/deps/yaml.ts";
import { assert, readSite } from "./helpers.ts";
import {
  type GlossarEintrag,
  sortiereGlossar,
} from "../lib/glossar/sortiere.ts";

const GLOSSAR_DATEI = "src/_data/glossar.yml";

const KURSE = [
  "bienen-entdecken",
  "bienenweide",
  "imkern-lernen",
  "bienengesundheit",
  "honig",
];

const TITEL = [
  "Bienen entdecken",
  "Bienenweide",
  "Imkern lernen",
  "Bienengesundheit",
  "Honig",
];

/** Erwartete Glossar-Ids: aus `glossar.yml`, sortiert und mit Slug versehen. */
async function erwarteteGlossarIds(): Promise<string[]> {
  const roh = parse(await Deno.readTextFile(GLOSSAR_DATEI)) as GlossarEintrag[];
  return sortiereGlossar(roh).map((e) => e.slug);
}

Deno.test("Glossar: Einträge alphabetisch mit id", async () => {
  const html = await readSite("glossar/index.html");
  const ids = [...html.matchAll(/<dt id="([^"]+)"/g)].map((m) => m[1]);
  const erwartet = await erwarteteGlossarIds();
  assert(
    JSON.stringify(ids) === JSON.stringify(erwartet),
    `Reihenfolge falsch: ${ids.join(", ")}`,
  );
});

Deno.test("Lehrkräfte: Zielgruppe Klasse 3/4 Sachunterricht", async () => {
  const html = await readSite("lehrkraefte/index.html");
  assert(html.includes("Sachunterricht"), "Sachunterricht fehlt");
  assert(html.includes("Klasse 3"), "Klasse 3 fehlt");
});

Deno.test("Lehrkräfte: je Thema Materialbereich mit Leertext", async () => {
  const html = await readSite("lehrkraefte/index.html");
  const leer = html.split("Material für dieses Thema folgt.").length - 1;
  // bienen-entdecken hat Material, die anderen vier noch nicht.
  assert(
    leer === KURSE.length - 1,
    `erwartet ${KURSE.length - 1}, gefunden ${leer}`,
  );
  for (const titel of TITEL) {
    assert(html.includes(titel), `Kurs ${titel} fehlt`);
  }
});

Deno.test("Fortschritt: listet alle Kapitel mit data-kapitel", async () => {
  const html = await readSite("fortschritt/index.html");
  for (
    const url of [
      "/themen/bienen-entdecken/00-test-fixture/",
      "/themen/bienen-entdecken/01-test-fixture-selbsttest/",
    ]
  ) {
    assert(html.includes(`data-kapitel="${url}"`), `${url} fehlt`);
    assert(
      html.includes(`href="${url}"`),
      `${url} nicht verlinkt`,
    );
  }
});

Deno.test("Fortschritt: Hinweis-Satz und Ansichtsskript", async () => {
  const html = await readSite("fortschritt/index.html");
  assert(
    html.includes("Dein Fortschritt wird nur in diesem Browser gespeichert."),
    "Speicher-Hinweis fehlt",
  );
  assert(
    html.includes('<script type="module" src="/js/fortschritt_ansicht.js">'),
    "Ansichtsskript fehlt",
  );
});

Deno.test("Fortschritt: Löschen-Knopf ohne JS versteckt", async () => {
  const html = await readSite("fortschritt/index.html");
  const knopf = html.match(/<button[^>]*id="fortschritt-loeschen"[^>]*>/)?.[0];
  assert(knopf !== undefined, "Löschen-Knopf fehlt");
  assert(knopf.includes(" hidden"), "Löschen-Knopf nicht versteckt");
  assert(html.includes("Fortschritt löschen"), "Beschriftung fehlt");
});
