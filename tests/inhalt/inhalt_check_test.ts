import {
  inhaltCheck,
  sollGeprueftWerden,
} from "../../lib/plugins/inhalt_check.ts";

function assert(
  bedingung: unknown,
  meldung = "Assertion fehlgeschlagen",
): void {
  if (!bedingung) throw new Error(meldung);
}

const GUELTIG = {
  title: "Was ist eine Biene?",
  kurs: "bienen-entdecken",
  reihenfolge: 1,
  zielgruppe: ["Neugierige"],
  status: "entwurf-ki",
  quellen: [{ titel: "Quelle", url: "https://example.org" }],
};

Deno.test("sollGeprueftWerden: /themen/ ohne kurs wird geprüft", () => {
  const { kurs: _, ...ohneKurs } = GUELTIG;
  assert(sollGeprueftWerden("/themen/bienen-entdecken/01-x", ohneKurs));
});

Deno.test("sollGeprueftWerden: /index ohne kurs wird nicht geprüft", () => {
  const { kurs: _, ...ohneKurs } = GUELTIG;
  assert(!sollGeprueftWerden("/index", ohneKurs));
});

Deno.test("sollGeprueftWerden: andere Seite mit kurs wird geprüft", () => {
  assert(sollGeprueftWerden("/anderes/seite", GUELTIG));
});

/** Fake-Site: fängt die von `preprocess` registrierte Funktion ab. */
function fangePreprocess(): (pages: never[]) => void {
  let captured: ((pages: never[]) => void) | undefined;
  const site = {
    preprocess(_exts: string[], fn: (pages: never[]) => void) {
      captured = fn;
      return site;
    },
  };
  inhaltCheck()(site as never);
  return captured!;
}

function seite(path: string, data: Record<string, unknown>): never {
  return { src: { path, ext: ".md" }, data, content: "" } as never;
}

Deno.test("inhaltCheck: Kurs-Seite ohne kurs wirft mit „kurs fehlt“", () => {
  const verarbeite = fangePreprocess();
  const { kurs: _, ...ohneKurs } = GUELTIG;
  let meldung = "";
  try {
    verarbeite([seite("/themen/bienen-entdecken/01-x", ohneKurs)]);
  } catch (e) {
    meldung = e instanceof Error ? e.message : String(e);
  }
  assert(meldung.includes("kurs fehlt"), `Meldung: ${meldung}`);
});

Deno.test("inhaltCheck: gültige Seite wirft nicht", () => {
  const verarbeite = fangePreprocess();
  verarbeite([seite("/anderes/seite", GUELTIG)]);
});

Deno.test("inhaltCheck: fehlende Quellen werfen nicht (nur Warnung)", () => {
  const verarbeite = fangePreprocess();
  const { quellen: _, ...ohneQuellen } = GUELTIG;
  verarbeite([seite("/anderes/seite", ohneQuellen)]);
});
