// Renders every route to static HTML (SEO) + sitemap.xml + robots.txt
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const template = readFileSync(join(dist, "index.html"), "utf8");
// find the SSR entry whatever the bundler named it (entry-server.js or assets/entry-server-<hash>.js)
const findEntry = (dir) => { for (const f of readdirSync(dir, { withFileTypes: true })) { const p = join(dir, f.name); if (f.isDirectory()) { const r = findEntry(p); if (r) return r; } else if (/^entry-server.*\.js$/.test(f.name)) return p; } return null; };
const entry = findEntry(join(root, "dist-ssr"));
if (!entry) throw new Error("SSR entry not found in dist-ssr/");
const { render, ROUTES } = await import(pathToFileURL(entry).href);
const { SITE, TODO } = await import(pathToFileURL(join(root, "src", "data", "site.js")).href);
const content = await import(pathToFileURL(join(root, "src", "data", "content.js")).href);

for (const route of [...ROUTES, "/404"]) {
  const { html, head } = render(route);
  const out = template.replace("<!--app-head-->", head).replace("<!--app-html-->", html);
  const file = route === "/404" ? join(dist, "404.html") : join(dist, route, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, out);
}
const today = new Date().toISOString().slice(0, 10);
writeFileSync(join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${ROUTES.map((r) => `  <url><loc>${SITE.domain}${r}</loc><lastmod>${today}</lastmod></url>`).join("\n")}\n</urlset>\n`);
writeFileSync(join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.domain}/sitemap.xml\n`);
rmSync(join(root, "dist-ssr"), { recursive: true, force: true });
console.log(`Prerendered ${ROUTES.length + 1} pages → dist/`);
const todo = [...TODO(), content.REVIEWS.some((r) => r.sample) && "REVIEWS (تقييمات حقيقية)", content.VIDEO_REVIEWS.some((r) => r.sample) && "VIDEO_REVIEWS (فيديوهات تقييم)", content.VIDEOS.some((r) => r.sample) && "VIDEOS (فيديوهات الدكتور)", SITE.domain.includes("drahmedkadry.com") && "domain (تأكيد الدومين)"].filter(Boolean);
if (todo.length) console.log("\n⚠ قبل النشر — املأ:\n - " + todo.join("\n - "));
