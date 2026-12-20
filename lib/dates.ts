export const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export const dow = (y: number, m: number, d: number) => new Date(Date.UTC(y, m - 1, d)).getUTCDay();
export const daysIn = (y: number, m: number) => new Date(Date.UTC(y, m, 0)).getUTCDate();
const nth = (y: number, m: number, wd: number, k: number) => 1 + ((wd - dow(y, m, 1) + 7) % 7) + (k - 1) * 7;
const last = (y: number, m: number, wd: number) => {
  const e = daysIn(y, m);
  return e - ((dow(y, m, e) - wd + 7) % 7);
};

// Anonymous Gregorian algorithm.
export function easter(y: number): [number, number] {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = b >> 2, e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = c >> 2, k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const q = h + l - 7 * m + 114;
  return [Math.floor(q / 31), (q % 31) + 1];
}

export type Holiday = { m: number; d: number; name: string; short: string; federal?: boolean; observed?: string };

export function holidays(y: number): Holiday[] {
  const H: Holiday[] = [];
  const add = (m: number, d: number, name: string, short = name, federal = false) => void H.push({ m, d, name, short, federal });
  const fixed = (m: number, d: number, name: string, short = name) => {
    const w = dow(y, m, d);
    const shift = w === 6 ? -1 : w === 0 ? 1 : 0;
    let observed: string | undefined;
    if (shift) {
      const t = new Date(Date.UTC(y, m - 1, d + shift));
      observed = `${DAYS[t.getUTCDay()]}, ${MONTHS[t.getUTCMonth()]} ${t.getUTCDate()}${t.getUTCFullYear() !== y ? `, ${t.getUTCFullYear()}` : ""}`;
    }
    H.push({ m, d, name, short, federal: true, observed });
  };
  fixed(1, 1, "New Year's Day");
  add(1, nth(y, 1, 1, 3), "Martin Luther King Jr. Day", "MLK Day", true);
  add(2, 2, "Groundhog Day");
  add(2, 14, "Valentine's Day");
  add(2, nth(y, 2, 1, 3), "Presidents' Day (Washington's Birthday)", "Presidents' Day", true);
  add(3, nth(y, 3, 0, 2), "Daylight saving time begins", "DST begins");
  add(3, 17, "St. Patrick's Day");
  const [em, ed] = easter(y);
  const gf = new Date(Date.UTC(y, em - 1, ed - 2));
  add(gf.getUTCMonth() + 1, gf.getUTCDate(), "Good Friday");
  add(em, ed, "Easter Sunday", "Easter");
  add(4, 1, "April Fools' Day", "April Fools'");
  add(4, 22, "Earth Day");
  add(5, 5, "Cinco de Mayo");
  add(5, nth(y, 5, 0, 2), "Mother's Day");
  add(5, last(y, 5, 1), "Memorial Day", "Memorial Day", true);
  add(6, 14, "Flag Day");
  fixed(6, 19, "Juneteenth National Independence Day", "Juneteenth");
  add(6, nth(y, 6, 0, 3), "Father's Day");
  fixed(7, 4, "Independence Day", "July 4th");
  add(9, nth(y, 9, 1, 1), "Labor Day", "Labor Day", true);
  add(10, nth(y, 10, 1, 2), "Columbus Day / Indigenous Peoples' Day", "Columbus Day", true);
  add(10, 31, "Halloween");
  add(11, nth(y, 11, 0, 1), "Daylight saving time ends", "DST ends");
  if (y % 2 === 0) add(11, nth(y, 11, 1, 1) + 1, "Election Day");
  fixed(11, 11, "Veterans Day");
  add(11, nth(y, 11, 4, 4), "Thanksgiving Day", "Thanksgiving", true);
  add(12, 24, "Christmas Eve");
  fixed(12, 25, "Christmas Day", "Christmas");
  add(12, 31, "New Year's Eve");
  return H.sort((a, b) => a.m - b.m || a.d - b.d);
}

export const weekdaysIn = (y: number, m: number) => {
  let c = 0;
  for (let d = 1; d <= daysIn(y, m); d++) if (dow(y, m, d) % 6) c++;
  return c;
};

/** Weekdays in year y when federal offices close, as [month, day]. A Saturday New Year's Day is observed in the year before. */
export function closures(y: number): [number, number][] {
  return [y, y + 1].flatMap((yy) => holidays(yy).filter((h) => h.federal).map((h) => {
    const w = dow(yy, h.m, h.d);
    return new Date(Date.UTC(yy, h.m - 1, h.d + (w === 6 ? -1 : w === 0 ? 1 : 0)));
  })).filter((t) => t.getUTCFullYear() === y).map((t) => [t.getUTCMonth() + 1, t.getUTCDate()]);
}
