import { DAYS } from "../dates";
import { FAINT, INK, Pen, RULE, SOFT, WASH, type Sheet } from "../draw";
import { M, num, ps, wide, type Opts } from "./shared";

const BOOK = { bold: true, font: "book" as const };
/** Title on the left, short fill-in lines on the right. */
function top(p: Pen, title: string, blanks: [string, number][] = []) {
  const room = p.w - 2 * M - blanks.reduce((a, [l, w]) => a + wide(l, "sans-bold") * 10 + w + 20, 0);
  p.text(M, 60, title, Math.min(25, room / wide(title, "book-bold")), BOOK);
  let x = p.w - M;
  for (const [l, w] of [...blanks].reverse()) {
    p.line(x - w, 60, x, 60, 0.75, RULE).text(x - w - 5, 58, l, 10, { align: "end", c: SOFT });
    x -= w + wide(l, "sans-bold") * 10 + 20;
  }
}
type Col = [label: string, share: number, sub?: string];
function grid(p: Pen, y0: number, y1: number, cols: Col[], rows: number, first?: (r: number) => string) {
  const W = p.w - 2 * M, sum = cols.reduce((a, c) => a + c[1], 0), hh = cols.some((c) => c[2]) ? 36 : 26, h = (y1 - y0 - hh) / rows;
  p.rect(M, y0, W, hh, { fill: WASH });
  let x = M;
  cols.forEach(([l, s, sub], i) => {
    const w = (W * s) / sum, fs = Math.min(11, (w - 8) / wide(l, "sans-bold"));
    p.text(x + 5, y0 + (sub ? 15 : 17), l, fs, { bold: true });
    if (sub) p.text(x + 5, y0 + 28, sub, 8.5, { c: SOFT });
    if (!i && first) for (let r = 0; r < rows; r++) p.text(x + 5, y0 + hh + h * r + Math.min(h / 2 + 4, 18), first(r), 11, { bold: true });
    if (i) p.line(x, y0, x, y1, 0.75, RULE);
    x += w;
  });
  for (let r = 1; r <= rows; r++) p.line(M, y0 + hh + h * r, p.w - M, y0 + hh + h * r, 0.75, RULE);
  p.line(M, y0, M, y1, 0.75, RULE).line(p.w - M, y0, p.w - M, y1, 0.75, RULE).line(M, y0, p.w - M, y0, 0.75, RULE).line(M, y0 + hh, p.w - M, y0 + hh, 1.5);
  return { h, hh };
}
const days = (o: Opts) => { const s = o.start === "sun" ? 0 : 1; return (r: number) => DAYS[(r + s) % 7]; };

type Log = { title: string; land?: boolean; blanks?: [string, number][]; cols: Col[]; rows: number; number?: boolean; foot?: string };
export const LOGS: Record<string, Log> = {
  pressure: { title: "Blood pressure log", blanks: [["Name", 150]], rows: 26, cols: [["Date", 13], ["Time", 11], ["Upper", 11, "systolic"], ["Lower", 11, "diastolic"], ["Pulse", 10], ["Notes", 34]], foot: "Upper and lower in mmHg. Share this log with your doctor." },
  medicine: { title: "Medication list", blanks: [["Name", 150]], rows: 16, cols: [["Medicine", 30], ["Dose", 13], ["How often", 17], ["What it is for", 22], ["Prescribed by", 18]], foot: "Include vitamins and anything bought without a prescription. Allergies:" },
  weight: { title: "Weight log", blanks: [["Goal", 70]], rows: 26, cols: [["Date", 16], ["Weight", 14], ["Change", 14], ["Notes", 56]] },
  sugar: { title: "Blood sugar log", land: true, blanks: [["Name", 150], ["Week of", 100]], rows: 7, cols: [["Day", 13], ["Breakfast", 12, "before"], ["", 12, "after"], ["Lunch", 12, "before"], ["", 12, "after"], ["Dinner", 12, "before"], ["", 12, "after"], ["Bedtime", 12], ["Notes", 22]] },
  mileage: { title: "Mileage log", blanks: [["Vehicle", 110], ["Year", 50]], rows: 26, cols: [["Date", 12], ["From and to", 34], ["Purpose", 24], ["Start", 11], ["End", 11], ["Miles", 9]] },
  reading: { title: "Reading log", blanks: [["Name", 150]], rows: 20, cols: [["Date", 13], ["Book", 43], ["Pages", 12], ["Minutes", 13], ["Signed", 19]] },
  books: { title: "Books I have read", rows: 24, number: true, cols: [["", 6], ["Title", 42], ["Author", 28], ["Finished", 14], ["Out of 5", 12]] },
  signup: { title: "Sign-up sheet", blanks: [["For", 170]], rows: 22, number: true, cols: [["", 6], ["Name", 36], ["Phone or email", 34], ["I will bring", 26]] },
  signin: { title: "Sign-in sheet", blanks: [["Event", 110], ["Date", 70]], rows: 24, number: true, cols: [["", 6], ["Name", 38], ["Time in", 14], ["Time out", 14], ["Signature", 30]] },
  signout: { title: "Sign-out sheet", blanks: [["For", 170]], rows: 24, number: true, cols: [["", 6], ["Item", 30], ["Name", 30], ["Out", 14], ["Back", 14], ["OK", 8]] },
  gifts: { title: "Christmas gift list", blanks: [["Budget", 80]], rows: 22, cols: [["Name", 24], ["Ideas", 36], ["Budget", 12], ["Paid", 12], ["Bought", 10], ["Wrapped", 11]], foot: "Total paid:" },
  cards: { title: "Christmas card list", blanks: [["Year", 60]], rows: 11, cols: [["Name", 26], ["Address", 52], ["Sent", 9], ["Got one", 11]] },
  attendance: { title: "Attendance sheet", land: true, blanks: [["Class", 110], ["Month", 80]], rows: 24, number: true, cols: [["", 4], ["Name", 24], ...Array.from({ length: 23 }, (): Col => ["", 3])] },
  time: { title: "Weekly time sheet", land: true, blanks: [["Name", 150], ["Week of", 100]], rows: 7, cols: [["Day", 15], ["Start", 12], ["Break out", 12], ["Break in", 12], ["End", 12], ["Hours", 11], ["Notes", 28]], foot: "Total hours:" },
  cleaning: { title: "Cleaning schedule", rows: 7, cols: [["Day", 18], ["Room or job", 60], ["Who", 14], ["Done", 10]] },
  bills: { title: "Bill tracker", land: true, blanks: [["Year", 60]], rows: 18, cols: [["Bill", 24], ["Due", 7], ["Amount", 10], ...["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"].map((m): Col => [m, 5])] },
  spending: { title: "Spending log", blanks: [["Month", 110]], rows: 26, cols: [["Date", 13], ["What", 41], ["Category", 22], ["Paid with", 14], ["Amount", 13]], foot: "Total:" },
  savings: { title: "Savings tracker", blanks: [["Saving for", 110], ["Goal", 60]], rows: 24, cols: [["Date", 16], ["Put in", 16], ["Taken out", 16], ["Total so far", 18], ["Notes", 34]] },
  passwords: { title: "Password log", rows: 14, cols: [["Website", 28], ["User name or email", 34], ["Password hint", 38]], foot: "Keep this page in a safe place, away from the computer." },
  addresses: { title: "Address book", rows: 11, cols: [["Name", 28], ["Address", 42], ["Phone and email", 30]] },
  birthdays: { title: "Birthday list", rows: 24, cols: [["Date", 16], ["Name", 42], ["Born in", 14], ["Gift ideas", 34]] },
  inventory: { title: "Inventory list", blanks: [["Place", 120], ["Date", 60]], rows: 26, cols: [["Item", 44], ["Count", 12], ["Reorder at", 14], ["Notes", 30]] },
  workout: { title: "Workout log", blanks: [["Week of", 100]], rows: 22, cols: [["Exercise", 34], ["Set 1", 13], ["Set 2", 13], ["Set 3", 13], ["Set 4", 13], ["Notes", 22]], foot: "Write weight and repeats in each set, for example 60 × 8." },
};
export function log(o: Opts): Sheet[] {
  const L = LOGS[String(o.log)] ?? LOGS.pressure, p = new Pen(ps(o), !!L.land), rows = num(o.rows, 5, 40, L.rows), bottom = p.h - M - (L.foot ? 22 : 0);
  top(p, L.title, L.blanks);
  grid(p, 78, bottom, L.cols, L.rows === 7 ? 7 : rows, L.rows === 7 ? days(o) : L.number ? (r) => String(r + 1) : undefined);
  if (L.foot) p.text(M, p.h - M - 2, L.foot, 10, { c: SOFT });
  return [p.done()];
}

export function meals(o: Opts): Sheet[] {
  const p = new Pen(ps(o), true), shop = o.shop !== "no", w = shop ? 190 : 0, y0 = 78, y1 = p.h - M, name = days(o);
  top(p, "Meal planner", [["Week of", 120]]);
  const W = p.w - 2 * M - (shop ? w + 20 : 0), cols = ["", "Breakfast", "Lunch", "Dinner"], dx = 78, cw = (W - dx) / 3, h = (y1 - y0 - 26) / 7;
  p.rect(M, y0, W, 26, { fill: WASH });
  cols.forEach((c, i) => i && p.text(M + dx + cw * (i - 1) + 7, y0 + 17, c, 11, { bold: true }).line(M + dx + cw * (i - 1), y0, M + dx + cw * (i - 1), y1, 0.75, RULE));
  for (let r = 0; r < 7; r++) p.text(M + 5, y0 + 26 + h * r + 18, name(r), 11, { bold: true }).line(M, y0 + 26 + h * (r + 1), M + W, y0 + 26 + h * (r + 1), 0.75, RULE);
  p.line(M, y0, M, y1, 0.75, RULE).line(M + W, y0, M + W, y1, 0.75, RULE).line(M, y0, M + W, y0, 0.75, RULE).line(M, y0 + 26, M + W, y0 + 26, 1.5);
  if (shop) {
    const x = p.w - M - w;
    p.text(x, y0 + 17, "To buy", 14, BOOK).line(x, y0 + 26, p.w - M, y0 + 26, 1.5);
    for (let y = y0 + 48; y <= y1 + 1; y += 21.5) p.rect(x, y - 11, 10, 10, { stroke: SOFT, sw: 0.9 }).line(x + 17, y, p.w - M, y, 0.6, RULE);
  }
  return [p.done()];
}

export function chores(o: Opts): Sheet[] {
  const p = new Pen(ps(o), true), rows = num(o.rows, 4, 14, 8), y0 = 84, y1 = p.h - M - 30, name = days(o), dx = 210, cw = (p.w - 2 * M - dx) / 7, h = (y1 - y0 - 26) / rows, who = String(o.who || "").slice(0, 14);
  top(p, who ? `${who}: chores` : "Chore chart", who ? [["Week of", 120]] : [["Name", 130], ["Week of", 100]]);
  p.rect(M, y0, p.w - 2 * M, 26, { fill: WASH }).text(M + 6, y0 + 17, "Chore", 11, { bold: true });
  for (let i = 0; i < 7; i++) p.text(M + dx + cw * (i + 0.5), y0 + 17, name(i).slice(0, 3), 11, { bold: true, align: "middle" });
  for (let i = 0; i <= 7; i++) p.line(M + dx + cw * i, y0, M + dx + cw * i, y1, 0.75, RULE);
  for (let r = 0; r <= rows; r++) p.line(M, y0 + 26 + h * r, p.w - M, y0 + 26 + h * r, r ? 0.75 : 1.5, r ? RULE : INK);
  for (let r = 0; r < rows; r++) for (let i = 0; i < 7; i++) p.circle(M + dx + cw * (i + 0.5), y0 + 26 + h * (r + 0.5), Math.min(12, h * 0.32), { stroke: RULE, sw: 1 });
  p.line(M, y0, M, y1, 0.75, RULE).line(M, y0, p.w - M, y0, 0.75, RULE);
  p.text(M, p.h - M - 2, "Reward for a full week:", 11, { c: SOFT }).line(M + 124, p.h - M, p.w - M, p.h - M, 0.75, RULE);
  return [p.done()];
}

export function budget(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), mid = p.w / 2, g = 16;
  top(p, "Monthly budget", [["Month", 120]]);
  const part = (x: number, y: number, w: number, t: string, items: string[], rows: number) => {
    p.text(x, y, t, 14, BOOK).text(x + w - 62, y, "Plan", 9.5, { align: "end", c: SOFT }).text(x + w, y, "Real", 9.5, { align: "end", c: SOFT }).line(x, y + 6, x + w, y + 6, 1.5);
    for (let r = 0; r < rows; r++) {
      const yy = y + 26 + r * 20.5, last = r === rows - 1;
      if (items[r] || last) p.text(x, yy - 5, last ? "Total" : items[r], 10.5, { bold: last });
      p.line(x, yy, x + w, yy, 0.7, RULE);
    }
    for (const q of [62, 124]) p.line(x + w - q + 4, y + 10, x + w - q + 4, y + 26 + (rows - 1) * 20.5, 0.6, FAINT);
  };
  const w = mid - g / 2 - M;
  part(M, 98, w, "Income", ["Paycheck", "Second paycheck", "Other"], 5);
  part(M, 234, w, "Home", ["Rent or mortgage", "Electric", "Gas and water", "Internet and phone", "Insurance", "Repairs"], 9);
  part(M, 452, w, "Getting around", ["Car payment", "Gas", "Insurance", "Parking and bus"], 7);
  part(mid + g / 2, 98, w, "Food", ["Groceries", "Eating out", "School lunch"], 5);
  part(mid + g / 2, 234, w, "Everything else", ["Doctor and pharmacy", "Child care", "Clothes", "Gifts", "Subscriptions", "Fun"], 9);
  part(mid + g / 2, 452, w, "Savings and debt", ["Emergency fund", "Credit cards", "Loans"], 7);
  const y = p.h - M - 92;
  p.rect(M, y, p.w - 2 * M, 92, { stroke: INK, sw: 1.25 });
  ["Income", "Minus spending", "Minus savings and debt", "Left over"].forEach((t, i) => {
    const x = M + 14 + i * ((p.w - 2 * M - 14) / 4);
    p.text(x, y + 22, t, 10, { bold: i === 3 }).line(x, y + 68, x + 112, y + 68, 0.75, RULE).text(x, y + 64, "$", 13, { c: SOFT });
  });
  return [p.done()];
}

export function timetable(o: Opts): Sheet[] {
  const p = new Pen(ps(o), true), n = num(o.periods, 4, 12, 8), y0 = 78, y1 = p.h - M, dx = 92, cw = (p.w - 2 * M - dx) / 5, h = (y1 - y0 - 26) / n;
  top(p, "Class schedule", [["Name", 150], ["Term", 80]]);
  p.rect(M, y0, p.w - 2 * M, 26, { fill: WASH }).text(M + 6, y0 + 17, "Time", 11, { bold: true });
  for (let i = 0; i < 5; i++) p.text(M + dx + cw * i + 7, y0 + 17, DAYS[i + 1], 11, { bold: true }).line(M + dx + cw * i, y0, M + dx + cw * i, y1, 0.75, RULE);
  for (let r = 0; r <= n; r++) p.line(M, y0 + 26 + h * r, p.w - M, y0 + 26 + h * r, r ? 0.75 : 1.5, r ? RULE : INK);
  p.line(M, y0, M, y1, 0.75, RULE).line(p.w - M, y0, p.w - M, y1, 0.75, RULE).line(M, y0, p.w - M, y0, 0.75, RULE);
  return [p.done()];
}

/** A ruler that measures correctly when printed at 100 percent. */
export function ruler(o: Opts): Sheet[] {
  const p = new Pen(ps(o), true), n = num(o.count, 1, 4, 3), L = 10 * 72, x = (p.w - L) / 2, mm = 72 / 25.4, h = 74, gap = 40;
  p.text(M, 52, "Printable rulers", 20, BOOK).text(M, 70, "Print at 100 percent, then check with a credit card: the long side should measure 3 3/8 inches (85.6 mm).", 10, { c: SOFT });
  for (let k = 0; k < n; k++) {
    const y = 100 + k * (h + gap);
    p.rect(x - 14, y, L + 28, h, { stroke: INK, sw: 1 });
    for (let i = 0; i <= 160; i++) p.line(x + i * 4.5, y, x + i * 4.5, y + (i % 16 === 0 ? 22 : i % 8 === 0 ? 16 : i % 4 === 0 ? 12 : i % 2 === 0 ? 8 : 5), i % 16 ? 0.5 : 0.9);
    for (let i = 1; i <= 10; i++) p.text(x + i * 72 - 4, y + 32, i, 13, { bold: true, align: "end" });
    p.text(x + 4, y + 31, "inches", 8, { c: SOFT }).text(x + 4, y + h - 24, "cm", 8, { c: SOFT });
    for (let i = 0; i * mm <= L; i++) p.line(x + i * mm, y + h, x + i * mm, y + h - (i % 10 === 0 ? 18 : i % 5 === 0 ? 12 : 7), i % 10 ? 0.45 : 0.9);
    for (let i = 1; i <= 25; i++) p.text(x + i * 10 * mm - 3, y + h - 21, i, 10, { align: "end" });
  }
  return [p.done()];
}
