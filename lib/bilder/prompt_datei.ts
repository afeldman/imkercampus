/** Prompt-Datei für ein Bild: `bilder/prompts/<datei-ohne-endung>.md`. */
export function promptPfad(datei: string): string {
  const ohneEndung = datei.replace(/\.[^.]+$/, "");
  return `bilder/prompts/${ohneEndung}.md`;
}

/** Text unter der Überschrift `## Alt-Text`, bis zur nächsten Überschrift. */
export function altTextAus(markdown: string): string | undefined {
  const m = markdown.match(/^## Alt-Text\s*\n([\s\S]*?)(?=\n## |$)/m);
  return m?.[1].trim();
}
