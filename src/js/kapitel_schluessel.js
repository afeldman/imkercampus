/**
 * Normalisiert einen Seitenpfad zum Kapitel-Schlüssel im Fortschritt:
 * `index.html` entfällt, am Ende steht ein Schrägstrich. Gleiche Form wie
 * die `data-kapitel`-URLs der Fortschrittsseite.
 *
 * @param {string} pfad z. B. `location.pathname`
 * @returns {string}
 */
export function kapitelSchluessel(pfad) {
  let schluessel = pfad.replace(/index\.html$/, "");
  if (!schluessel.endsWith("/")) schluessel += "/";
  return schluessel;
}
