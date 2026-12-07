import { bewerte } from "../../src/js/selbsttest/bewertung.js";

function pruefe(erwartet: string, ist: string): void {
  if (erwartet !== ist) {
    throw new Error(`erwartet ${erwartet}, ist ${ist}`);
  }
}

const einfach = { typ: "einfach", richtig: [1] };
const mehrfach = { typ: "mehrfach", richtig: [0, 2] };

Deno.test("einfach: richtige Antwort ist richtig", () => {
  pruefe("richtig", bewerte(einfach, [1]).status);
});

Deno.test("einfach: falsche Antwort ist falsch", () => {
  pruefe("falsch", bewerte(einfach, [0]).status);
});

Deno.test("einfach: keine Auswahl ist leer", () => {
  pruefe("leer", bewerte(einfach, []).status);
});

Deno.test("mehrfach: Auswahl in anderer Reihenfolge ist richtig", () => {
  pruefe("richtig", bewerte(mehrfach, [2, 0]).status);
});

Deno.test("mehrfach: nur ein Teil der Antworten ist falsch", () => {
  pruefe("falsch", bewerte(mehrfach, [0]).status);
});

Deno.test("mehrfach: zu viele Antworten sind falsch", () => {
  pruefe("falsch", bewerte(mehrfach, [0, 1, 2]).status);
});

Deno.test("mehrfach: keine Auswahl ist leer", () => {
  pruefe("leer", bewerte(mehrfach, []).status);
});

Deno.test("mehrfach: Duplikate zählen einmal", () => {
  pruefe("richtig", bewerte(mehrfach, [0, 0, 2]).status);
});
