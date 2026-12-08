import { pruefeKapitel } from "../../lib/inhalt/pruefe_kapitel.ts";

const PFAD = "themen/bienengesundheit/heikel.md";
const MELDUNG = "heikles Kapitel enthält Mengenangabe";

function assert(
  bedingung: unknown,
  meldung = "Assertion fehlgeschlagen",
): void {
  if (!bedingung) throw new Error(meldung);
}

function heikel(
  content: string,
  extra: Record<string, unknown> = {},
): Record<string, unknown> {
  return {
    title: "Heikel",
    kurs: "bienengesundheit",
    reihenfolge: 1,
    zielgruppe: ["Imker"],
    status: "entwurf-ki",
    heikel: true,
    quellen: [{ titel: "Amt", url: "https://example.org" }],
    content,
    ...extra,
  };
}

function meldet(data: Record<string, unknown>): boolean {
  return pruefeKapitel(data, PFAD).fehler.some((m) => m.includes(MELDUNG));
}

const POSITIV = [
  "5%",
  "5 %",
  "3 Tagen",
  "3 Tage",
  "1 Tag",
  "2 Wochen",
  "10 Prozent",
  "24 Stunden",
  "15 ml",
  "15 ML",
  "2,5 g",
  "1 kg",
  "1 l",
  "50 µl",
  "0.5 mg",
  "1:10",
  "35 °C",
  "35°C",
  "10 Grad",
  "3 Tropfen",
];

for (const menge of POSITIV) {
  Deno.test(`Mengenangabe „${menge}“ wird erkannt`, () => {
    assert(meldet(heikel(`Gib ${menge} dazu.`)), menge);
  });
}

const NEGATIV = [
  "Kapitel 3",
  "im Jahr 2024",
  "3 Bienen",
  "ein Grad Unterschied",
];

for (const text of NEGATIV) {
  Deno.test(`„${text}“ ist keine Mengenangabe`, () => {
    assert(!meldet(heikel(`Siehe ${text}.`)), text);
  });
}

Deno.test("Mengenangabe im Selbsttest-Text wird erkannt", () => {
  const data = heikel("Ohne Zahlen.", {
    selbsttest: [{
      frage: "Was tun?",
      typ: "einfach",
      optionen: ["Nichts", "Gib 2 ml"],
      richtig: [0],
      erklaerung: "Keine Menge nötig.",
    }],
  });
  assert(meldet(data));
});

Deno.test("Mengenangabe in der Erklärung wird erkannt", () => {
  const data = heikel("Ohne Zahlen.", {
    selbsttest: [{
      frage: "Was tun?",
      typ: "einfach",
      optionen: ["Ja", "Nein"],
      richtig: [0],
      erklaerung: "Etwa 3 Tage warten.",
    }],
  });
  assert(meldet(data));
});

Deno.test("geprueftes heikles Kapitel mit Menge ist erlaubt", () => {
  const data = heikel("Gib 60 ml dazu.", {
    status: "geprueft",
    geprueft_von: "Anton",
    geprueft_am: "2026-12-07",
  });
  assert(!meldet(data));
});

Deno.test("heikles Kapitel ohne Zahlen ist fehlerfrei", () => {
  assert(!meldet(heikel("Nur Verweis auf die amtliche Quelle.")));
});

Deno.test("Mengenangabe im Frage-Text wird erkannt", () => {
  const data = heikel("Ohne Zahlen.", {
    selbsttest: [{
      frage: "Wie lange 2 Tage warten?",
      typ: "einfach",
      optionen: ["Ja", "Nein"],
      richtig: [0],
      erklaerung: "Siehe Quelle.",
    }],
  });
  assert(meldet(data));
});
