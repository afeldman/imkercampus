import { formatiereStand } from "../../src/js/fortschritt_format.js";

function pruefe(erwartet: unknown, ist: unknown): void {
  const e = JSON.stringify(erwartet);
  const i = JSON.stringify(ist);
  if (e !== i) throw new Error(`erwartet ${e}, ist ${i}`);
}

Deno.test("formatiereStand: gültiger Eintrag", () => {
  pruefe(
    "erledigt · 3 von 4 richtig",
    formatiereStand({ erledigt: true, richtig: 3, gesamt: 4 }),
  );
});

Deno.test("formatiereStand: fehlende oder falsche Werte liefern null", () => {
  const kaputt = [
    undefined,
    null,
    "text",
    42,
    {},
    { richtig: 3 },
    { gesamt: 4 },
    { richtig: "3", gesamt: 4 },
    { richtig: NaN, gesamt: 4 },
    { richtig: 1.5, gesamt: 4 },
    { richtig: -1, gesamt: 4 },
    { richtig: 5, gesamt: 4 },
  ];
  for (const eintrag of kaputt) {
    pruefe(null, formatiereStand(eintrag));
  }
});
