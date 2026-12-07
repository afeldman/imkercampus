/**
 * Mulberry32: kleiner, deterministischer Zufallsgenerator. Liefert Werte
 * in [0, 1). Gleicher Samen, gleiche Folge.
 */
export function mulberry32(samen: number): () => number {
  let zustand = samen >>> 0;
  return () => {
    zustand = (zustand + 0x6d2b79f5) >>> 0;
    let t = zustand;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
