import lume from "lume/mod.ts";
import { inhaltCheck } from "./lib/plugins/inhalt_check.ts";
import { vorlagenFilter } from "./lib/plugins/vorlagen_filter.ts";

const site = lume({
  src: "./src",
  location: new URL("http://localhost:3000/"),
});

site.use(inhaltCheck());
site.use(vorlagenFilter());
site.copy("fonts");
site.copy("css");
site.copy("bilder");
site.copy("js");
site.copy("favicon.svg");

export default site;
