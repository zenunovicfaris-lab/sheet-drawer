// The site uses plain links, so Next's client navigation data is never requested. Leave it out of the upload.
import fs from "node:fs";
const keep = new Set(["robots.txt", ...fs.readdirSync("public").filter((f) => f.endsWith(".txt"))]);
for (const f of fs.readdirSync("out", { recursive: true })) if (/\.txt$/.test(f) && !keep.has(f)) fs.rmSync(`out/${f}`);
for (const d of fs.readdirSync("out", { recursive: true }).filter((f) => fs.statSync(`out/${f}`).isDirectory()).sort((a, b) => b.length - a.length)) if (!fs.readdirSync(`out/${d}`).length) fs.rmdirSync(`out/${d}`);
fs.rmSync("out/files/.stamps.json", { force: true });
