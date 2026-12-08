import { kapitelSchluessel } from "../../src/js/kapitel_schluessel.js";

function pruefe(ist: string, soll: string): void {
  if (ist !== soll) throw new Error(`erwartet „${soll}“, ist „${ist}“`);
}

Deno.test("Kapitel-Schlüssel: index.html wird abgeschnitten", () => {
  pruefe(
    kapitelSchluessel("/themen/honig/01-wie-honig-entsteht/index.html"),
    "/themen/honig/01-wie-honig-entsteht/",
  );
});

Deno.test("Kapitel-Schlüssel: fehlender Schrägstrich wird ergänzt", () => {
  pruefe(
    kapitelSchluessel("/themen/honig/01-wie-honig-entsteht"),
    "/themen/honig/01-wie-honig-entsteht/",
  );
});

Deno.test("Kapitel-Schlüssel: bereits normalisiert bleibt gleich", () => {
  pruefe(
    kapitelSchluessel("/themen/honig/01-wie-honig-entsteht/"),
    "/themen/honig/01-wie-honig-entsteht/",
  );
});

Deno.test("Kapitel-Schlüssel: Startseite bleibt /", () => {
  pruefe(kapitelSchluessel("/index.html"), "/");
  pruefe(kapitelSchluessel("/"), "/");
});
