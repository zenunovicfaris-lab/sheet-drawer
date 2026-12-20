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
await p.getByLabel("Whose name").fill("Noah"); await p.getByRole("button", { name: "Open the tracing sheet" }).click();
await p.waitForURL(/name-tracing#Noah/); assert.match(await sheet(), />Noah</);
await p.getByRole("combobox", { name: /Search/ }).fill("7 times"); await p.getByRole("option").first().waitFor(); await p.keyboard.press("Enter"); await p.waitForURL(/7-times-table/);
await p.goto(base + "/calendars/january-2027-calendar");
await p.getByLabel("Month").selectOption({ label: "July" });
await p.getByLabel("Paper").selectOption({ label: "A4" });
assert.match(await sheet(), />July</);
let r = await save("july"); console.log(r.file); assert.ok(Math.abs(r.size.width - 841.89) < 1);
await p.goto(base + "/math/2-digit-addition-with-regrouping");
const before = await sheet(); await p.getByRole("button", { name: "New problems" }).click(); assert.notEqual(before, await sheet());
await p.getByRole("button", { name: "Next" }).click(); assert.match(await sheet(), /Answer key/);
r = await save("math"); assert.equal(r.pages, 2);
await p.goto(base + "/games/easy-sudoku#seed=77"); assert.match(await sheet(), /Puzzle 77\./); await save("sudoku");
await p.goto(base + "/writing/name-tracing");
await p.getByRole("textbox").first().fill("Zoë"); assert.match(await sheet(), /Zoë/);
await save("name");
await p.getByRole("textbox").first().fill("<b>&"); assert.ok(!(await sheet()).includes("<b>"));
await p.getByRole("textbox").first().fill("Łukasz"); assert.equal(await p.getByRole("textbox").first().inputValue(), "ukasz"); assert.match(await p.locator(".note").textContent(), /not in our tracing font/);
await p.goto(base + "/calendars/january-2027-calendar");
await p.getByLabel("Year").fill("20"); await p.getByLabel("Year").blur(); assert.equal(await p.getByLabel("Year").inputValue(), "2027");
await p.goto(base + "/maps/blank-us-map", { waitUntil: "networkidle" });
await p.getByLabel("Labels").selectOption({ label: "State names" }); assert.match(await sheet(), />Kansas</);
const m = await save("map"); assert.equal(m.pages, 1);
const links = new Set(), queue = ["/"]; // every internal link and file must exist
while (queue.length) { const u = queue.pop(); if (links.has(u)) continue; links.add(u); const res = await fetch(base + u); assert.equal(res.status, 200, u); if (!(res.headers.get("content-type") ?? "").includes("html")) { await res.arrayBuffer(); continue; } const h = await res.text(); for (const m of h.matchAll(/(?:href|src)="(\/[^"#]*)"/g)) queue.push(m[1]); }
console.log("links ok:", links.size);
await b.close(); close();
