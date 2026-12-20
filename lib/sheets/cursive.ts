import { INK, Pen, type Sheet } from "../draw";
import { M, header, ps, wide, type Opts } from "./shared";

const GRAY = "#b3b8c0", BLUE = "#5d8db3", H = 44; // in Playwrite US Trad capitals are exactly one font size tall, small letters half
function guide(p: Pen, y: number) {
  p.line(M, y, p.w - M, y, 0.8, BLUE).line(M, y + H / 2, p.w - M, y + H / 2, 0.8, BLUE, [4, 4]).line(M, y + H, p.w - M, y + H, 0.9, "#d9566b").line(M, y + H * 1.52, p.w - M, y + H * 1.52, 0.5, "#c9d6e2");
}
export function cursive(o: Opts): Sheet[] {
  const set = String(o.set), word = String(o.text ?? "").trim().slice(0, 14), F = { font: "cursive" as const }, pitch = H * 1.86, out: Sheet[] = [];
  const rows = (p: Pen) => Math.floor((p.h - 104 - M - H * 0.55) / pitch) + 1;
  const row = (p: Pen, y: number, s: string, model: boolean, size = H) => {
    const room = p.w - 2 * M - 16, w = wide(s, "cursive") * size, gap = s.length > 1 ? 26 : 24, reps = Math.max(1, Math.floor((room + gap) / (w + gap))), unit = reps > 1 ? (room - w) / (reps - 1) : 0;
    for (let k = 0; k < reps; k++) p.text(M + 8 + k * unit, y + H, s, size, { ...F, c: k || !model ? GRAY : INK });
  };
  if (set === "name" || set === "letter") {
    const p = new Pen(ps(o)), text = word || "Name", L = (word[0] ?? "a").toLowerCase(), size = Math.min(H, (p.w - 2 * M - 16) / wide(text, "cursive"));
    header(p, set === "name" ? "Name in cursive" : `Cursive ${L.toUpperCase()} and ${L}`, "Trace the gray letters, then write on your own.", set === "letter");
    for (let r = 0; r < rows(p); r++) { const y = 104 + r * pitch; guide(p, y); if (set === "name" ? r < 4 : r % 3 < 2) row(p, y, set === "name" ? text : r % 3 ? L : L.toUpperCase(), set === "letter" || !r, size); }
    return [p.done()];
  }
  const chars = set === "upper" ? "ABCDEFGHIJKLMNOPQRSTUVWXYZ" : "abcdefghijklmnopqrstuvwxyz", per = rows(new Pen(ps(o))), pages = Math.ceil(26 / per);
  for (let g = 0; g < pages; g++) {
    const p = new Pen(ps(o));
    header(p, set === "upper" ? "Cursive capital letters" : "Cursive lowercase letters", `Page ${g + 1} of ${pages}`);
    [...chars.slice(g * per, (g + 1) * per)].forEach((c, i) => { guide(p, 104 + i * pitch); row(p, 104 + i * pitch, c, true); });
    out.push(p.done());
  }
  return out;
}
