/**
 * Fortschrittsseite: zeigt den gespeicherten Stand je Kapitel und bedient
 * den Löschen-Knopf. Ohne JavaScript bleibt die Kapitelliste lesbar; der
 * Knopf ist dann versteckt.
 */
import { erzeugeFortschritt } from "./fortschritt.js";
import { formatiereStand } from "./fortschritt_format.js";
import { istSpeicherNutzbar } from "./speicher.js";

/** @returns {Storage | null} `null`, wenn localStorage fehlt oder wirft. */
function holeSpeicher() {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}

/** @param {Record<string, unknown>} daten */
function zeigeStaende(daten) {
  for (const eintrag of document.querySelectorAll("[data-kapitel]")) {
    const url = eintrag.dataset.kapitel ?? "";
    const stand = Object.hasOwn(daten, url)
      ? formatiereStand(daten[url])
      : null;
    const feld = eintrag.querySelector(".fortschritt__stand");
    if (feld) feld.textContent = stand ?? "";
  }
}

export function starte() {
  const speicher = holeSpeicher();
  const fortschritt = erzeugeFortschritt(speicher);
  zeigeStaende(fortschritt.lies());

  const hinweis = document.querySelector("#fortschritt-kein-speicher");
  if (hinweis && !istSpeicherNutzbar(speicher)) hinweis.hidden = false;

  const knopf = document.querySelector("#fortschritt-loeschen");
  const status = document.querySelector("#fortschritt-status");
  if (!knopf) return;
  knopf.hidden = false;
  knopf.addEventListener("click", () => {
    fortschritt.loesche();
    zeigeStaende({});
    if (status) status.textContent = "Fortschritt gelöscht.";
  });
}

starte();
