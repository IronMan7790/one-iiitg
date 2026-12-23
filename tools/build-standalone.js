// Puts all CSS and JS into one file: node tools/build-standalone.js
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");

const html = read("index.html")
  .replace(/<link rel="stylesheet" href="(styles\/[^"]+)" \/>/g, (_, f) => `<style>\n${read(f)}\n</style>`)
  .replace(/<script src="(js\/[^"]+)"><\/script>/g, (_, f) => `<script>\n${read(f)}\n</script>`);

fs.writeFileSync(path.join(root, "oneIIITg-standalone.html"), html);
console.log("Wrote oneIIITg-standalone.html");
