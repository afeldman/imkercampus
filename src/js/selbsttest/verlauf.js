/**
 * Quiz-Verlauf einer Seite. Das erste Ergebnis je Frage zählt. Der Verlauf
 * ist abgeschlossen, sobald für jede Frage ein Ergebnis vorliegt.
 *
 * @typedef {"richtig" | "falsch" | "leer"} Status
 * @typedef {{ gesamt: number, ergebnisse: Map<number, Status> }} Verlauf
 */

/**
 * @param {number} gesamt Anzahl der Fragen
 * @returns {Verlauf}
 */
export function erzeugeVerlauf(gesamt) {
  return { gesamt, ergebnisse: new Map() };
}

/**
 * Bucht das Ergebnis einer Frage. Leere Antworten und Wiederholungen werden
 * nicht gebucht. `abgeschlossen` ist nur beim Buchen der letzten Frage true.
 *
 * @param {Verlauf} verlauf
 * @param {number} index Frage-Index
 * @param {Status} status
 * @returns {{ neu: boolean, abgeschlossen: boolean }}
 */
export function verbucheErgebnis(verlauf, index, status) {
  if (status === "leer" || verlauf.ergebnisse.has(index)) {
    return { neu: false, abgeschlossen: false };
  }
  verlauf.ergebnisse.set(index, status);
  return {
    neu: true,
    abgeschlossen: verlauf.ergebnisse.size === verlauf.gesamt,
  };
}

/**
 * @param {Verlauf} verlauf
 * @returns {number} Anzahl der Fragen mit richtigem erstem Ergebnis
 */
export function zaehleRichtig(verlauf) {
  return [...verlauf.ergebnisse.values()].filter((s) => s === "richtig")
    .length;
}
