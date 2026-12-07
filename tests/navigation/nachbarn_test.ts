import { nachbarn } from "../../lib/navigation/nachbarn.ts";

const SEITEN = [
  { url: "/a/", title: "A" },
  { url: "/b/", title: "B" },
  { url: "/c/", title: "C" },
];

Deno.test("nachbarn: mittlere Seite hat Vorher und Nachher", () => {
  const n = nachbarn(SEITEN, "/b/");
  if (n.vorher?.url !== "/a/" || n.nachher?.url !== "/c/") {
    throw new Error(JSON.stringify(n));
  }
});

Deno.test("nachbarn: erste Seite hat kein Vorher", () => {
  const n = nachbarn(SEITEN, "/a/");
  if (n.vorher !== undefined || n.nachher?.url !== "/b/") {
    throw new Error(JSON.stringify(n));
  }
});

Deno.test("nachbarn: letzte Seite hat kein Nachher", () => {
  const n = nachbarn(SEITEN, "/c/");
  if (n.nachher !== undefined || n.vorher?.url !== "/b/") {
    throw new Error(JSON.stringify(n));
  }
});

Deno.test("nachbarn: unbekannte URL liefert nichts", () => {
  const n = nachbarn(SEITEN, "/x/");
  if (n.vorher !== undefined || n.nachher !== undefined) {
    throw new Error(JSON.stringify(n));
  }
});
