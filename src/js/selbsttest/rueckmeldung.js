/**
 * Texte für Rückmeldungen im Selbsttest.
 *
 * @param {"richtig" | "falsch" | "leer"} status
 * @param {string} erklaerung
 * @returns {string}
 */
export function rueckmeldungText(status, erklaerung) {
  if (status === "leer") return "Wähle mindestens eine Antwort.";
  const kopf = status === "richtig" ? "Richtig." : "Noch nicht ganz.";
  return `${kopf} ${erklaerung}`;
}

/**
 * @param {number} richtig
 * @param {number} gesamt
 * @returns {string}
 */
export function abschlussText(richtig, gesamt) {
  return `Du hast ${richtig} von ${gesamt} Fragen richtig beantwortet.`;
}
