import {
  erzeugeVerlauf,
  verbucheErgebnis,
  zaehleRichtig,
} from "../../src/js/selbsttest/verlauf.js";

function pruefe(ist: unknown, soll: unknown): void {
  const a = JSON.stringify(ist);
  const b = JSON.stringify(soll);
  if (a !== b) throw new Error(`erwartet ${b}, ist ${a}`);
}

Deno.test("Verlauf: erstes Ergebnis je Frage zählt", () => {
  const v = erzeugeVerlauf(2);
  verbucheErgebnis(v, 0, "richtig");
  const zweites = verbucheErgebnis(v, 0, "falsch");
  pruefe(zweites, { neu: false, abgeschlossen: false });
  pruefe(zaehleRichtig(v), 1);
});

Deno.test("Verlauf: abgeschlossen erst mit dem letzten neuen Ergebnis", () => {
  const v = erzeugeVerlauf(2);
  pruefe(verbucheErgebnis(v, 0, "falsch").abgeschlossen, false);
  pruefe(verbucheErgebnis(v, 1, "richtig").abgeschlossen, true);
  pruefe(verbucheErgebnis(v, 1, "falsch").abgeschlossen, false);
});

Deno.test("Verlauf: leer wird nicht gebucht", () => {
  const v = erzeugeVerlauf(1);
  pruefe(verbucheErgebnis(v, 0, "leer"), { neu: false, abgeschlossen: false });
  pruefe(v.ergebnisse.size, 0);
});

Deno.test("Verlauf: zählt nur richtige Antworten", () => {
  const v = erzeugeVerlauf(3);
  verbucheErgebnis(v, 0, "richtig");
  verbucheErgebnis(v, 1, "falsch");
  verbucheErgebnis(v, 2, "richtig");
  pruefe(zaehleRichtig(v), 2);
});
