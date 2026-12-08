import { assert, readSite } from "./helpers.ts";

const FIXTURE = "themen/bienen-entdecken/02-test-fixture-escaping/index.html";

Deno.test("Escaping: Frage, Option und Erklärung als Text escaped", async () => {
  const html = await readSite(FIXTURE);
  assert(
    html.includes("Was heißt &quot;Brut&quot; bei &lt;b&gt;Bienen&lt;/b&gt;?"),
    "Frage nicht escaped",
  );
  assert(
    html.includes("Die &lt;i&gt;offene&lt;/i&gt; Brut"),
    "Option nicht escaped",
  );
  assert(
    html.includes(
      '<p class="loesung__erklaerung">Brut sind Eier, Larven und Puppen &amp; &quot;mehr&quot; als nur &lt;Honig&gt;.</p>',
    ),
    "Erklärung in der Lösung fehlt oder nicht escaped",
  );
});

Deno.test("Escaping: Titel und Quelle escaped, kein rohes Markup aus Frontmatter", async () => {
  const html = await readSite(FIXTURE);
  assert(
    html.includes("Testkapitel Escaping &amp; &quot;Zitate&quot;"),
    "Titel nicht escaped",
  );
  assert(
    html.includes(
      '<a href="https://www.bienenkunde.rlp.de/">Bienenkunde &quot;Rheinland-Pfalz&quot;</a>',
    ),
    "Quellen-Link nicht escaped",
  );
  assert(!html.includes("<b>Bienen</b>"), "rohes <b> aus Frontmatter");
  assert(!html.includes("<Honig>"), "rohes <Honig> aus Frontmatter");
});

Deno.test("Escaping: Selbsttest-Markup bleibt ausgewogen", async () => {
  const html = await readSite(FIXTURE);
  const auf = (tag: string) =>
    html.match(new RegExp(`<${tag}[\\s>]`, "g"))?.length ?? 0;
  const zu = (tag: string) =>
    html.match(new RegExp(`</${tag}>`, "g"))?.length ?? 0;
  for (const tag of ["fieldset", "details", "ul", "li", "section"]) {
    assert(auf(tag) === zu(tag), `<${tag}> unausgewogen`);
  }
  assert(html.includes('data-richtig="'), "data-richtig fehlt");
  assert(!html.includes("data-erklaerung"), "data-erklaerung noch vorhanden");
});
