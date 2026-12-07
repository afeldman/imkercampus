import { readSite } from "./helpers.ts";

Deno.test("Startseite existiert", async () => {
  const html = await readSite("index.html");
  if (!html.includes('<html lang="de">')) {
    throw new Error('index.html enthält kein <html lang="de">');
  }
  if (!html.includes("ImkerCampus")) {
    throw new Error("index.html enthält nicht „ImkerCampus“");
  }
});
