import { PDFDocument, rgb, type PDFFont } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import type { Sheet } from "./draw";

export type FontKey = "sans" | "sans-bold" | "school" | "school-bold" | "book-bold" | "cursive";
export type FontBytes = Partial<Record<FontKey, Uint8Array | ArrayBuffer>>;
const hex = (c: string) => {
  const v = parseInt(c.slice(1), 16);
  return rgb((v >> 16) / 255, ((v >> 8) & 255) / 255, (v & 255) / 255);
};
/** The fonts a set of sheets needs, so the browser loads no others. */
export const fontsIn = (sheets: Sheet[]) => [...new Set(sheets.flatMap((s) => s.ops.flatMap((o) => (o.t === "text" ? [key(o)] : []))))];
const key = (o: { font: string; bold?: boolean }) => (o.font + (o.bold ? "-bold" : "")) as FontKey;

export async function toPdf(sheets: Sheet[], fonts: FontBytes, title: string, site: string): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  doc.setTitle(title);
  doc.setCreator(site);
  doc.setProducer(site);
  // Fixed dates keep rebuilt files identical, so unchanged PDFs are not uploaded again.
  const fixed = new Date(Date.UTC(2027, 0, 1));
  doc.setCreationDate(fixed);
  doc.setModificationDate(fixed);
  const cache: Partial<Record<FontKey, PDFFont>> = {};
  for (const s of sheets)
    for (const o of s.ops)
      if (o.t === "text" && !cache[key(o)]) cache[key(o)] = await doc.embedFont(fonts[key(o)]!, { subset: true, features: { liga: false } });

  for (const s of sheets) {
    const p = doc.addPage([s.w, s.h]);
    for (const o of s.ops) {
      if (o.t === "line") {
        p.drawLine({ start: { x: o.x1, y: s.h - o.y1 }, end: { x: o.x2, y: s.h - o.y2 }, thickness: o.w, color: hex(o.c), dashArray: o.dash });
      } else if (o.t === "text") {
        const f = cache[key(o)]!;
        const w = o.align === "start" ? 0 : f.widthOfTextAtSize(o.s, o.size);
        p.drawText(o.s, { x: o.x - (o.align === "middle" ? w / 2 : w), y: s.h - o.y, size: o.size, font: f, color: hex(o.c) });
      } else {
        const look = { color: o.fill ? hex(o.fill) : undefined, borderColor: o.stroke ? hex(o.stroke) : undefined, borderWidth: o.stroke ? (o.sw ?? 0.75) : 0 };
        if (o.t === "path") p.drawSvgPath(o.d, { x: o.x, y: s.h - o.y, scale: o.k, ...look, borderWidth: (o.sw ?? 0.75) / o.k });
        else if (o.t === "rect") p.drawRectangle({ x: o.x, y: s.h - o.y - o.h, width: o.w, height: o.h, ...look });
        else p.drawCircle({ x: o.x, y: s.h - o.y, size: o.r, ...look });
      }
    }
  }
  return doc.save();
}
