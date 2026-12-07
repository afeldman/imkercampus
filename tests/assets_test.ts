import { assert, hatLink, readSite } from "./helpers.ts";

Deno.test("Favicon: SVG im Build und in der Kopfzeile verlinkt", async () => {
  const svg = await readSite("favicon.svg");
  assert(
    svg.startsWith("<svg") || svg.includes("<svg"),
    "favicon.svg ist kein SVG",
  );
  const html = await readSite("index.html");
  assert(
    html.includes('<link rel="icon" href="/favicon.svg" type="image/svg+xml">'),
    "Favicon-Link fehlt",
  );
});

Deno.test("404: eigene Seite mit Link zur Startseite", async () => {
  const html = await readSite("404.html");
  assert(html.includes('<html lang="de">'), "404 ohne lang=de");
  assert(
    html.match(/<h1[^>]*>\s*Seite nicht gefunden\s*<\/h1>/),
    "h1 der 404-Seite fehlt",
  );
  assert(hatLink(html, "/", "Zur Startseite"), "Link zur Startseite fehlt");
});
