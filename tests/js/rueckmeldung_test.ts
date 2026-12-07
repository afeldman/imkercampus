import {
  abschlussText,
  rueckmeldungText,
} from "../../src/js/selbsttest/rueckmeldung.js";

function pruefe(erwartet: string, ist: string): void {
  if (erwartet !== ist) throw new Error(`erwartet „${erwartet}“, ist „${ist}“`);
}

Deno.test("Rückmeldung: richtig mit Erklärung", () => {
  pruefe("Richtig. Weil so.", rueckmeldungText("richtig", "Weil so."));
});

Deno.test("Rückmeldung: falsch mit Erklärung", () => {
  pruefe("Noch nicht ganz. Weil so.", rueckmeldungText("falsch", "Weil so."));
});

Deno.test("Rückmeldung: leer bittet um Auswahl", () => {
  pruefe("Wähle mindestens eine Antwort.", rueckmeldungText("leer", ""));
});

Deno.test("Abschluss: Satz ohne Punktestand-Pathos", () => {
  pruefe(
    "Du hast 1 von 2 Fragen richtig beantwortet.",
    abschlussText(1, 2),
  );
});
