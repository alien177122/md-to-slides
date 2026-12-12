import { readFileSync, writeFileSync } from "node:fs";
import { parseSlides } from "./parser.js";
import { render } from "./renderer.js";
const args = process.argv.slice(2);
let input = args[0];
let out = "presentation.html";
for (let i = 0; i < args.length; i++) {
    if (args[i] === "--out")
        out = args[++i];
    else if (args[i] === "--title") { /* handled below */ }
}
const title = args.includes("--title") ? args[args.indexOf("--title") + 1] : "Presentation";
if (!input) {
    console.error("Usage: md2slides <input.md> [--out file.html] [--title \"Title\"]");
    process.exit(1);
}
const md = readFileSync(input, "utf8");
const slides = parseSlides(md);
const html = render(slides, title);
writeFileSync(out, html);
console.log(`Generated ${slides.length} slides -> ${out}`);
