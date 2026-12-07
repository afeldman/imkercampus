/**
 * DOM-Anbindung einer Selbsttest-Frage: Auswahl lesen, Bedienelemente einsetzen.
 */

/**
 * @param {HTMLFieldSetElement} fieldset
 * @returns {{ frage: { typ: string, richtig: number[] }, auswahl: number[] }}
 */
export function liesFrage(fieldset) {
  const richtig = (fieldset.dataset.richtig ?? "")
    .split(",")
    .filter((teil) => teil !== "")
    .map(Number);
  const auswahl = [...fieldset.querySelectorAll("input:checked")]
    .map((eingabe) => Number(eingabe.value));
  return { frage: { typ: fieldset.dataset.typ ?? "", richtig }, auswahl };
}

/**
 * Fügt Knopf und Rückmeldung vor der Lösung ein.
 *
 * @param {HTMLFieldSetElement} fieldset
 */
export function baueBedienung(fieldset) {
  const knopf = document.createElement("button");
  knopf.type = "button";
  knopf.className = "frage__pruefen";
  knopf.textContent = "Antwort prüfen";

  const rueckmeldung = document.createElement("p");
  rueckmeldung.className = "rueckmeldung";
  rueckmeldung.setAttribute("aria-live", "polite");

  const loesung = fieldset.querySelector("details.loesung");
  fieldset.insertBefore(knopf, loesung);
  fieldset.insertBefore(rueckmeldung, loesung);

  return {
    knopf,
    /** @param {string} status @param {string} text */
    zeige(status, text) {
      rueckmeldung.dataset.status = status;
      // Erst leeren, dann im nächsten Tick setzen: Screenreader kündigen
      // den Text nur an, wenn sich der Inhalt wirklich ändert.
      rueckmeldung.textContent = "";
      setTimeout(() => {
        rueckmeldung.textContent = text;
      }, 0);
    },
    oeffne() {
      if (!loesung) return;
      loesung.classList.add("loesung--offen");
      loesung.open = true;
    },
  };
}

/**
 * Erklärung aus dem Lösungsblock der Frage (wird serverseitig escaped
 * ausgegeben, hier als Text gelesen).
 *
 * @param {HTMLFieldSetElement} fieldset
 * @returns {string}
 */
export function liesErklaerung(fieldset) {
  return fieldset.querySelector(".loesung__erklaerung")?.textContent ?? "";
}
