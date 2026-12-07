/**
 * Selbsttest-Oberfläche. Ohne JavaScript bleiben Fragen und Lösungen lesbar;
 * mit JavaScript gibt es je Frage „Antwort prüfen“ und eine Rückmeldung.
 */
import { erzeugeFortschritt } from "../fortschritt.js";
import { bewerte } from "./bewertung.js";
import { baueBedienung, liesErklaerung, liesFrage } from "./frage.js";
import { abschlussText, rueckmeldungText } from "./rueckmeldung.js";

/** @returns {Storage | null} `null`, wenn localStorage fehlt oder wirft. */
function holeSpeicher() {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}

export function starte() {
  const abschnitt = document.querySelector("#selbsttest");
  const fragen = [...document.querySelectorAll("fieldset[data-frage]")];
  if (!abschnitt || fragen.length === 0) return;

  document.documentElement.classList.add("js");
  const fortschritt = erzeugeFortschritt(holeSpeicher());
  const abschluss = document.createElement("p");
  abschluss.className = "selbsttest__abschluss";
  abschluss.setAttribute("aria-live", "polite");
  abschnitt.append(abschluss);

  /** Erstes Ergebnis je Frage (Index → Status). */
  const ergebnisse = new Map();

  const abschliessen = () => {
    const richtig = [...ergebnisse.values()].filter((s) => s === "richtig")
      .length;
    fortschritt.merke(location.pathname, richtig, fragen.length);
    abschluss.textContent = abschlussText(richtig, fragen.length);
  };

  fragen.forEach((fieldset, index) => {
    const bedienung = baueBedienung(fieldset);
    bedienung.knopf.addEventListener("click", () => {
      const { frage, auswahl } = liesFrage(fieldset);
      const { status } = bewerte(frage, auswahl);
      if (status === "leer") {
        bedienung.zeige("leer", rueckmeldungText("leer", ""));
        return;
      }
      bedienung.zeige(
        status,
        rueckmeldungText(status, liesErklaerung(fieldset)),
      );
      bedienung.oeffne();
      if (ergebnisse.has(index)) return;
      ergebnisse.set(index, status);
      if (ergebnisse.size === fragen.length) abschliessen();
    });
  });
}

starte();
