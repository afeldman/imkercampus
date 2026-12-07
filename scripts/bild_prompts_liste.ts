import { sammleBilder } from "../lib/bilder/sammle_bilder.ts";

/** Listet alle Kapitelbilder, die noch nicht unter `src/bilder/` liegen. */
const bilder = await sammleBilder();
const offen: string[] = [];
for (const bild of bilder) {
  try {
    await Deno.stat(`src/bilder/${bild.datei}`);
  } catch {
    offen.push(bild.datei);
  }
}

console.log(`Offen: ${offen.length} von ${bilder.length} Bildern`);
for (const datei of offen) console.log(`  ${datei}`);
