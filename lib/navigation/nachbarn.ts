/** Eine Seite im Kurs, mindestens mit URL und Titel. */
export interface KursSeite {
  url: string;
  title: string;
}

export interface Nachbarn {
  vorher?: KursSeite;
  nachher?: KursSeite;
}

/**
 * Liefert die Nachbarseiten der Seite mit `url` in der übergebenen,
 * bereits sortierten Liste. Unbekannte URL oder Randseite: fehlende Felder.
 */
export function nachbarn(seiten: KursSeite[], url: string): Nachbarn {
  const index = seiten.findIndex((s) => s.url === url);
  if (index < 0) return {};
  return { vorher: seiten[index - 1], nachher: seiten[index + 1] };
}
