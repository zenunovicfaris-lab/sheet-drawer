import { MONTHS, holidays } from "./dates";
import type { Sheet } from "./draw";
import type { Opts } from "./kinds";
import { ownDates } from "./sheets/calendar";

/** What the sheet on screen is called right now, or nothing for plain paper. */
export function titleOf(kind: string, o: Opts, sheet: Sheet): string | undefined {
  if (kind === "month") return `${MONTHS[Number(o.month) - 1]} ${o.year} calendar`;
  if (kind === "year") return `${o.year} calendar`;
  if (kind === "school") return `${o.year}–${Number(o.year) + 1} school year calendar`;
  const head = sheet.ops.find((q) => q.t === "text" && q.x === 36 && q.y === 60 && q.font === "book");
  return head?.t === "text" ? head.s : undefined;
}
/** The same for people who can't see the preview: the dates written into a month. */
export function datesOf(kind: string, o: Opts): string {
  if (kind !== "month") return "";
  const own = ownDates(String(o.events ?? "")).map(([d, t]) => [d, t] as const), hol = o.holidays === "no" ? [] : holidays(Number(o.year)).filter((h) => h.m === Number(o.month)).map((h) => [h.d, h.short] as const);
  return [...own, ...hol].sort((a, b) => a[0] - b[0]).map(([d, t]) => `${d}, ${t}`).join("; ");
}
export const slugOf = (t: string) => t.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
