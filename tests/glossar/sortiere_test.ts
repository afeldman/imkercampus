import { slugify } from "../../lib/glossar/slug.ts";
import { sortiereGlossar } from "../../lib/glossar/sortiere.ts";

function pruefe(erwartet: unknown, ist: unknown): void {
  const e = JSON.stringify(erwartet);
  const i = JSON.stringify(ist);
  if (e !== i) throw new Error(`erwartet ${e}, ist ${i}`);
}

Deno.test("slugify: Umlaute und ß", () => {
  pruefe("koenigin", slugify("Königin"));
  pruefe("aerger-ueber-strasse", slugify("Ärger über Straße"));
  pruefe("oel", slugify("Öl"));
});

Deno.test("slugify: Nicht-Alnum wird zu Bindestrich, keine Randstriche", () => {
  pruefe("waerme-ruhe", slugify("Wärme & Ruhe!"));
});

Deno.test("sortiereGlossar: deutsche Sortierung mit Umlaut", () => {
  const sortiert = sortiereGlossar([
    { begriff: "Königin", erklaerung: "a" },
    { begriff: "Honig", erklaerung: "b" },
    { begriff: "Ökologie", erklaerung: "c" },
    { begriff: "Drohn", erklaerung: "d" },
  ]);
  pruefe(
    ["Drohn", "Honig", "Königin", "Ökologie"],
    sortiert.map((e) => e.begriff),
  );
});

Deno.test("sortiereGlossar: Eintrag behält Felder und bekommt slug", () => {
  const [eintrag] = sortiereGlossar([
    { begriff: "Königin", erklaerung: "Eierlegerin", kapitel: "/x/" },
  ]);
  pruefe(
    {
      begriff: "Königin",
      erklaerung: "Eierlegerin",
      kapitel: "/x/",
      slug: "koenigin",
    },
    eintrag,
  );
});

Deno.test("sortiereGlossar: Eingabe wird nicht verändert", () => {
  const eingabe = [
    { begriff: "Wabe", erklaerung: "a" },
    { begriff: "Drohn", erklaerung: "b" },
  ];
  sortiereGlossar(eingabe);
  pruefe(["Wabe", "Drohn"], eingabe.map((e) => e.begriff));
});
