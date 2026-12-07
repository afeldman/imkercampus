/** Schlüssel nur für den Schreibtest; wird sofort wieder entfernt. */
const PRUEF_SCHLUESSEL = "imkercampus:schreibtest";

/**
 * Prüft mit einem kurzen Schreib- und Löschvorgang, ob localStorage
 * tatsächlich nutzbar ist (privater Modus, volle oder gesperrte Speicher).
 *
 * @param {Storage | null} speicher
 * @returns {boolean}
 */
export function istSpeicherNutzbar(speicher) {
  if (!speicher) return false;
  try {
    speicher.setItem(PRUEF_SCHLUESSEL, "1");
    speicher.removeItem(PRUEF_SCHLUESSEL);
    return true;
  } catch {
    return false;
  }
}
