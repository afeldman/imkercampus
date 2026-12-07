/**
 * Bewertung einer Antwort auf eine Selbsttest-Frage.
 *
 * @typedef {{ typ: string, richtig: number[] }} Frage
 * @typedef {"richtig" | "falsch" | "leer"} Status
 */

/**
 * Vergleicht die gewählten Antworten mit den richtigen. Doppelte Einträge
 * zählen einmal (Mengenvergleich).
 *
 * @param {Frage} frage
 * @param {number[]} auswahl
 * @returns {{ status: Status }}
 */
export function bewerte(frage, auswahl) {
  const gewaehlt = new Set(auswahl);
  if (gewaehlt.size === 0) {
    return { status: "leer" };
  }
  const richtig = new Set(frage.richtig);
  const stimmt = gewaehlt.size === richtig.size &&
    [...richtig].every((index) => gewaehlt.has(index));
  return { status: stimmt ? "richtig" : "falsch" };
}
