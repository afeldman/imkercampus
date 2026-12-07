import { mischeFrage } from "../../lib/selbsttest/mischen.ts";

function assert(bedingung: unknown, meldung: string): void {
  if (!bedingung) throw new Error(meldung);
}

const FRAGE = {
  optionen: ["Eins", "Zwei", "Drei", "Vier"],
  richtig: [0, 2],
};

Deno.test("mischen: gleiche Eingabe ergibt gleiche Reihenfolge", () => {
  const a = mischeFrage(FRAGE, "/kurse/x/kapitel/:0");
  const b = mischeFrage(FRAGE, "/kurse/x/kapitel/:0");
  assert(JSON.stringify(a) === JSON.stringify(b), "nicht deterministisch");
});

Deno.test("mischen: Menge der richtigen Texte bleibt gleich", () => {
  const { optionen, richtig } = mischeFrage(FRAGE, "/kurse/x/kapitel/:1");
  const texte = richtig.map((i) => optionen[i].text).sort();
  assert(
    JSON.stringify(texte) === JSON.stringify(["Drei", "Eins"]),
    `richtige Texte falsch: ${texte.join(", ")}`,
  );
  assert(optionen.length === 4, "Optionenzahl verändert");
});

Deno.test("mischen: original ist Permutation der Ursprungsindizes", () => {
  const { optionen } = mischeFrage(FRAGE, "/kurse/x/kapitel/:2");
  const originale = optionen.map((o) => o.original).sort();
  assert(
    JSON.stringify(originale) === JSON.stringify([0, 1, 2, 3]),
    "original keine Permutation",
  );
  for (const o of optionen) {
    assert(
      o.text === FRAGE.optionen[o.original],
      "text passt nicht zu original",
    );
  }
});

Deno.test("mischen: richtig ist aufsteigend und zeigt auf richtige Texte", () => {
  const { richtig } = mischeFrage(FRAGE, "/kurse/y/kapitel/:0");
  assert(
    JSON.stringify(richtig) ===
      JSON.stringify([...richtig].sort((a, b) => a - b)),
    "richtig nicht aufsteigend",
  );
  assert(richtig.length === 2, "falsche Anzahl richtiger Indizes");
});

Deno.test("mischen: Option 0 ist über viele Seeds nicht in >60 % der Fälle richtig", () => {
  const frage = { optionen: ["A", "B", "C"], richtig: [0] };
  let treffer = 0;
  const n = 300;
  for (let i = 0; i < n; i++) {
    const { richtig } = mischeFrage(frage, `/kurse/z/kapitel-${i}/:0`);
    if (richtig.includes(0)) treffer++;
  }
  const anteil = treffer / n;
  assert(anteil <= 0.6, `Option 0 zu oft richtig: ${anteil}`);
  assert(anteil > 0.1, `Mischung wirkt nicht: ${anteil}`);
});

Deno.test("mischen: doppelte Optionstexte bleiben getrennt", () => {
  const frage = { optionen: ["Ja", "Ja", "Nein"], richtig: [1] };
  const { optionen, richtig } = mischeFrage(frage, "/kurse/x/:0");
  const originale = optionen.map((o) => o.original).sort();
  assert(
    JSON.stringify(originale) === JSON.stringify([0, 1, 2]),
    "doppelte Texte verschmelzen",
  );
  assert(richtig.length === 1, "richtige Antwort nicht eindeutig");
  assert(
    optionen[richtig[0]].original === 1,
    "richtige Option zeigt auf falsches Original",
  );
});
