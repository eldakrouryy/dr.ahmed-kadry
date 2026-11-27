// SEO duplicate-content audit: finds sentences/headings that appear on more than one prerendered page.
// Run after build:  node scripts/audit-duplicates.mjs
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const dist = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const pages = [];
const walk = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (f === "index.html") pages.push(p); });
walk(dist);

const textOf = (html) => {
  const main = (html.match(/<main[\s\S]*?<\/main>/) || [""])[0];
  return main.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<svg[\s\S]*?<\/svg>/g, " ")
    .replace(/<\/(h1|h2|h3|p|li|blockquote|figcaption|button|a|span|div|dd|dt)>/g, "\n").replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/g, " ").split("\n").map((s) => s.replace(/\s+/g, " ").trim()).filter((s) => s.length >= 18);
};
const map = new Map();
for (const p of pages) {
  const url = "/" + relative(dist, dirname(p)).replace(/\\/g, "/");
  for (const s of new Set(textOf(readFileSync(p, "utf8")))) { if (!map.has(s)) map.set(s, new Set()); map.get(s).add(url === "/" ? "/" : url + "/"); }
}
const dups = [...map].filter(([, u]) => u.size > 1).sort((a, b) => b[1].size - a[1].size);
console.log(`${pages.length} pages · ${dups.length} repeated text blocks\n`);
for (const [s, u] of dups) console.log(`[${u.size}] ${s.slice(0, 90)}\n     ${[...u].join("  ")}`);
