import lume from "lume/mod.ts";
import { inhaltCheck } from "./lib/plugins/inhalt_check.ts";

const site = lume({
  src: "./src",
  location: new URL("http://localhost:3000/"),
});

site.use(inhaltCheck());

export default site;
