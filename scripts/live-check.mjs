// Builds the site as it will be on the real domain, checks what AdSense and search engines need, and leaves a copy in <dir>.
// Usage: node scripts/live-check.mjs <dir>
import { execSync } from "node:child_process";
import fs from "node:fs";
import assert from "node:assert/strict";
const dir = process.argv[2], f = "lib/site.ts", old = fs.readFileSync(f, "utf8"), id = /adsense: "(ca-pub-\d+)"/.exec(old)?.[1];
try {
  fs.writeFileSync(f, old.replace("live: false", "live: true"));
  execSync("npx tsx scripts/make-files.ts && node scripts/clean.mjs && npx next build && node scripts/tidy.mjs", { stdio: "pipe" });
} finally { fs.writeFileSync(f, old); }
const all = fs.readdirSync("out", { recursive: true }).filter((x) => x.endsWith(".html") && !/404|_not-found/.test(x)), seen = { title: new Map(), desc: new Map() };
// Guides the editor hasn't approved yet are meant to be noindex and out of the sitemap. Nothing else may be.
const url = (p) => "/" + p.replaceAll("\\", "/").replace(/(index)?\.html$/, "");
const draft = (p) => /^\/guides(\/|$)/.test(url(p)) && fs.readFileSync(`out/${p}`, "utf8").includes('name="robots" content="noindex, follow"');
const drafts = all.filter(draft), pages = all.filter((p) => !drafts.includes(p));
for (const p of pages) {
  const h = fs.readFileSync(`out/${p}`, "utf8"), head = h.slice(0, h.indexOf("</head>")), url = "/" + p.replaceAll("\\", "/").replace(/(index)?\.html$/, "");
  assert.ok(head.includes('name="robots" content="index, follow"'), `${p}: not indexable`);
  assert.equal((head.match(/adsbygoogle\.js/g) ?? []).length > 0, !!id, `${p}: AdSense code ${id ? "missing" : "without a publisher id"}`);
  if (id) assert.ok(head.indexOf('gtag("consent"') >= 0 && head.indexOf('gtag("consent"') < head.search(/<script[^>]*adsbygoogle\.js/), `${p}: ads before consent`);
  if (id) assert.ok(head.includes(`content="${id}"`), `${p}: no AdSense account tag`);
  const c = /rel="canonical" href="([^"]*)"/.exec(head)?.[1]; assert.equal(new URL(c).pathname, url, `${p}: canonical ${c}`);
  const t = /<title>([^<]*)/.exec(head)[1], d = /name="description" content="([^"]*)"/.exec(head)?.[1]; assert.ok(d && d.length > 40, `${p}: description`);
  for (const [k, v] of [["title", t], ["desc", d]]) { assert.ok(!seen[k].has(v), `${k} used twice: ${p} and ${seen[k].get(v)}`); seen[k].set(v, p); }
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(m[1].replace(/\\u003c/g, "<"));
  assert.equal((h.match(/<h1[ >]/g) ?? []).length, 1, `${p}: h1`);
}
const map = fs.readFileSync("out/sitemap.xml", "utf8"), locs = [...map.matchAll(/<loc>([^<]*)/g)].map((m) => new URL(m[1]).pathname);
for (const p of pages) { const u = "/" + p.replaceAll("\\", "/").replace(/(index)?\.html$/, ""); assert.ok(locs.includes(u) || locs.includes(u + "/"), `${u} is not in the sitemap`); }
assert.equal(locs.length, pages.length);
for (const p of drafts) assert.ok(!locs.includes(url(p)), `${url(p)} is a draft but in the sitemap`);
for (const f of ["llms.txt", "feed.xml"]) for (const p of drafts) assert.ok(!fs.readFileSync(`out/${f}`, "utf8").includes(url(p) + "\n") && !fs.readFileSync(`out/${f}`, "utf8").includes(url(p) + ")") && !fs.readFileSync(`out/${f}`, "utf8").includes(url(p) + "<"), `${url(p)} is a draft but in ${f}`); if (id) assert.match(fs.readFileSync("out/ads.txt", "utf8"), new RegExp(id.slice(3))); else assert.ok(!fs.existsSync("out/ads.txt"), "ads.txt without a publisher id");
assert.match(fs.readFileSync("out/robots.txt", "utf8"), /Sitemap:/); fs.cpSync("out", dir, { recursive: true });
console.log(`OK: ${pages.length} pages ready for search engines and AdSense, ${drafts.length} guide drafts kept out until approved`);
