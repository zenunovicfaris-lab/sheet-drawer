import { SITE } from "./site";

/** The look the site wears on a given day. The daily build asks this, so a season ends by itself. SEASON=off or SEASON=christmas previews one. */
export function season(day = new Date().toISOString().slice(0, 10)): "christmas" | undefined {
  const force = process.env.SEASON;
  if (force) return force === "christmas" ? "christmas" : undefined;
  return SITE.christmas.some(([from, until]) => day >= from && day <= until) ? "christmas" : undefined;
}
