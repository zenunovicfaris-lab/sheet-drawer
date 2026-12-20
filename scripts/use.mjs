// Uses the built site like a visitor: change settings, download, page through. Usage: node scripts/use.mjs <outdir>
import { chromium } from "playwright";
import { serve } from "./serve.mjs";
import { PDFDocument } from "pdf-lib";
import fs from "node:fs";
import assert from "node:assert/strict";
const dir = process.argv[2] ?? "shots", { base, close } = serve(), b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
const save = async (name) => { const [d] = await Promise.all([p.waitForEvent("download"), p.getByRole("button", { name: "Download PDF" }).click()]); await d.saveAs(`${dir}/${name}.pdf`); const pdf = await PDFDocument.load(fs.readFileSync(`${dir}/${name}.pdf`)); return { file: d.suggestedFilename(), pages: pdf.getPageCount(), size: pdf.getPage(0).getSize() }; };
const sheet = () => p.locator(".sheet svg").innerHTML();
await p.goto(base + "/");
await p.getByLabel("Month").selectOption({ label: "July" });
await p.getByLabel("Paper").selectOption({ label: "A4" });
assert.match(await sheet(), />July</);
let r = await save("july"); console.log(r); assert.ok(Math.abs(r.size.width - 841.89) < 1);
await p.getByRole("button", { name: "Math" }).click();
const before = await sheet(); await p.getByRole("button", { name: "New problems" }).click(); assert.notEqual(before, await sheet());
await p.getByRole("button", { name: "Next" }).click(); assert.match(await sheet(), /Answer key/);
r = await save("math"); console.log(r); assert.equal(r.pages, 2);
await p.getByRole("button", { name: "Calendar" }).click(); assert.match(await sheet(), />July</);
await p.goto(base + "/writing/name-tracing");
await p.getByRole("textbox").first().fill("Zoë"); assert.match(await sheet(), /Zoë/);
console.log(await save("name"));
await p.getByRole("textbox").first().fill("<b>&"); assert.ok(!(await sheet()).includes("<b>"));
await p.getByRole("textbox").first().fill("Łukasz"); assert.equal(await p.getByRole("textbox").first().inputValue(), "ukasz"); assert.match(await p.locator(".note").textContent(), /not in our tracing font/);
await p.goto(base + "/calendars/january-2027-calendar");
await p.getByLabel("Year").fill("20"); await p.getByLabel("Year").blur(); assert.equal(await p.getByLabel("Year").inputValue(), "2027");
const links = new Set(), queue = ["/"]; // every internal link and file must exist
while (queue.length) { const u = queue.pop(); if (links.has(u)) continue; links.add(u); const res = await fetch(base + u); assert.equal(res.status, 200, u); if (!(res.headers.get("content-type") ?? "").includes("html")) { await res.arrayBuffer(); continue; } const h = await res.text(); for (const m of h.matchAll(/(?:href|src)="(\/[^"#]*)"/g)) queue.push(m[1]); }
console.log("links ok:", links.size);
await b.close(); close();
