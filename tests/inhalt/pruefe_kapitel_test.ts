import { pruefeKapitel } from "../../lib/inhalt/pruefe_kapitel.ts";

function assert(
  bedingung: unknown,
  meldung = "Assertion fehlgeschlagen",
): void {
  if (!bedingung) throw new Error(meldung);
}

function assertEquals(ist: unknown, soll: unknown): void {
  const a = JSON.stringify(ist);
  const b = JSON.stringify(soll);
  if (a !== b) throw new Error(`erwartet ${b}, erhalten ${a}`);
}

const PFAD = "themen/bienen-entdecken/test.md";

const gueltig: Record<string, unknown> = {
  title: "Was ist eine Biene?",
  kurs: "bienen-entdecken",
  reihenfolge: 1,
  zielgruppe: ["Neugierige"],
  status: "entwurf-ki",
  quellen: [{ titel: "Quelle", url: "https://example.org" }],
  heikel: false,
  content: "Bienen sammeln Nektar und Pollen.",
};

/** Kapitel mit einer Frage im Selbsttest. */
function mitFrage(frage: Record<string, unknown>): Record<string, unknown> {
  return {
    ...gueltig,
    selbsttest: [{
      frage: "Wie viele Beine hat eine Biene?",
      typ: "einfach",
      optionen: ["4", "6", "8"],
      richtig: [1],
      erklaerung: "Sechs.",
      ...frage,
    }],
  };
}

function fehlerEnthaelt(
  ergebnis: { fehler: string[] },
  text: string,
): boolean {
  return ergebnis.fehler.some((m) => m.includes(text));
}

Deno.test("gültiges Kapitel ist fehlerfrei", () => {
  const ergebnis = pruefeKapitel(gueltig, PFAD);
  assertEquals(ergebnis, { fehler: [], warnungen: [] });
});

Deno.test("fehlender title wird gemeldet", () => {
  const { title: _, ...ohneTitel } = gueltig;
  const ergebnis = pruefeKapitel(ohneTitel, PFAD);
  assert(fehlerEnthaelt(ergebnis, "title fehlt"));
});

Deno.test("unbekannter kurs wird gemeldet", () => {
  const ergebnis = pruefeKapitel({ ...gueltig, kurs: "xyz" }, PFAD);
  assert(fehlerEnthaelt(ergebnis, "kurs unbekannt: xyz"));
});

Deno.test("geprueft ohne geprueft_von wird gemeldet", () => {
  const ergebnis = pruefeKapitel(
    { ...gueltig, status: "geprueft", geprueft_am: "2026-12-07" },
    PFAD,
  );
  assert(fehlerEnthaelt(ergebnis, "geprueft_von fehlt"));
});

Deno.test("fehlende quellen sind nur eine Warnung", () => {
  const { quellen: _, ...ohneQuellen } = gueltig;
  const ergebnis = pruefeKapitel(ohneQuellen, PFAD);
  assertEquals(ergebnis.fehler, []);
  assert(ergebnis.warnungen.some((w) => w.includes("keine Quellen")));
});

Deno.test("einfache Frage mit zwei richtigen Antworten wird gemeldet", () => {
  const ergebnis = pruefeKapitel(mitFrage({ richtig: [0, 1] }), PFAD);
  assert(
    fehlerEnthaelt(ergebnis, "einfach braucht genau eine richtige Antwort"),
  );
});

Deno.test("richtige Antwort außerhalb der Optionen wird gemeldet", () => {
  const ergebnis = pruefeKapitel(mitFrage({ richtig: [5] }), PFAD);
  assert(fehlerEnthaelt(ergebnis, "richtig außerhalb der Optionen"));
});

Deno.test("heikles Kapitel mit Mengenangabe wird gemeldet", () => {
  const ergebnis = pruefeKapitel(
    {
      ...gueltig,
      heikel: true,
      status: "entwurf-ki",
      content: "Gib 60 ml Lösung in den Stock.",
    },
    PFAD,
  );
  assert(fehlerEnthaelt(ergebnis, "heikles Kapitel enthält Mengenangabe"));
});

Deno.test("jede Meldung beginnt mit dem Pfad", () => {
  const ergebnis = pruefeKapitel(
    { kurs: "xyz", status: "geprueft", heikel: true, content: "5 mg" },
    PFAD,
  );
  const alle = [...ergebnis.fehler, ...ergebnis.warnungen];
  assert(alle.length > 0);
  for (const meldung of alle) {
    assert(meldung.startsWith(PFAD + ": "), meldung);
  }
});

Deno.test("Quelle ohne http(s)-Schema wird als Fehler gemeldet", () => {
  const data = {
    ...gueltig,
    quellen: [{ titel: "Quelle", url: "www.example.org" }],
  };
  const { fehler } = pruefeKapitel(data, PFAD);
  assert(
    fehler.some((m) =>
      m.includes("quellen[0]: url muss mit https:// oder http:// beginnen")
    ),
    `kein Fehler für fehlendes Schema: ${JSON.stringify(fehler)}`,
  );
});

Deno.test("Quelle mit https-Schema ist gültig", () => {
  const { fehler } = pruefeKapitel(gueltig, PFAD);
  assertEquals(fehler, []);
});
