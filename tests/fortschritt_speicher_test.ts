import { assert, readSite } from "./helpers.ts";

const SEITE = "fortschritt/index.html";

Deno.test("Fortschritt: Hinweis bei unbrauchbarem Speicher ist zunächst versteckt", async () => {
  const html = await readSite(SEITE);
  assert(
    html.includes(
      '<p id="fortschritt-kein-speicher" hidden>Dieser Browser speichert keinen Fortschritt.</p>',
    ),
    "versteckter Speicher-Hinweis fehlt",
  );
});

Deno.test("Fortschritt: Ansichtsskript prüft den Speicher", async () => {
  const js = await Deno.readTextFile("src/js/fortschritt_ansicht.js");
  assert(js.includes("istSpeicherNutzbar"), "Speicherprüfung fehlt im Skript");
  assert(
    js.includes("fortschritt-kein-speicher"),
    "Hinweis wird nicht eingeblendet",
  );
});

Deno.test("Selbsttest-Skript: Erklärung aus Lösungsblock, Verlauf aus verlauf.js", async () => {
  const js = await Deno.readTextFile("src/js/selbsttest/ui.js");
  assert(js.includes("verlauf.js"), "verlauf.js nicht eingebunden");
  assert(
    js.includes("kapitelSchluessel(location.pathname)"),
    "Schlüssel nicht normalisiert",
  );
  assert(!js.includes("dataset.erklaerung"), "data-erklaerung noch gelesen");
});
