// Clean per-company links (Fahim, 2 Dec 2026): fahimtl.github.io/<slug>/ opens the
// page already set for that company, so recruiters never see ?focus= or ?for= in
// the link. Each folder is a copy of index.html with a preset. Run after any
// change to index.html or presets.json:  node build.js
const fs = require("fs");
const path = require("path");
const root = __dirname;
const page = fs.readFileSync(path.join(root, "index.html"), "utf8");
const presets = JSON.parse(fs.readFileSync(path.join(root, "presets.json"), "utf8"));
const marker = "<script>\n(function(){";
if (!page.includes(marker)) throw new Error("script marker missing");
for (const [slug, p] of Object.entries(presets)) {
  const dir = path.join(root, slug);
  fs.mkdirSync(dir, { recursive: true });
  const out = page.replace(marker, "<script>window.PRESET=" + JSON.stringify(p) + ";</script>\n" + marker);
  fs.writeFileSync(path.join(dir, "index.html"), out);
}
console.log("built", Object.keys(presets).join(", "));
