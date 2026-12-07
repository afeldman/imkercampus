/**
 * Selbsttest-Oberfläche. Ohne JavaScript bleiben Fragen und Lösungen lesbar;
 * mit JavaScript gibt es je Frage „Antwort prüfen“ und eine Rückmeldung.
 */
import { erzeugeFortschritt } from "../fortschritt.js";
import { kapitelSchluessel } from "../kapitel_schluessel.js";
import { bewerte } from "./bewertung.js";
import { baueBedienung, liesErklaerung, liesFrage } from "./frage.js";
import { abschlussText, rueckmeldungText } from "./rueckmeldung.js";
import { erzeugeVerlauf, verbucheErgebnis, zaehleRichtig } from "./verlauf.js";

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

  const verlauf = erzeugeVerlauf(fragen.length);

  const abschliessen = () => {
    const richtig = zaehleRichtig(verlauf);
    fortschritt.merke(
      kapitelSchluessel(location.pathname),
      richtig,
      fragen.length,
    );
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
      if (verbucheErgebnis(verlauf, index, status).abgeschlossen) {
        abschliessen();
      }
    });
  });
}

starte();
