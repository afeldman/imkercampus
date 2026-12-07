/**
 * Text für den gespeicherten Stand eines Kapitels. Fehlende oder kaputte
 * Einträge (kein Objekt, keine ganzen Zahlen, richtig > gesamt) ergeben null.
 *
 * @param {unknown} eintrag
 * @returns {string | null}
 */
export function formatiereStand(eintrag) {
  if (typeof eintrag !== "object" || eintrag === null) return null;
  const { richtig, gesamt } = /** @type {Record<string, unknown>} */ (eintrag);
  if (!Number.isInteger(richtig) || !Number.isInteger(gesamt)) return null;
  if (richtig < 0 || gesamt < 0 || richtig > gesamt) return null;
  return `erledigt · ${richtig} von ${gesamt} richtig`;
}
