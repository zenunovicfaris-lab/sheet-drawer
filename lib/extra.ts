// Facts added under a sheet that come straight from what is on it: word lists, countries, measurements, a filled-in example.
import type { Block, Page } from "./catalog";
import { DRILLS, makeDrill } from "./sheets/math2";
import { DOLCH, makeFacts } from "./sheets/class";
import { SHEET_EXAMPLES } from "./examples";
import { makeStories } from "./sheets/words";
import { WORDS } from "./sheets/games";
import { makeProblems } from "./sheets/math";
import { DAYS, MONTHS, dow, holidays } from "./dates";
import { dayOfYear } from "./sheets/charts";

const cols = (a: string[], n: number) => { const r = Math.ceil(a.length / n); return Array.from({ length: r }, (_, i) => Array.from({ length: n }, (_, c) => a[c * r + i] ?? "")); };

/** Example rows for the logs: [what the example shows, header, rows]. */
const EXAMPLES: Record<string, [string, string[], string[][]]> = {
  pressure: ["Two days of readings", ["Date", "Time", "Reading", "Pulse", "Notes"], [["Mar 3", "7:15 am", "128 / 82", "71", "before pills"], ["Mar 3", "7:16 am", "126 / 80", "70", "second reading"], ["Mar 4", "7:20 am", "134 / 85", "76", "slept badly"]]],
  sugar: ["One day, written down", ["Meal", "Before", "After", "Notes"], [["Breakfast", "104", "148", "oatmeal"], ["Lunch", "98", "139", ""], ["Dinner", "110", "162", "pizza, then a walk"]]],
  medicine: ["What a full line looks like", ["Medicine", "Dose", "How often", "For"], [["Lisinopril", "10 mg", "once, morning", "blood pressure"], ["Vitamin D", "1,000 IU", "once, with food", "low level in blood test"], ["Ibuprofen", "200 mg", "only when needed", "knee"]]],
  weight: ["Four Mondays", ["Date", "Weight", "Change"], [["Jan 4", "186.4", ""], ["Jan 11", "185.0", "−1.4"], ["Jan 18", "185.6", "+0.6"], ["Jan 25", "183.9", "−1.7"]]],
  workout: ["How to write a set", ["Exercise", "Set 1", "Set 2", "Set 3"], [["Squat", "95 × 8", "95 × 8", "95 × 6"], ["Row", "60 × 10", "60 × 10", "60 × 9"], ["Plank", "45 sec", "40 sec", "40 sec"]]],
  spending: ["Three days in October", ["Date", "What", "Category", "Amount"], [["Oct 2", "Gas", "Car", "$41.20"], ["Oct 2", "Coffee and a bagel", "Eating out", "$7.85"], ["Oct 4", "Soccer cleats", "Kids", "$38.00"]]],
  bills: ["How the rows fill up", ["Bill", "Due", "Amount", "Jan", "Feb"], [["Rent", "1st", "$1,450", "paid", "paid"], ["Electric", "18th", "about $90", "$96", "$104"], ["Car insurance", "5th", "$118", "paid", ""]]],
  savings: ["Saving for a washer", ["Date", "Put in", "Taken out", "Total"], [["Mar 5", "$60", "", "$60"], ["Mar 19", "$60", "", "$120"], ["Apr 1", "", "$25", "$95"]]],
  mileage: ["A day of driving for work", ["From and to", "Purpose", "Start", "End", "Miles"], [["Office to 12 Elm St", "Client visit", "41,208", "41,226", "18"], ["Elm St to print shop", "Pick up signs", "41,226", "41,231", "5"], ["Print shop to office", "Return", "41,231", "41,245", "14"]]],
  cleaning: ["A week for a family of four", ["Day", "Job", "Who"], [["Monday", "Bathrooms", "Dad"], ["Wednesday", "Vacuum downstairs", "Nina"], ["Friday", "Kitchen, also the fridge", "Mom"]]],
  passwords: ["Good hints and bad ones", ["Website", "Bad hint", "Better hint"], [["Bank", "dog1998", "the long one, plus our old phone code"], ["Email", "same as bank", "song from the wedding, with numbers"]]],
  addresses: ["One entry", ["Name", "Address", "Phone and email"], [["Carol and Jim Hayes", "418 Birch Lane, Dayton, OH 45402", "cell and landline on two lines"]]],
  birthdays: ["Entries that help later", ["Date", "Name", "Born in", "Gift ideas"], [["May 9", "Aunt Rosa", "1961", "bird feeder, no more scarves"], ["May 22", "Eli", "2019", "anything with wheels"]]],
  inventory: ["A pantry shelf", ["Item", "Count", "Reorder at"], [["Canned tomatoes", "7", "4"], ["Rice, 5 lb", "2", "1"], ["Paper towels", "3", "2"]]],
  reading: ["What a teacher wants to see", ["Date", "Book", "Pages", "Minutes", "Signed"], [["Sep 14", "Frog and Toad", "4 to 15", "15", "JM"], ["Sep 15", "Frog and Toad", "16 to 27", "20", "JM"]]],
  books: ["Two lines", ["Title", "Author", "Finished", "Out of 5"], [["The Wild Robot", "Peter Brown", "Feb 11", "5"], ["Charlotte's Web", "E. B. White", "Mar 2", "4"]]],
  signup: ["Start it like this", ["Name", "Phone or email", "I will bring"], [["Dana P.", "555-0142", "Pasta salad"], ["The Ortiz family", "555-0178", "Juice boxes, 24"]]],
  signin: ["Both times on one line", ["Name", "Time in", "Time out"], [["Marcus Bell", "8:02", "11:30"], ["Priya Shah", "8:05", "11:45"]]],
  signout: ["Borrowed and returned", ["Item", "Name", "Out", "Back"], [["Tablet 4", "Room 12", "9:10", "10:00"], ["Gym key", "Coach Reed", "2:15", "3:40"]]],
  attendance: ["Reading the marks", ["Mark", "Means", "At the end of the month"], [["empty", "present", "count the school days and subtract"], ["A", "absent", "count the A's"], ["L", "late", "three in a week is worth a call"]]],
  time: ["A day with lunch", ["Start", "Break", "End", "Hours"], [["8:30", "12:00 to 12:30", "5:00", "8"], ["7:45", "12:15 to 1:00", "4:30", "8"], ["9:00", "none", "1:15", "4.25"]]],
  gifts: ["Planned and paid", ["Name", "Ideas", "Budget", "Paid"], [["Grandma", "Warm slippers, size 7", "$30", "$27.50"], ["Teacher", "Coffee card", "$15", "$15"], ["Ben", "Puzzle, 500 pieces", "$20", ""]]],
  cards: ["One address", ["Name", "Address", "Sent", "Got one"], [["The Larsens", "77 Lake Rd, Duluth, MN 55803", "Dec 8", "yes"]]],
};

const REGION: Record<string, [string, string][]> = {
  europe: [["North", "Denmark, Estonia, Finland, Iceland, Ireland, Latvia, Lithuania, Norway, Sweden, United Kingdom"], ["West", "Austria, Belgium, France, Germany, Liechtenstein, Luxembourg, Monaco, Netherlands, Switzerland"], ["South", "Albania, Andorra, Bosnia and Herzegovina, Croatia, Greece, Italy, Kosovo, Malta, Montenegro, North Macedonia, Portugal, San Marino, Serbia, Slovenia, Spain, Vatican City"], ["East", "Belarus, Bulgaria, Czechia, Hungary, Moldova, Poland, Romania, Russia, Slovakia, Ukraine"]],
  africa: [["North", "Algeria, Egypt, Libya, Morocco, Sudan, Tunisia"], ["West", "Benin, Burkina Faso, Cabo Verde, Côte d'Ivoire, Gambia, Ghana, Guinea, Guinea-Bissau, Liberia, Mali, Mauritania, Niger, Nigeria, Senegal, Sierra Leone, Togo"], ["Central", "Angola, Cameroon, Central African Republic, Chad, Congo, DR Congo, Equatorial Guinea, Gabon, São Tomé and Príncipe"], ["East", "Burundi, Comoros, Djibouti, Eritrea, Ethiopia, Kenya, Madagascar, Malawi, Mauritius, Mozambique, Rwanda, Seychelles, Somalia, South Sudan, Tanzania, Uganda, Zambia, Zimbabwe"], ["South", "Botswana, Eswatini, Lesotho, Namibia, South Africa"]],
  asia: [["West", "Armenia, Azerbaijan, Bahrain, Cyprus, Georgia, Iraq, Israel, Jordan, Kuwait, Lebanon, Oman, Palestine, Qatar, Saudi Arabia, Syria, Turkey, United Arab Emirates, Yemen"], ["Central", "Kazakhstan, Kyrgyzstan, Tajikistan, Turkmenistan, Uzbekistan"], ["South", "Afghanistan, Bangladesh, Bhutan, India, Iran, Maldives, Nepal, Pakistan, Sri Lanka"], ["East", "China, Japan, Mongolia, North Korea, South Korea, Taiwan"], ["Southeast", "Brunei, Cambodia, Indonesia, Laos, Malaysia, Myanmar, Philippines, Singapore, Thailand, Timor-Leste, Vietnam"]],
  south: [["Argentina", "Buenos Aires"], ["Bolivia", "Sucre, with the government in La Paz"], ["Brazil", "Brasília"], ["Chile", "Santiago"], ["Colombia", "Bogotá"], ["Ecuador", "Quito"], ["Guyana", "Georgetown"], ["Paraguay", "Asunción"], ["Peru", "Lima"], ["Suriname", "Paramaribo"], ["Uruguay", "Montevideo"], ["Venezuela", "Caracas"]],
  north: [["North", "Canada, Mexico, United States"], ["Central America", "Belize, Costa Rica, El Salvador, Guatemala, Honduras, Nicaragua, Panama"], ["Caribbean", "Antigua and Barbuda, Bahamas, Barbados, Cuba, Dominica, Dominican Republic, Grenada, Haiti, Jamaica, Saint Kitts and Nevis, Saint Lucia, Saint Vincent and the Grenadines, Trinidad and Tobago"]],
};
const RULES: Record<string, string[]> = { wide: ["11/32 inch", "8.7 mm", "28"], college: ["9/32 inch", "7.1 mm", "34"], narrow: ["1/4 inch", "6.4 mm", "38"] };
const GRIDS: Record<string, [string, string, string]> = { quarter: ["1/4 inch", "6.35 mm", "32 by 42"], half: ["1/2 inch", "12.7 mm", "16 by 21"], "1in": ["1 inch", "25.4 mm", "8 by 10"], fifth: ["1/5 inch", "5.08 mm", "40 by 52"], cm: ["1 cm", "0.39 inch", "20 by 26"], "5mm": ["5 mm", "0.2 inch", "40 by 53"] };

const fedRows = (y: number) => holidays(y).filter((h) => h.federal).map((h) => [h.name, `${DAYS[dow(y, h.m, h.d)]}, ${MONTHS[h.m - 1]} ${h.d}`, h.observed ?? "Same day"]);
const NEW_FACTS: Record<string, () => Block[]> = {
  "decimal-to-fraction-chart": () => [{ h: "Decimals people look up most", p: [], head: ["Decimal", "Fraction", "How"], rows: [["0.125", "1/8", "125/1000, divide both by 125"], ["0.25", "1/4", "25/100, divide by 25"], ["0.375", "3/8", "375/1000, divide by 125"], ["0.4", "2/5", "4/10, divide by 2"], ["0.6", "3/5", "6/10, divide by 2"], ["0.625", "5/8", "625/1000, divide by 125"], ["0.75", "3/4", "75/100, divide by 25"], ["0.875", "7/8", "875/1000, divide by 125"], ["1.5", "1 1/2 or 3/2", "The 1 stays whole, .5 is 1/2"], ["2.5", "2 1/2 or 5/2", "Same idea"]] }],
  "kitchen-conversion-chart": () => [{ h: "What a cup weighs", p: ["Weights from the King Arthur Baking ingredient chart. Spoon flour into the cup and level it. Scooping straight from the bag packs in a lot more."], head: ["1 cup of", "Ounces", "Grams"], rows: [["All-purpose flour", "4 1/4", "120"], ["Granulated sugar", "7", "198"], ["Brown sugar, light or dark, packed", "7 1/2", "213"], ["Butter (2 sticks)", "8", "227"], ["Water or milk", "8", "227"]] }],
  "federal-holidays-2027": () => [{ h: "All 11, with the day off", p: [], head: ["Holiday", "Date", "Day off"], rows: fedRows(2027) }, { h: "And in 2028", p: [], head: ["Holiday", "Date", "Day off"], rows: fedRows(2028) }],
  "julian-date-calendar-2027": () => [{ h: "First day of each month", p: [], head: ["Month", "2027", "2028"], rows: MONTHS.map((m, i) => [m, String(dayOfYear(2027, i + 1, 1)).padStart(3, "0"), String(dayOfYear(2028, i + 1, 1)).padStart(3, "0")]) }],
};

export function extraBlocks(p: Page): Block[] {
  if (NEW_FACTS[p.slug]) return NEW_FACTS[p.slug]();
  if (SHEET_EXAMPLES[p.slug]) return SHEET_EXAMPLES[p.slug];
  if (SLUG_FACTS[p.slug]) return SLUG_FACTS[p.slug];
  const o = p.opts, id = String(o.log ?? "");
  if ((p.kind === "log" || p.kind === "weeklog") && EXAMPLES[id]) { const [h, head, rows] = EXAMPLES[id]; return [{ h, p: [], head, rows }]; }
  if (p.kind === "sighttrace") return [{ h: `All ${DOLCH[String(o.list)][1].length} words`, p: [], rows: cols(DOLCH[String(o.list)][1], 4) }];
  if (p.kind === "search") return [{ h: "Words in the puzzle", p: [], rows: cols(WORDS[String(o.topic)][1].map((w) => w[0] + w.slice(1).toLowerCase()).sort(), 3) }];
  if (p.kind === "region") return [{ h: o.region === "south" ? "Countries and capitals" : "Countries by region", p: [], rows: REGION[String(o.region)] }];
  if (p.kind === "lined") return [{ h: "The three rulings compared", p: [], head: ["Ruling", "Between lines", "Metric", "Lines on a page"], rows: Object.entries(RULES).map(([k, v]) => [k[0].toUpperCase() + k.slice(1) + (k === o.rule ? ", this sheet" : ""), ...v]) }];
  if (p.kind === "graph" && !o.axes) return [{ h: "Size of the squares", p: [], rows: [["One square", GRIDS[String(o.grid)][0]], ["In the other system", GRIDS[String(o.grid)][1]], ["Squares on a Letter page", GRIDS[String(o.grid)][2]]] }];
  if (p.kind === "drill") return [{ h: "From sheet 1", p: [], head: ["Problem", "Answer"], rows: makeDrill(String(o.drill), 1).slice(0, 5).map((q) => [q.bits.filter((b) => !(typeof b === "object" && "line" in b)).map((b) => (typeof b === "string" ? b : "n" in b ? `${b.n}/${b.d}` : "box" in b ? "□" : "")).join(" ").replace(/ =$/, ""), q.ans]) }].filter(() => String(o.drill) in DRILLS);
  if (p.kind === "stories") return [{ h: "Three from sheet 1, with answers", p: [], rows: makeStories(String(o.grade), 1).slice(0, 3).map(([t, a]) => [t, a]) }];
  if (p.kind === "facts") { const { op, list } = makeFacts(String(o.facts), 1); return [{ h: "The first ten on sheet 1", p: [], rows: cols(list.slice(0, 10).map(([a, b, c]) => `${a} ${op} ${b} = ${c}`), 2) }]; }
  if (p.kind === "arithmetic") return [{ h: "From sheet 1", p: [], head: ["Problem", "Answer"], rows: makeProblems(String(o.skill), 5, 1).map((q) => [`${q.a} ${q.op} ${q.b}`, q.ans + (q.rem ? ` R${q.rem}` : "")]) }];
  return [];
}

/** Facts for single pages, checked against the source they name. */
export const SLUG_FACTS: Record<string, Block[]> = {
  "ring-size-chart": [{ h: "US ring sizes in millimeters", p: ["Wrap a strip of paper around the base of the finger, mark where it overlaps and measure it flat. 54.4 mm is a size 7. Each full size adds about 2.55 mm."], head: ["US size", "Across", "Around"], rows: [["5", "15.7 mm", "49.3 mm"], ["6", "16.5 mm", "51.9 mm"], ["7", "17.3 mm", "54.4 mm"], ["8", "18.1 mm", "57.0 mm"], ["9", "18.9 mm", "59.5 mm"], ["10", "19.8 mm", "62.1 mm"], ["11", "20.6 mm", "64.6 mm"], ["12", "21.4 mm", "67.2 mm"]] }],
  "cooking-temperature-chart": [{ h: "USDA safe minimum temperatures", p: [], head: ["Food", "Inside temperature"], rows: [["Chicken, turkey, leftovers, casseroles", "165°F (74°C)"], ["Ground beef, pork, veal and lamb, egg dishes", "160°F (71°C)"], ["Steaks, chops, roasts, fresh ham", "145°F (63°C), then rest 3 minutes"], ["Fish", "145°F (63°C)"]] }],
  "blood-pressure-log": [{ h: "What the numbers mean", p: ["These are the American Heart Association's ranges for adults. One high reading isn't a diagnosis. Above 180/120 with chest pain, trouble breathing or weakness, call 911."], head: ["Range", "Upper", "", "Lower"], rows: [["Normal", "under 120", "and", "under 80"], ["Elevated", "120 to 129", "and", "under 80"], ["High, stage 1", "130 to 139", "or", "80 to 89"], ["High, stage 2", "140 or more", "or", "90 or more"]] }],
  "z-score-table": [{ h: "Scores used most often", p: [], head: ["Confidence", "z, two-sided"], rows: [["90%", "1.645"], ["95%", "1.96"], ["99%", "2.576"]] }],
  "class-schedule": [{ h: "A row for each period", p: [], head: ["Time", "Monday", "Tuesday"], rows: [["8:05 to 8:50", "Math, Rm 14", "Math, Rm 14"], ["8:55 to 9:40", "Science, Lab 2", "Art, Rm 30"], ["9:45 to 10:30", "English, Rm 9", "English, Rm 9"]] }],
  "monthly-budget": [{ h: "One section filled in", p: [], head: ["Food", "Plan", "Real"], rows: [["Groceries", "$620", "$671"], ["Eating out", "$150", "$212"], ["School lunch", "$60", "$57"], ["Total", "$830", "$940"]] }],
};
