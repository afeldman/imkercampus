import { kursDaten } from "../../lib/kurse/kurs_daten.ts";

const KURSE = [
  { slug: "bienen-entdecken", titel: "Bienen entdecken", farbe: "#5B7A2E" },
  { slug: "honig", titel: "Honig", farbe: "#6B4A12" },
];

Deno.test("kursDaten: findet Kurs nach slug", () => {
  if (kursDaten(KURSE, "honig")?.farbe !== "#6B4A12") {
    throw new Error("Honig nicht gefunden");
  }
});

Deno.test("kursDaten: unbekannter oder fehlender slug liefert undefined", () => {
  if (kursDaten(KURSE, "gibt-es-nicht") !== undefined) {
    throw new Error("unbekannter slug lieferte Daten");
  }
  if (kursDaten(KURSE, undefined) !== undefined) {
    throw new Error("undefined slug lieferte Daten");
  }
});
