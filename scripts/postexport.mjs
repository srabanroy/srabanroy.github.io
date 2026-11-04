// Runs after `next build` (static export) to make the output friendly to GitHub Pages:
// 1. Generated link-preview images have no file extension, so GitHub Pages would serve them with
//    the wrong content type. Rename them to .png and update every reference.
// 2. Add .nojekyll so GitHub never runs Jekyll over the folder.
import { readdirSync, renameSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const out = new URL("../out/", import.meta.url).pathname;

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, files);
    else files.push(p);
  }
  return files;
}

let renamed = 0;
let rewritten = 0;
for (const f of walk(out)) {
  if (f.endsWith("/opengraph-image")) {
    renameSync(f, `${f}.png`);
    renamed++;
  }
}
for (const f of walk(out)) {
  if (![".html", ".txt", ".xml"].includes(extname(f))) continue;
  const src = readFileSync(f, "utf8");
  const next = src.replace(/opengraph-image\?[A-Za-z0-9]+/g, "opengraph-image.png").replace(/opengraph-image(?=["'\s])/g, "opengraph-image.png");
  if (next !== src) {
    writeFileSync(f, next);
    rewritten++;
  }
}
writeFileSync(join(out, ".nojekyll"), "");
console.log(`postexport: ${renamed} preview images renamed, ${rewritten} files updated, .nojekyll added`);
