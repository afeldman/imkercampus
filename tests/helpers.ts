const SITE_DIR = "_site_test";

/** Liest eine generierte Seite aus `_site_test/`. Wirft, wenn der Build fehlt. */
export async function readSite(path: string): Promise<string> {
  const file = `${SITE_DIR}/${path}`;
  try {
    return await Deno.readTextFile(file);
  } catch (error) {
    if (error instanceof Deno.errors.NotFound) {
      throw new Error(
        `${file} fehlt. Erst \`deno task build:test\` ausführen.`,
      );
    }
    throw error;
  }
}
