/**
 * Fortschritt pro Kapitel in localStorage. Speicherfehler werden verschluckt:
 * Dann bleibt der Fortschritt leer, die Seite funktioniert trotzdem.
 *
 * @typedef {{ erledigt: boolean, richtig: number, gesamt: number }} Eintrag
 * @typedef {Record<string, Eintrag>} Fortschritt
 */

const SCHLUESSEL = "imkercampus:fortschritt";

/**
 * @param {unknown} wert
 * @returns {wert is Fortschritt}
 */
function istObjekt(wert) {
  return typeof wert === "object" && wert !== null && !Array.isArray(wert);
}

/**
 * @param {Storage | null} speicher
 */
export function erzeugeFortschritt(speicher) {
  /** @returns {Fortschritt} */
  function lies() {
    try {
      const roh = speicher?.getItem(SCHLUESSEL);
      if (!roh) return {};
      const wert = JSON.parse(roh);
      return istObjekt(wert) ? wert : {};
    } catch {
      return {};
    }
  }

  /** @param {Fortschritt} daten */
  function schreibe(daten) {
    try {
      speicher?.setItem(SCHLUESSEL, JSON.stringify(daten));
    } catch {
      // Speicher nicht verfügbar oder voll: Fortschritt entfällt still.
    }
  }

  return {
    lies,

    /**
     * @param {string} kapitelId URL-Pfad des Kapitels
     * @param {number} richtig
     * @param {number} gesamt
     */
    merke(kapitelId, richtig, gesamt) {
      const daten = lies();
      daten[kapitelId] = { erledigt: true, richtig, gesamt };
      schreibe(daten);
    },

    loesche() {
      try {
        speicher?.removeItem(SCHLUESSEL);
      } catch {
        // Nicht verfügbarer Speicher: nichts zu löschen.
      }
    },
  };
}
