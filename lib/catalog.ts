import { DAYS, MONTHS, closures, daysIn, dow, holidays, weekdaysIn } from "./dates";
import type { Opts } from "./kinds";
import { SITE } from "./site";

export type Cat = "calendars" | "math" | "paper" | "writing";
export type Block = { h: string; p: string[]; rows?: [string, string, string][] };
export type Variant = { id: string; label: string; opts: Opts };
export type Page = {
  cat: Cat; slug: string; kind: string; opts: Opts;
  name: string; // short name used in lists
  h1: string; title: string; lead: string; desc: string;
  group: string; grade?: string; variants: Variant[]; body: Block[]; publish?: string;
};

export const CATS: Record<Cat, { name: string; h1: string; title: string; desc: string; lead: string }> = {
  calendars: { name: "Calendars", h1: "Printable calendars and planners", title: "Free Printable Calendars and Planners (PDF)", lead: "Pick a month or a whole year, choose Sunday or Monday start, and print.", desc: "Free printable monthly and yearly calendars with US holidays, plus weekly, daily and habit planners. Letter and A4 PDFs." },
  math: { name: "Math", h1: "Printable math worksheets and charts", title: "Free Printable Math Worksheets with Answer Keys", lead: "Charts for the wall and practice sheets with answer keys, from kindergarten to grade 5.", desc: "Free math worksheets with answer keys and unlimited new problems: addition, subtraction, times tables, long division, telling time and charts." },
  paper: { name: "Paper", h1: "Printable lined, graph and dot paper", title: "Free Printable Paper: Lined, Graph, Dot and More", lead: "Lined, graph, dot, isometric and music paper drawn to exact measurements.", desc: "Free printable paper in exact sizes: wide and college ruled, 1/4 inch and 5 mm graph paper, dot grid, isometric, hexagon, music and Cornell notes." },
  writing: { name: "Writing", h1: "Printable handwriting and tracing sheets", title: "Free Printable Handwriting and Tracing Sheets", lead: "Tracing sheets for letters, numbers and any name you type.", desc: "Free handwriting practice: trace capital and lowercase letters, numbers or any name, plus blank primary writing paper in three sizes." },
};
export const path = (p: { cat: Cat; slug: string }) => `/${p.cat}/${p.slug}`;

const list = (a: string[]) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`);
const ord = (n: number) => n + (n % 100 > 10 && n % 100 < 14 ? "th" : (["th", "st", "nd", "rd"][n % 10] ?? "th"));

// ---------- calendars
const USE: string[] = [
  "Write in school breaks, bill due dates and birthdays first. Those are the dates that do not move, and everything else can be planned around them.",
  "February is the shortest month, so a project due at the end of it has less room than it seems. Count back from the due date and mark the day you need to start.",
  "Clocks go forward this month. Mark the Saturday before as a reminder to set them, and expect a slower Monday if you have small children.",
  "Tax day is usually April 15. Put it on the calendar together with the date you want your papers ready, about two weeks before.",
  "May fills up with end of year concerts, games and exams. One sheet per child keeps clashes visible before they happen.",
  "For most families the routine changes this month. Mark the last day of school, camp weeks and any days when you still need childcare.",
  "Print this month twice: one for the family on the fridge, and one for trips with departure times and booking numbers in the notes area.",
  "Use August to count the school nights left. Mark supply shopping, the open house and the first day of class.",
  "September sets the routine for the school year. Add practice days and pickup times once, then copy them to the next months.",
  "October is a good month to book the dentist, flu shots and parent conferences before the holidays take over.",
  "Plan Thanksgiving backwards: mark the day to order food, the day to shop and the day to start cooking.",
  "Put shipping deadlines, school concerts and days off on one page, then leave at least one weekend empty on purpose.",
];
function monthPage(y: number, m: number): Page {
  const M = MONTHS[m - 1], n = daysIn(y, m), wk = weekdaysIn(y, m), hs = holidays(y).filter((h) => h.m === m), fed = hs.filter((h) => h.federal);
  const first = DAYS[dow(y, m, 1)], end = DAYS[dow(y, m, n)], five = DAYS.filter((_, w) => Array.from({ length: n }, (_, i) => dow(y, m, i + 1)).filter((x) => x === w).length === 5);
  const moved = fed.filter((h) => h.observed);
  const off = fed.length ? `${fed.length === 1 ? "There is one federal holiday" : `There are ${fed.length} federal holidays`}: ${list(fed.map((h) => `${h.name} on ${DAYS[dow(y, m, h.d)]}, ${M} ${h.d}`))}.` : "There are no federal holidays this month.";
  const base = { month: m, year: y };
  return {
    cat: "calendars", slug: `${M.toLowerCase()}-${y}-calendar`, kind: "month", opts: base, name: `${M} ${y}`, group: `${y} by month`,
    h1: `${M} ${y} calendar`, title: `${M} ${y} Calendar: Free Printable PDF`,
    lead: `${M} ${y} starts on a ${first} and has ${n} days.`,
    desc: `Print a free ${M} ${y} calendar with or without US holidays. Sunday or Monday start, landscape or portrait, Letter or A4 PDF. Starts on a ${first}.`,
    variants: [
      { id: "holidays", label: "With US holidays", opts: base },
      { id: "plain", label: "Without holidays", opts: { ...base, holidays: "no" } },
      { id: "monday", label: "Monday start", opts: { ...base, start: "mon" } },
      { id: "portrait-notes", label: "Portrait with notes", opts: { ...base, turn: "portrait", notes: "yes" } },
    ],
    body: ([
      { h: `${M} ${y} at a glance`, p: [
        `The month runs from ${first}, ${M} 1 to ${end}, ${M} ${n}. It has ${wk} weekdays and ${n - wk} weekend days.${five.length ? ` ${list(five.map((d) => `${d}s`))} ${five.length > 1 ? "each " : ""}fall five times.` : " Every day of the week falls exactly four times."}`,
        off + (moved.length ? ` ${list(moved.map((h) => `${h.short} falls on a weekend, so most federal offices close on ${h.observed}`))}.` : "") + (m === 12 && dow(y + 1, 1, 1) === 6 ? ` Most federal offices also close on Friday, December 31, because New Year's Day ${y + 1} falls on a Saturday.` : ""),
      ] },
      { h: `Holidays and dates in ${M} ${y}`, p: [], rows: hs.map((h) => [`${M} ${h.d}`, DAYS[dow(y, m, h.d)], h.name + (h.federal ? " (federal holiday)" : "")]) },
      { h: "Planning the month", p: [USE[m - 1]] },
    ] as Block[]).filter((b) => b.p.length || b.rows?.length),
  };
}
function yearPage(y: number): Page {
  const fed = holidays(y).filter((h) => h.federal), leap = daysIn(y, 2) === 29, wk = MONTHS.reduce((a, _, i) => a + weekdaysIn(y, i + 1), 0), off = closures(y).length;
  const long = fed.filter((h) => { const w = dow(y, h.m, h.d); return w === 1 || w === 5 || !!h.observed; });
  return {
    cat: "calendars", slug: `${y}-calendar`, kind: "year", opts: { year: y }, name: `${y}, full year`, group: "Full year",
    h1: `${y} calendar`, title: `${y} Calendar with Holidays: Free Printable PDF`,
    lead: `All twelve months of ${y} on one page, with federal holidays in red.`,
    desc: `Free printable ${y} calendar on one page, with US federal holidays. Portrait or landscape, Sunday or Monday start, Letter or A4 PDF.`,
    variants: [
      { id: "holidays", label: "With US holidays", opts: { year: y } },
      { id: "plain", label: "Without holidays", opts: { year: y, holidays: "no" } },
      { id: "landscape", label: "Landscape", opts: { year: y, turn: "landscape" } },
      { id: "monday", label: "Monday start", opts: { year: y, start: "mon" } },
    ],
    body: [
      { h: `Federal holidays in ${y}`, p: ["When a holiday falls on a Saturday, most federal offices close on the Friday before. When it falls on a Sunday, they close on the Monday after."], rows: fed.map((h) => [`${MONTHS[h.m - 1]} ${h.d}`, DAYS[dow(y, h.m, h.d)], h.name + (h.observed ? `, observed ${h.observed}` : "")]) },
      { h: `${y} in numbers`, p: [`${y} ${leap ? "is a leap year with 366 days, so February has 29 days" : "has 365 days"}. It starts on a ${DAYS[dow(y, 1, 1)]} and ends on a ${DAYS[dow(y, 12, 31)]}. There are ${wk} weekdays. Federal offices close on ${off} of them, which leaves ${wk - off} working days.${dow(y + 1, 1, 1) === 6 ? ` The count includes Friday, December 31, when New Year's Day ${y + 1} is observed.` : dow(y, 1, 1) === 6 ? ` New Year's Day is not in the count, because it falls on a Saturday and is observed on December 31, ${y - 1}.` : ""}`, `${long.length} of the ${fed.length} holidays create a three day weekend on the federal schedule. Check with your own employer or school, because many do not close for all of them.`] },
      { h: "One page or twelve", p: ["The one page calendar is best for seeing the whole year and counting weeks. For writing appointments, print the monthly pages, which have room in every square."] },
    ],
  };
}
const planners: Page[] = [
  { cat: "calendars", slug: "blank-calendar", kind: "blank", opts: {}, name: "Blank calendar", group: "Planners", h1: "Blank monthly calendar", title: "Blank Calendar Template: Free Printable PDF", lead: "An empty month with no dates, ready for any month of any year.", desc: "Free printable blank calendar with five weeks and no dates. Landscape or portrait, with or without a notes area, Letter or A4 PDF.",
    variants: [{ id: "landscape", label: "Landscape", opts: {} }, { id: "portrait", label: "Portrait", opts: { turn: "portrait" } }, { id: "notes", label: "With notes", opts: { turn: "portrait", notes: "yes" } }, { id: "monday", label: "Monday start", opts: { start: "mon" } }],
    body: [{ h: "How to number it", p: ["Find the weekday of the first, write 1 in that square and count on from there. The grid has five rows, which covers most months. When a month needs a sixth row, write the last one or two dates in the same square as the week before, like 23/30."] }, { h: "Good uses for a calendar without dates", p: ["Teachers use blank months for calendar time, where children add one number each morning. It also works as a chore chart, a reading log or a workout plan, where the pattern matters and the dates do not.", "Laminate one copy and write on it with a dry erase marker, and one sheet lasts all year."] }] },
  { cat: "calendars", slug: "weekly-planner", kind: "week", opts: {}, name: "Weekly planner", group: "Planners", h1: "Weekly planner", title: "Weekly Planner Template: Free Printable PDF", lead: "Seven days side by side, with open lines or a row for every hour.", desc: "Free printable weekly planner on one landscape page. Choose open lines or hourly rows from 7 am, Monday or Sunday start, Letter or A4 PDF.",
    variants: [{ id: "lines", label: "Open lines", opts: {} }, { id: "hourly", label: "Every hour", opts: { hours: "yes" } }, { id: "sunday", label: "Sunday start", opts: { start: "sun" } }],
    body: [{ h: "Open lines or hourly rows", p: ["Use open lines when your days are lists: errands, homework, meals. Use hourly rows when your days are appointments. The hourly version runs from 7 am to 8 pm."] }, { h: "A ten minute weekly setup", p: ["Write fixed appointments first. Then choose the three things that must happen this week and give each one a day. Leave one evening blank, because something always moves."] }] },
  { cat: "calendars", slug: "daily-planner", kind: "day", opts: {}, name: "Daily planner", group: "Planners", h1: "Daily planner", title: "Daily Planner Template: Free Printable PDF", lead: "One page for the day: a schedule, three priorities, a to-do list and notes.", desc: "Free printable daily planner with an hourly schedule, top three priorities, to-do list and notes. Choose your first hour, Letter or A4 PDF.",
    variants: [{ id: "6am", label: "Starts at 6 am", opts: {} }, { id: "8am", label: "Starts at 8 am", opts: { from: 8 } }, { id: "5am", label: "Starts at 5 am", opts: { from: 5 } }],
    body: [{ h: "Fill in the top three first", p: ["Write three things that would make the day a success, then place them in the schedule before anything else. The to-do list is for everything that can slide to tomorrow."] }, { h: "Printing a stack", p: ["In the print window, set the number of copies to 30 for a month of pages. Punch holes or clip them to a board, and keep finished days at the back."] }] },
  { cat: "calendars", slug: "to-do-list", kind: "todo", opts: {}, name: "To-do list", group: "Planners", h1: "To-do list", title: "To-Do List Template: Free Printable PDF", lead: "A clean checklist with your own heading, in one or two columns.", desc: "Free printable to-do list with checkboxes. Type your own heading, pick one or two columns, and print on Letter or A4.",
    variants: [{ id: "one", label: "One column", opts: {} }, { id: "two", label: "Two columns", opts: { cols: 2 } }, { id: "groceries", label: "Grocery list", opts: { title: "Groceries", cols: 2 } }, { id: "packing", label: "Packing list", opts: { title: "Packing list", cols: 2 } }],
    body: [{ h: "Make it any checklist", p: ["Change the heading to Groceries, Packing list, Chores or a child's name. One column leaves room for details, and two columns fit about fifty short items."] }, { h: "Write tasks you can finish", p: ["Start each line with a verb and make it small enough for one sitting. Call the plumber is a task. Fix the bathroom is a project, and it belongs on its own list."] }] },
  { cat: "calendars", slug: "habit-tracker", kind: "habit", opts: {}, name: "Habit tracker", group: "Planners", h1: "Monthly habit tracker", title: "Habit Tracker: Free Printable PDF", lead: "A month of small squares for up to twenty habits.", desc: "Free printable monthly habit tracker with 31 days and room for 5 to 20 habits. Landscape, Letter or A4 PDF.",
    variants: [{ id: "12", label: "12 habits", opts: {} }, { id: "6", label: "6 habits, larger squares", opts: { habits: 6 } }, { id: "20", label: "20 habits", opts: { habits: 20 } }],
    body: [{ h: "How to use it", p: ["Write one habit per row and color the square on each day you do it. Begin with two or three habits. A short list that gets filled in is more useful than a long one that does not."] }, { h: "Missed days", p: ["Leave missed squares empty and carry on the next day. At the end of the month the gaps show which days are hard, and that is the part worth changing."] }] },
];

// ---------- math
type M = [slug: string, name: string, title: string, skill: string, group: string, grade: string, lead: string, body: Block[]];
const G = { k: "Kindergarten", 1: "Grade 1", 2: "Grade 2", 3: "Grade 3", 4: "Grade 4", 5: "Grade 5" };
const arith: M[] = [
  ["addition-within-10", "Addition within 10", "Addition Worksheets Within 10", "add10", "Addition", G.k, "25 sums with totals up to 10 and an answer key.", [
    { h: "What it practices", p: ["Both numbers and the total stay between 0 and 10, so a child can check every answer on their fingers. This matches the kindergarten standard K.OA.A.2."] }, { h: "If a child is stuck", p: ["Put two small piles of buttons on the table and push them together. Say the sum out loud while doing it: four and three make seven. After a few problems, ask for the answer before the piles touch."] }]],
  ["addition-within-20", "Addition within 20", "Addition Worksheets Within 20", "add20", "Addition", G[1], "25 sums with totals up to 20 and an answer key.", [
    { h: "What it practices", p: ["Sums within 20 are the facts that all later addition depends on. Grade 1 works on strategies (1.OA.C.6) and grade 2 expects them from memory (2.OA.B.2)."] }, { h: "The make ten trick", p: ["For 8 + 5, take 2 from the 5 to turn the 8 into 10. Then 3 is left, so the answer is 13. Ask the child to circle every problem where this trick helps before solving the page."] }]],
  ["2-digit-addition-without-regrouping", "2-digit addition, no regrouping", "2-Digit Addition Without Regrouping Worksheets", "add2", "Addition", G[2], "25 two-digit sums where no column adds up to more than 9.", [
    { h: "What it practices", p: ["The ones never reach ten, so nothing is carried. It lets a child get used to lining up tens and ones before regrouping is added."] }, { h: "Watch the order", p: ["Ask the child to start with the ones column even though any order works here. The habit matters on the next sheet, where starting with the tens gives wrong answers."] }]],
  ["2-digit-addition-with-regrouping", "2-digit addition with regrouping", "2-Digit Addition With Regrouping Worksheets", "add2r", "Addition", G[2], "25 two-digit sums. Every one needs a carried ten.", [
    { h: "What it practices", p: ["In every problem the ones add up to 10 or more, so there is no guessing about when to carry. It supports fluency within 100 (2.NBT.B.5)."] }, { h: "The most common mistake", p: ["Children write the whole ones total under the line, so 47 + 38 becomes 715. Cover the tens column with a finger, add the ones, and ask how many tens are hiding in that answer."] }]],
  ["3-digit-addition-with-regrouping", "3-digit addition with regrouping", "3-Digit Addition With Regrouping Worksheets", "add3r", "Addition", G[3], "25 three-digit sums that carry at least once.", [
    { h: "What it practices", p: ["Each sum carries from the ones, and many carry from the tens as well. Adding within 1,000 is a grade 3 standard (3.NBT.A.2)."] }, { h: "Check by estimating", p: ["Before solving, round both numbers to the nearest hundred and add them in your head. If the written answer is far from the estimate, a carried digit was probably lost."] }]],
  ["subtraction-within-10", "Subtraction within 10", "Subtraction Worksheets Within 10", "sub10", "Subtraction", G.k, "25 take away problems that start from 10 or less.", [
    { h: "What it practices", p: ["First subtraction facts, small enough to act out with real objects. This is the other half of the kindergarten standard K.OA.A.2."] }, { h: "Say it as a story", p: ["Seven grapes, you ate two, how many are left? A short story makes it clear why the answer is smaller, which the minus sign alone does not."] }]],
  ["subtraction-within-20", "Subtraction within 20", "Subtraction Worksheets Within 20", "sub20", "Subtraction", G[1], "25 subtraction facts from 20 and below, with answers.", [
    { h: "What it practices", p: ["These are the facts behind all written subtraction. Children who know them can focus on the method later, when the numbers get larger."] }, { h: "Think addition", p: ["For 13 − 8, ask what goes with 8 to make 13. Most children know addition facts better, and this turns a hard question into an easy one."] }]],
  ["2-digit-subtraction-without-regrouping", "2-digit subtraction, no regrouping", "2-Digit Subtraction Without Regrouping Worksheets", "sub2", "Subtraction", G[2], "25 problems where no borrowing is needed.", [
    { h: "What it practices", p: ["The top digit is always large enough, so each column can be solved alone. Use it to teach the layout before borrowing."] }, { h: "Next step", p: ["When the page feels easy, print one sheet with regrouping and ask the child only to mark which problems need borrowing. Spotting it is half the skill."] }]],
  ["2-digit-subtraction-with-regrouping", "2-digit subtraction with regrouping", "2-Digit Subtraction With Regrouping Worksheets", "sub2r", "Subtraction", G[2], "25 problems. Every one needs a borrowed ten.", [
    { h: "What it practices", p: ["The ones digit on top is always smaller, so a ten has to be broken up every time. It supports fluency within 100 (2.NBT.B.5)."] }, { h: "The most common mistake", p: ["Many children subtract the smaller digit from the larger one, whichever is on top, so 52 − 38 becomes 26. Have them say the top number first: two take away eight, I need a ten."] }]],
  ["3-digit-subtraction-with-regrouping", "3-digit subtraction with regrouping", "3-Digit Subtraction With Regrouping Worksheets", "sub3r", "Subtraction", G[3], "25 three-digit problems that borrow at least once.", [
    { h: "What it practices", p: ["Each problem borrows from the tens, and some borrow twice. Subtracting within 1,000 is a grade 3 standard (3.NBT.A.2)."] }, { h: "Check with addition", p: ["Add the answer to the number that was taken away. It should give the top number again. Ask for this check on five problems of the child's choice."] }]],
  ["addition-and-subtraction-within-20", "Addition and subtraction mix", "Mixed Addition and Subtraction Worksheets", "addsub", "Mixed practice", G[1], "25 mixed facts within 20, so the sign has to be read.", [
    { h: "Why mix them", p: ["On a page of only addition, a child can stop reading the sign. Mixed problems bring that attention back, and tests are nearly always mixed."] }, { h: "A quick warm up", p: ["Give the child two colored pencils and ask them to circle every plus in one color and every minus in the other. Then solve. It takes a minute and prevents most careless errors."] }]],
  ["multiplication-facts-to-12", "Multiplication facts to 12", "Multiplication Facts Worksheets 0 to 12", "mul", "Multiplication", G[3], "25 random facts from 0 × 0 to 12 × 12.", [
    { h: "What it practices", p: ["Facts come from all the tables at once, so a child cannot count up from the one before. Knowing them from memory is expected by the end of grade 3 (3.OA.C.7)."] }, { h: "Find the weak spots", p: ["Circle the facts that took longer than three seconds. For most children these are a handful, such as 6 × 7, 7 × 8 and 8 × 9. Practice those on the single table pages and leave the rest alone."] }]],
  ["2-digit-by-1-digit-multiplication", "2-digit by 1-digit multiplication", "2-Digit by 1-Digit Multiplication Worksheets", "mul21", "Multiplication", G[4], "25 problems such as 47 × 6, with answers.", [
    { h: "What it practices", p: ["This is the first step from facts to written multiplication, and part of the grade 4 standard 4.NBT.B.5."] }, { h: "Split the number", p: ["For 47 × 6, work out 40 × 6 = 240 and 7 × 6 = 42, then add them. Children who can explain this rarely forget the carried digit in the short method."] }]],
  ["3-digit-by-1-digit-multiplication", "3-digit by 1-digit multiplication", "3-Digit by 1-Digit Multiplication Worksheets", "mul31", "Multiplication", G[4], "25 problems such as 384 × 7, with answers.", [
    { h: "What it practices", p: ["The same method as two digits with one more step, so any weak facts show up quickly."] }, { h: "Zeros in the middle", p: ["Numbers such as 406 catch many children. Remind them that 0 × 7 is 0, but the carried digit still has to be added and written down."] }]],
  ["2-digit-by-2-digit-multiplication", "2-digit by 2-digit multiplication", "2-Digit by 2-Digit Multiplication Worksheets", "mul22", "Multiplication", G[4], "20 problems with room to work, and an answer key.", [
    { h: "What it practices", p: ["Two partial products and one addition. There are fewer problems on this page so that the working fits under each one."] }, { h: "The missing zero", p: ["The second line multiplies by tens, so it starts with a zero. If answers come out far too small, that zero is usually missing. Estimating first, such as 50 × 30 for 48 × 32, makes the mistake easy to see."] }]],
  ["division-facts-to-12", "Division facts to 12", "Division Facts Worksheets to 12", "div", "Division", G[3], "45 division facts that match the times tables.", [
    { h: "What it practices", p: ["Every problem is a times table fact turned around, with no remainders. Grade 3 expects children to multiply and divide within 100 (3.OA.C.7)."] }, { h: "Use the fact family", p: ["For 56 ÷ 7, ask what times 7 makes 56. If the child cannot say, the multiplication fact is the one to practice, not the division."] }]],
  ["long-division-without-remainders", "Long division, no remainders", "Long Division Worksheets Without Remainders", "div21", "Division", G[4], "12 long division problems that come out even.", [
    { h: "What it practices", p: ["Every problem divides by one digit and ends in zero, so the child can tell when the work is right."] }, { h: "Keep the steps in order", p: ["Divide, multiply, subtract, bring down. Write the four words at the top of the page and tick them off for the first two problems."] }]],
  ["long-division-with-remainders", "Long division with remainders", "Long Division Worksheets With Remainders", "divr", "Division", G[4], "12 long division problems that all leave a remainder.", [
    { h: "What it practices", p: ["Dividing by one digit with something left over is part of the grade 4 standard 4.NBT.B.6. The key shows remainders as R, for example 11 R4."] }, { h: "Two checks", p: ["The remainder must be smaller than the number you divide by. Then multiply the answer by that number and add the remainder: you should be back at the start."] }]],
  ["mixed-math-facts", "Mixed facts, four operations", "Mixed Math Facts Worksheets", "mix", "Mixed practice", G[3], "45 short facts: plus, minus, times and divide.", [
    { h: "When to use it", p: ["Print it once a child has met all four operations. It works as a five minute warm up or a quick check after a school break."] }, { h: "Timing it", p: ["Let the child finish without a clock first. If you time later sheets, write the time down privately and compare it only with their own last result."] }]],
];
const arithPages: Page[] = arith.map(([slug, name, title, skill, group, grade, lead, body]) => ({
  cat: "math", slug, kind: "arithmetic", opts: { skill }, name, group, grade, h1: `${name} worksheets`, title: `${title}: Free PDF with Answers`, lead,
  desc: `${lead} Free printable PDF for ${grade.toLowerCase()}. Press New problems for as many different sheets as you need.`,
  variants: [1, 2, 3, 4].map((seed) => ({ id: `sheet-${seed}`, label: `Sheet ${seed}`, opts: { skill, seed } })), body,
}));

const TIPS: Record<number, string> = {
  2: "The 2 times table is doubling. If a child can add 7 + 7, they already know 2 × 7. Every answer is even.",
  3: "Add the digits of any answer in the 3 times table and you get 3, 6 or 9. For 27 that is 2 + 7 = 9. It is a quick way to catch a wrong answer.",
  4: "Double it, then double it again. For 4 × 7, double 7 is 14, and double 14 is 28.",
  5: "Answers end in 5 or 0 in turn. An odd number times 5 ends in 5, and an even number times 5 ends in 0. The minute marks on a clock show the same pattern.",
  6: "Six times an even number ends in that same number: 6 × 4 = 24, 6 × 8 = 48. For the others, take the 5 times answer and add one more group.",
  7: "Seven has no easy pattern, so learn the few that are left. If the other tables are known, only 7 × 7 = 49 is new. For 7 × 8, count 5, 6, 7, 8: 56 = 7 × 8.",
  8: "Double three times. For 8 × 6: 12, 24, 48. The last digits also go down in twos: 8, 6, 4, 2, 0.",
  9: "The digits of each answer up to 9 × 10 add up to 9, and the first digit is one less than the number you multiply by. So 9 × 7 starts with 6, and 6 + 3 makes 9: 63.",
  10: "Multiplying by 10 moves every digit one place to the left and fills the gap with a zero. It is worth saying it this way, because adding a zero stops working with decimals.",
  11: "Up to 11 × 9 the digit simply repeats. For 11 × 12, add the digits of 12 and put the total in the middle: 1, 3, 2.",
  12: "Split 12 into 10 and 2. For 12 × 7, take 70 and 14 to get 84. Dozens of eggs and inches in a foot give plenty of real examples.",
};
const tablePages: Page[] = Object.entries(TIPS).map(([k, tip]): Page => {
  const t = Number(k);
  return {
    cat: "math", slug: `${t}-times-table`, kind: "table", opts: { table: t }, name: `${t} times table`, group: "Times tables", grade: G[3],
    h1: `${t} times table`, title: `${t} Times Table: Free Printable Chart and Worksheet`, lead: `The ${t} times table from ${t} × 1 to ${t} × 12, with 36 practice problems below it.`,
    desc: `Free printable ${t} times table chart with 36 practice problems and an answer key. ${t} × 1 to ${t} × 12, Letter or A4 PDF.`,
    variants: [{ id: "mixed", label: "Mixed order", opts: { table: t } }, { id: "in-order", label: "In order", opts: { table: t, order: "inorder" } }, { id: "mixed-2", label: "Mixed order, sheet 2", opts: { table: t, seed: 2 } }],
    body: [
      { h: `A trick for the ${t}s`, p: [tip] },
      { h: `${t} times table answers`, p: [], rows: Array.from({ length: 4 }, (_, i) => [0, 4, 8].map((j) => `${t} × ${i + j + 1} = ${t * (i + j + 1)}`) as [string, string, string]) },
      { h: "How to use the sheet", p: ["Read the table aloud once, fold the top part back so it is hidden, and fill in the blanks. Start with the in order version and move to mixed order when it feels automatic. Five minutes a day works better than one long session."] },
    ],
  };
});

const chartPage = (slug: string, name: string, opts: Opts, lead: string, body: Block[], title = name): Page => ({
  cat: "math", slug, kind: "chart", opts, name, group: "Multiplication charts", grade: G[3], h1: name, title: `${title}: Free Printable PDF`, lead, desc: `${lead} Free PDF on Letter or A4, full, partly filled or empty.`,
  variants: [{ id: "full", label: "Filled in", opts: { ...opts, fill: "full" } }, { id: "some", label: "Some missing", opts: { ...opts, fill: "some" } }, { id: "blank", label: "Empty grid", opts: { ...opts, fill: "blank" } }], body,
});
const charts: Page[] = [
  chartPage("multiplication-chart-1-12", "Multiplication chart 1 to 12", { size: 12 }, "Every product up to 12 × 12 on one page, with square numbers in red.", [
    { h: "Reading the chart", p: ["Find one number on the left edge and the other along the top. The square where the row and the column meet is the answer. It works for division too: go along the 7 row to 56, look up, and 56 ÷ 7 is 8."] },
    { h: "Why the diagonal is red", p: ["The red numbers are a number times itself: 1, 4, 9, 16 and so on. The chart mirrors itself across that line, because 3 × 8 and 8 × 3 are the same. Once a child sees this, there is only about half as much to learn."] }], "Multiplication Chart 1 to 12"),
  chartPage("multiplication-chart-1-10", "Multiplication chart 1 to 10", { size: 10 }, "The basic chart up to 10 × 10, with large numbers that are easy to read.", [
    { h: "When to choose this one", p: ["Start here if the tables are new. There are fewer numbers, and the squares are big enough to read from across a desk."] },
    { h: "A five day plan", p: ["Color the 1, 2, 5 and 10 rows on the first day, since most children know them. Add the 3s and 4s, then the 9s. What is left uncolored is a small group in the middle, and that is all that needs real practice."] }], "Multiplication Chart 1 to 10"),
  chartPage("multiplication-chart-1-15", "Multiplication chart 1 to 15", { size: 15 }, "Products up to 15 × 15 for children who already know the basics.", [
    { h: "Why go to 15", p: ["The 15s turn up with clocks and money: 15 minutes is a quarter of an hour, and four of them make 60. The 13s and 14s are useful for checking long multiplication."] },
    { h: "Mental math with it", p: ["Cover the last three columns and work them out by splitting. For 13 × 7, take 70 and 21. Then uncover the column and check."] }], "Multiplication Chart 1 to 15"),
  chartPage("multiplication-chart-1-20", "Multiplication chart 1 to 20", { size: 20 }, "All 400 products up to 20 × 20 on a landscape page.", [
    { h: "Who it is for", p: ["This is a reference for older students and adults. It is handy for long division, fractions and finding common multiples without a calculator."] },
    { h: "Finding common multiples", p: ["Run one finger along the 8 row and another along the 12 row. The first number that appears in both is 24, the least common multiple."] }], "Multiplication Chart 1 to 20"),
  { ...chartPage("blank-multiplication-chart", "Blank multiplication chart", { size: 12, fill: "blank" }, "An empty 12 × 12 grid to fill in from memory.", [
    { h: "Ways to fill it in", p: ["Go row by row for steady practice, or let the child fill in the facts they know in any order. The second way shows you exactly which facts are missing."] },
    { h: "Track progress", p: ["Print a few copies and keep the finished ones. Doing the same grid again after two weeks gives an honest picture of what has stuck."] }], "Blank Multiplication Chart"),
    variants: [{ id: "12", label: "Empty 12 × 12", opts: { size: 12, fill: "blank" } }, { id: "10", label: "Empty 10 × 10", opts: { size: 10, fill: "blank" } }, { id: "some", label: "Half filled in", opts: { size: 12, fill: "some" } }] },
];

const hund = (slug: string, name: string, opts: Opts, grade: string, lead: string, body: Block[]): Page => ({
  cat: "math", slug, kind: "hundred", opts, name, group: "Number charts", grade, h1: name, title: `${name}: Free Printable PDF`, lead, desc: `${lead} Free printable PDF, Letter or A4.`,
  variants: [{ id: "main", label: opts.step ? "Highlighted" : opts.fill === "blank" ? "Empty" : "Filled in", opts }, { id: "missing", label: "Some missing", opts: { ...opts, fill: "some", seed: 1 } }, opts.fill === "blank" ? { id: "full", label: "Filled in", opts: { ...opts, fill: "full" } } : { id: "empty", label: "Empty grid", opts: { ...opts, fill: "blank", step: 0 } }], body,
});
const numbers: Page[] = [
  hund("hundreds-chart", "Hundreds chart", { max: 100 }, G.k, "Numbers 1 to 100 in rows of ten.", [{ h: "What children notice", p: ["Moving right adds one and moving down adds ten. Put a counter on 34 and ask for ten more. Soon they move it down without counting."] }, { h: "Three quick games", p: ["Cover five numbers with buttons and ask which are hidden. Say a number and race to point at it. Or cut a copy into pieces and put it back together like a puzzle."] }]),
  hund("120-chart", "120 chart", { max: 120 }, G[1], "Numbers 1 to 120 in rows of ten.", [{ h: "Why 120", p: ["Grade 1 is expected to count, read and write numbers to 120 (1.NBT.A.1). Going past 100 matters, because many children say one hundred ten straight after one hundred nine, but write 10010."] }, { h: "Crossing one hundred", p: ["Cover the last two rows and ask the child to carry on from 98 out loud. Uncover one square at a time to check."] }]),
  hund("blank-hundreds-chart", "Blank hundreds chart", { max: 100, fill: "blank" }, G.k, "An empty 10 × 10 grid for writing 1 to 100.", [{ h: "Filling it in", p: ["Write row by row for counting practice, or column by column to see that the ones digit stays the same. Reversed digits show up clearly in columns."] }, { h: "Other uses", p: ["The same grid works for percentages: color 25 squares for 25 percent. It also works for pixel pictures."] }]),
  hund("counting-by-2s", "Counting by 2s chart", { max: 100, step: 2 }, G[1], "A hundreds chart with every second number highlighted.", [{ h: "The pattern", p: ["The yellow numbers are the even ones, and they always end in 0, 2, 4, 6 or 8. Everything left white is odd."] }, { h: "Make it real", p: ["Count shoes, eyes or socks in pairs. Counting by 2s is also the 2 times table in disguise, so it pays off again in grade 3."] }]),
  hund("counting-by-5s", "Counting by 5s chart", { max: 100, step: 5 }, G[2], "A hundreds chart with every fifth number highlighted.", [{ h: "The pattern", p: ["Two straight columns light up: one ends in 5 and the other in 0. Skip counting by 5s is part of the grade 2 standard 2.NBT.A.2."] }, { h: "Clocks and nickels", p: ["Once this is easy, move to a clock face. Each big number is five minutes, so counting by 5s to 60 is how children learn to read the minute hand."] }]),
  hund("counting-by-10s", "Counting by 10s chart", { max: 100, step: 10 }, G.k, "A hundreds chart with the tens highlighted.", [{ h: "The pattern", p: ["Only the last column is yellow. Counting to 100 by tens is a kindergarten standard (K.CC.A.1), and most children manage it before they can count there by ones."] }, { h: "Start somewhere else", p: ["Put a finger on 7 and go down: 17, 27, 37. Counting by tens from any number is the step that makes mental addition easy."] }]),
];
const one = (slug: string, kind: string, name: string, title: string, group: string, grade: string, opts: Opts, lead: string, variants: Variant[], body: Block[], cat: Cat = "math", h1 = name): Page => ({ cat, slug, kind, opts, name, group, grade: grade || undefined, h1, title: `${title}: Free Printable PDF`, lead, desc: `${lead} Free to print on Letter or A4.`, variants, body });
const v = (id: string, label: string, opts: Opts): Variant => ({ id, label, opts });
const clockPage = (slug: string, word: string, step: number, grade: string, p1: string, h2: string, p2: string) => one(slug, "clocks", `Telling time to the ${word}`, `Telling Time to the ${word.replace(/\b\w/g, (c) => c.toUpperCase())} Worksheets`, "Telling time", grade, { step }, `Nine clock faces to read to the ${word}, with an answer key.`,
  [v("read", "Write the time", { step }), v("draw", "Draw the hands", { step, task: "draw" }), v("read-2", "Write the time, sheet 2", { step, seed: 2 })], [{ h: "What it practices", p: [p1] }, { h: h2, p: [p2] }], "math", `Telling time to the ${word}`);
const others: Page[] = [
  clockPage("telling-time-to-the-hour", "hour", 60, G[1], "The minute hand always points at 12, so the only job is to read the short hand. Grade 1 covers hours and half hours (1.MD.B.3).", "Short hand first", "Cover the long hand with a fingertip and ask what hour it is. Reading the short hand alone prevents the habit of mixing the two hands up."),
  clockPage("telling-time-to-the-half-hour", "half hour", 30, G[1], "Times are on the hour or half past. At half past, the short hand sits between two numbers.", "Which hour is it", "At 4:30 the short hand is halfway from 4 to 5. The hour is the number it has already passed. Ask: has it reached 5 yet?"),
  clockPage("telling-time-to-the-quarter-hour", "quarter hour", 15, G[2], "Times end in 00, 15, 30 or 45. It is a good place to teach quarter past and quarter to.", "Cut a clock in four", "Draw a line from 12 to 6 and another from 9 to 3. Each slice is 15 minutes, which also gives a first picture of fractions."),
  clockPage("telling-time-to-five-minutes", "nearest five minutes", 5, G[2], "The minute hand can point at any number. Reading time to five minutes is a grade 2 standard (2.MD.C.7).", "Count around the clock", "Start at 12 and count by fives while touching each number. After a while, use 3, 6 and 9 as anchors for 15, 30 and 45 and count from the closest one."),
  clockPage("telling-time-to-the-minute", "minute", 1, G[3], "The minute hand can stop between the numbers, so every small mark counts. This is the grade 3 level (3.MD.A.1).", "Count on from the last number", "If the long hand is two marks past the 7, say 35, 36, 37. Counting on is faster and safer than starting at the top each time."),
  one("place-value-chart", "place", "Place value chart", "Place Value Chart", "Number charts", G[2], {}, "Ones, tens, hundreds and thousands, with six empty rows.", [v("thousands", "To thousands", {}), v("one-row", "Two large rows", { rows: 2 })], [{ h: "How to use it", p: ["Write a number with one digit in each column, then say what each digit is worth. In 3,052 the 5 means five tens, or 50."] }, { h: "Zero holds the place", p: ["Ask the child to write three thousand fifty two. If they write 352, the chart shows the empty hundreds column, and that is where the zero goes."] }]),
  one("place-value-chart-to-millions", "place", "Place value chart to millions", "Place Value Chart to Millions", "Number charts", G[4], { range: "millions" }, "Seven columns from ones to millions, with six empty rows.", [v("six-rows", "Six rows", { range: "millions" }), v("ten-rows", "Ten rows", { range: "millions", rows: 10 })], [{ h: "Reading large numbers", p: ["Read the number in groups of three. For 4,208,315, say the millions, then two hundred eight thousand, then three hundred fifteen. Grade 4 works with numbers to 1,000,000 (4.NBT.A.2)."] }, { h: "Ten times larger", p: ["Write a 6 in the tens column and another in the hundreds. Each step to the left is worth ten times more, and that one idea explains the whole chart."] }]),
  one("decimal-place-value-chart", "place", "Decimal place value chart", "Decimal Place Value Chart", "Number charts", G[5], { range: "decimals" }, "Hundreds to thousandths, with the decimal point already in place.", [v("six-rows", "Six rows", { range: "decimals" }), v("ten-rows", "Ten rows", { range: "decimals", rows: 10 })], [{ h: "Comparing decimals", p: ["Write 0.5 and 0.45 in two rows, one under the other. In the tenths column, 5 is more than 4, so 0.5 is larger even though 0.45 has more digits. Grade 5 reads and compares decimals to thousandths (5.NBT.A.3)."] }, { h: "Multiplying by ten", p: ["Copy a number to the next row with every digit moved one column to the left. The point stays where it is and the digits move."] }]),
  one("fraction-strips", "fractions", "Fraction strips", "Fraction Strips", "Fractions", G[3], {}, "One whole down to twelfths, lined up for comparing.", [v("labels", "With labels", {}), v("no-labels", "Without labels", { labels: "no" })], [{ h: "Comparing and matching", p: ["Put a ruler straight down the page. Wherever two strips have a cut in the same place, the fractions are equal: 1/2, 2/4, 3/6, 4/8, 5/10 and 6/12 all line up. Equivalent fractions are a grade 3 topic (3.NF.A.3)."] }, { h: "Cut them out", p: ["Print on heavy paper and cut along the lines. Children can build one whole out of different pieces, and see why 1/8 is smaller than 1/6."] }]),
  one("number-line-to-20", "numberline", "Number line 0 to 20", "Number Line to 20", "Number charts", G[1], {}, "Six number lines from 0 to 20 on one page.", [v("to-20", "0 to 20", {}), v("to-10", "0 to 10", { span: 10 }), v("to-100", "0 to 100 by 5s", { span: 20, step: 5 })], [{ h: "Adding and subtracting by jumps", p: ["Start at the first number and draw one jump for each step. For 8 + 5, start on 8 and land on 13. For subtraction, jump to the left."] }, { h: "A common slip", p: ["Children often count the starting number as one. Remind them that the first jump ends on the next number."] }]),
  one("number-line-with-negatives", "numberline", "Number line with negatives", "Number Line With Negative Numbers", "Number charts", "Grade 6", { from: -10, span: 20 }, "Six number lines from −10 to 10 on one page.", [v("to-10", "−10 to 10", { from: -10, span: 20 }), v("to-5", "−5 to 5", { from: -5, span: 10 }), v("to-15", "−15 to 15", { from: -15, span: 30 })], [{ h: "Working with negative numbers", p: ["Adding moves right and subtracting moves left, also below zero. From −3, adding 5 lands on 2. Negative numbers are introduced in grade 6 (6.NS.C.5)."] }, { h: "Which is smaller", p: ["−8 is smaller than −2 because it is further left. A thermometer turned on its side shows the same thing."] }]),
];

// ---------- paper
const P = (slug: string, kind: string, name: string, title: string, group: string, opts: Opts, lead: string, variants: Variant[], h: string, p: string, h2: string, p2: string) => one(slug, kind, name, title, group, "", opts, lead, variants, [{ h, p: [p] }, { h: h2, p: [p2] }], "paper");
const colors = (o: Opts) => [v("blue", "Blue lines", o), v("gray", "Gray lines", { ...o, color: "gray" }), v("black", "Black lines", { ...o, color: "black" })];
const SCALE = "Set the print window to Actual size or 100 percent. Fit to page shrinks the sheet by a few percent, and the squares will no longer measure what they should.";
const ruled = (o: Opts) => [v("margin", "With margin", o), v("no-margin", "Without margin", { ...o, margin: "no" }), v("gray", "Gray lines", { ...o, color: "gray" })];
const papers: Page[] = [
  P("college-ruled-paper", "lined", "College ruled paper", "College Ruled Paper", "Lined paper", { rule: "college" }, "Lines 9/32 inch apart, the standard for middle school and up.", ruled({ rule: "college" }), "College or wide ruled", "College ruled lines are 9/32 inch (7.1 mm) apart and wide ruled lines are 11/32 inch (8.7 mm). College ruled fits about six more lines on a page, so it suits smaller handwriting.", "Printing both sides", "Choose two-sided printing and flip on the long edge. The red margin will be on the left on both sides, like in a notebook."),
  P("wide-ruled-paper", "lined", "Wide ruled paper", "Wide Ruled Paper", "Lined paper", { rule: "wide" }, "Lines 11/32 inch apart, the usual choice for elementary school.", ruled({ rule: "wide" }), "Who uses wide ruled", "Most schools ask for wide ruled from about grade 3 to grade 5, after primary paper with a dashed middle line. The extra space also helps anyone with large handwriting.", "For essays in pencil", "Write on every second line for a first draft. There is room for corrections above each line, and the final copy can go on every line."),
  P("narrow-ruled-paper", "lined", "Narrow ruled paper", "Narrow Ruled Paper", "Lined paper", { rule: "narrow" }, "Lines 1/4 inch apart, for small handwriting.", ruled({ rule: "narrow" }), "How tight is it", "Narrow ruled lines are 1/4 inch (6.4 mm) apart. A Letter page fits 38 lines, against 34 on college ruled.", "A pen that fits", "Fine tips of 0.5 mm or less work best. Thick gel pens fill the space between the lines and make notes hard to read."),
  P("graph-paper-quarter-inch", "graph", "1/4 inch graph paper", "1/4 Inch Graph Paper", "Graph paper", { grid: "quarter" }, "Four squares to the inch, the most common graph paper in US schools.", [...colors({ grid: "quarter" }).slice(0, 2), v("heavy", "Heavier line every 4", { grid: "quarter", heavy: 4 })], "Get the size right", SCALE + " Measure four squares with a ruler: they should be exactly one inch.", "Floor plans", "At 1/4 inch scale, one square stands for one foot. A Letter page then holds a room up to about 32 by 42 feet."),
  P("graph-paper-half-inch", "graph", "1/2 inch graph paper", "1/2 Inch Graph Paper", "Graph paper", { grid: "half" }, "Large squares for young children and big numbers.", colors({ grid: "half" }), "One digit per square", "Put one digit in each square and columns stay straight in long addition and division. It is a simple fix for children whose numbers drift.", "Print at full size", SCALE),
  P("graph-paper-1-inch", "graph", "1 inch graph paper", "1 Inch Graph Paper", "Graph paper", { grid: "1in" }, "One inch squares for quilting, crafts and game maps.", colors({ grid: "1in" }), "Quilts and patterns", "Each square is exactly one inch, so you can draw a block at full size and cut it out as a template.", "Game maps", "Tabletop games often use one inch for five feet. Print several pages and tape them together along the outer lines. " + SCALE),
  P("engineering-graph-paper", "graph", "Engineering graph paper", "Engineering Graph Paper, 5 Squares per Inch", "Graph paper", { grid: "fifth", heavy: 5 }, "Five squares to the inch with a heavier line at every inch.", colors({ grid: "fifth", heavy: 5 }), "Why five to the inch", "One small square is 0.2 inch, so measurements in tenths and fifths land on a line. The heavier lines mark full inches and make it easy to count.", "Print at full size", SCALE),
  P("metric-graph-paper-1-cm", "graph", "1 cm graph paper", "1 cm Graph Paper", "Graph paper", { grid: "cm" }, "Centimeter squares for science and geometry.", colors({ grid: "cm" }), "Area by counting", "Every square is one square centimeter. Draw a shape, count the whole squares, then match up the part squares to estimate its area.", "Print at full size", SCALE + " Ten squares should measure 10 cm."),
  P("graph-paper-5-mm", "graph", "5 mm graph paper", "5 mm Graph Paper", "Graph paper", { grid: "5mm" }, "Half centimeter squares, the standard in most of Europe.", [...colors({ grid: "5mm" }).slice(0, 2), v("heavy", "Heavier line every 10", { grid: "5mm", heavy: 10 })], "5 mm or 1/4 inch", "They look alike, but 1/4 inch is 6.35 mm. Use 5 mm for metric work, and 1/4 inch when the assignment gives sizes in inches.", "Print at full size", SCALE),
  P("coordinate-plane", "graph", "Coordinate plane graph paper", "Coordinate Plane Graph Paper", "Graph paper", { grid: "quarter", axes: "yes" }, "Graph paper with X and Y axes through the middle.", [v("quarter", "1/4 inch squares", { grid: "quarter", axes: "yes" }), v("cm", "1 cm squares", { grid: "cm", axes: "yes" }), v("half", "1/2 inch squares", { grid: "half", axes: "yes" })], "Plotting points", "Go along the X axis first, then up or down. The point (3, −2) is three squares right and two squares down. Plotting points in the first quadrant starts in grade 5 (5.G.A.1).", "Choose your own scale", "The axes have no numbers, so one square can stand for 1, 5 or 100. Write the scale next to each axis before you draw."),
  P("dot-grid-paper", "dots", "Dot grid paper", "Dot Grid Paper", "Dot and special paper", {}, "Dots 5 mm apart, the spacing used in most bullet journals.", [v("5mm", "5 mm, gray", {}), v("quarter", "1/4 inch, gray", { grid: "quarter" }), v("blue", "5 mm, blue", { color: "blue" })], "Why dots", "The dots guide your writing and drawing, then disappear behind it. You get straight lines without the cage of a full grid.", "Trying a journal layout", "Test a layout on printed pages before you put it in a good notebook. Letter paper is larger than a typical A5 journal, so fold it in half for a similar size."),
  P("isometric-graph-paper", "iso", "Isometric graph paper", "Isometric Graph Paper", "Dot and special paper", {}, "A triangle grid with 1/4 inch sides for drawing in 3D.", colors({}), "Draw your first cube", "Draw a Y with three equal arms along the lines. Then close each side with lines parallel to the arms. Every edge of the cube follows the grid.", "What it is good for", "Use it for 3D letters, buildings, pipe sketches and the block drawings that appear in middle school geometry."),
  P("hexagon-graph-paper", "hex", "Hexagon graph paper", "Hexagon Graph Paper", "Dot and special paper", {}, "Regular hexagons in two sizes for maps, chemistry and quilts.", [v("large", "1/4 inch sides", {}), v("small", "1/8 inch sides", { size: "small" }), v("gray", "1/4 inch, gray", { color: "gray" })], "Game maps", "On a hex map the center of every neighbor is the same distance away, so movement is fair in all directions. On squares, diagonal steps are longer.", "Organic chemistry", "The small hexagons are the right shape for benzene rings. Draw the molecule over them and the angles stay even."),
  P("blank-sheet-music", "music", "Blank sheet music", "Blank Sheet Music", "Dot and special paper", {}, "Twelve empty staves across the page, without clefs.", [v("12", "12 staves", {}), v("10", "10 staves", { staves: 10 }), v("8", "8 staves, wide gaps", { staves: 8 })], "How many staves", "Twelve staves fit a full melody on one page. Choose eight if you write lyrics or chord names between the lines.", "For beginners", "Have students draw the clef at the start of each line. Drawing it ten times teaches where the G line is better than any explanation."),
  P("cornell-notes", "cornell", "Cornell notes template", "Cornell Notes Template", "Note taking", {}, "A notes column, a cue column and a summary box.", [v("lined", "Ruled notes", {}), v("blank", "Blank notes", { lines: "no" }), v("gray", "Gray lines", { color: "gray" })], "How the three parts work", "Take notes in the large column during class. Soon after, write questions or key words in the narrow column. Then sum up the page in two or three sentences at the bottom.", "Studying from it", "Cover the notes, read the cues and answer out loud. Testing yourself like this is the point of the layout, and it does more than reading the page again."),
];

// ---------- writing
const W = (slug: string, kind: string, name: string, title: string, group: string, grade: string, opts: Opts, lead: string, variants: Variant[], h: string, p: string, h2: string, p2: string) => one(slug, kind, name, title, group, grade, opts, lead, variants, [{ h, p: [p] }, { h: h2, p: [p2] }], "writing");
const writing: Page[] = [
  W("name-tracing", "name", "Name tracing", "Name Tracing Worksheet", "Tracing", "Preschool", {}, "Type any name and print a tracing sheet for it.", [v("example", "Example: Olivia", {}), v("liam", "Example: Liam", { text: "Liam" })], "Why start with the name", "A child's own name is usually the first word they want to write. Use a capital for the first letter and lowercase for the rest, as teachers will expect.", "How to practice", "Trace two lines, then write one line without help. Stop while it still feels easy. Names up to 14 letters fit on the page."),
  W("alphabet-tracing-capital-letters", "trace", "Capital letter tracing", "Alphabet Tracing Worksheet, Capital Letters", "Tracing", "Preschool", { set: "upper" }, "All 26 capital letters on three pages.", [v("az", "A to Z", { set: "upper" })], "Start with the straight ones", "L, T, E, F, H and I use only straight lines, so they are easier than S or B. You do not have to go in alphabetical order.", "Pencil grip", "Short pencils and broken crayons make a child hold them with the fingertips. Trace each letter with a finger first, then with the pencil."),
  W("alphabet-tracing-lowercase-letters", "trace", "Lowercase letter tracing", "Alphabet Tracing Worksheet, Lowercase Letters", "Tracing", G.k, { set: "lower" }, "All 26 lowercase letters on three pages.", [v("az", "a to z", { set: "lower" })], "Teach them in families", "The letters c, o, a, d, g and q all begin with the same curve. Practice them together and the movement carries over from one to the next.", "Mixing up b and d", "Most children reverse these at first, and it usually fades by the end of grade 1 or 2. It helps to write b starting with the stick and d starting with the curve."),
  W("number-tracing", "trace", "Number tracing 0 to 9", "Number Tracing Worksheet 0 to 9", "Tracing", "Preschool", { set: "numbers" }, "The digits 0 to 9 with lines to practice on.", [v("0-9", "0 to 9", { set: "numbers" })], "Start at the top", "Every digit starts at the top. Children who begin 2, 3 or 7 at the bottom often write them backwards.", "Count while tracing", "Say the number, trace it, then put that many buttons next to it. The shape and the amount are learned together."),
  W("primary-writing-paper", "handwriting", "Primary writing paper", "Primary Writing Paper", "Writing paper", G.k, {}, "Blue top line, dashed middle line and red baseline.", [v("half", "1/2 inch lines", {}), v("large", "3/4 inch lines", { height: "large" }), v("small", "3/8 inch lines", { height: "small" })], "Which size to choose", "Start with 3/4 inch lines in preschool and kindergarten, move to 1/2 inch in grade 1 and 3/8 inch in grade 2. If letters keep spilling over, go back one size.", "How the lines work", "Capitals touch the blue line and sit on the red one. Small letters such as a and e reach only the dashed line."),
  W("writing-paper-with-picture-box", "handwriting", "Writing paper with picture box", "Writing Paper With Picture Box", "Writing paper", G[1], { picture: "yes" }, "Space to draw on top and lines for the story below.", [v("half", "1/2 inch lines", { picture: "yes" }), v("large", "3/4 inch lines", { picture: "yes", height: "large" }), v("small", "3/8 inch lines", { picture: "yes", height: "small" })], "Draw first", "Let the child draw before writing. The picture holds the idea still while they work on spelling and spacing.", "Prompts that work", "Try these: the best part of my day, how to make a sandwich, or an animal I would like to be. Ask for one sentence first, then one more."),
];
const WORDS: Record<string, [string, string]> = {
  A: ["apple, ant, alligator", "Two slanted lines from the top point down, then one line across."], B: ["ball, bear, banana", "One straight line down, then two bumps that meet in the middle."], C: ["cat, cup, carrot", "Start just below the top line and curve back to the left."], D: ["dog, duck, door", "A straight line down, then one big curve from top to bottom."], E: ["egg, elephant, elbow", "One line down and three lines across, with the middle one shorter."], F: ["fish, fox, feather", "Like E without the bottom line."], G: ["goat, grapes, gate", "Make a C, then add a short line going in."], H: ["hat, horse, house", "Two lines down with a bridge between them."], I: ["igloo, insect, ink", "One line down with a short line on the top and the bottom."], J: ["jam, jacket, juice", "Straight down, then hook to the left."], K: ["kite, key, kitten", "One line down, then one slant in and one slant out."], L: ["lion, leaf, lamp", "One line down and one line across the bottom."], M: ["moon, mouse, milk", "Down, then back to the top for a valley and the last line down."], N: ["nest, nose, nut", "Two lines down joined by a slant."], O: ["octopus, otter, olive", "Start at the top and go round to the left until it closes."], P: ["pig, pencil, pear", "A line down, then one bump at the top."], Q: ["queen, quilt, quail", "Make an O, then add a short tail."], R: ["rabbit, rain, ring", "Make a P, then kick out a leg."], S: ["sun, sock, snake", "Curve left, then curve right, all in one stroke."], T: ["tiger, tent, turtle", "One line down and one line across the top."], U: ["umbrella, under, up", "Down, around the bottom and back up."], V: ["van, violin, vest", "Slant down to a point and slant back up."], W: ["whale, web, watch", "Two Vs side by side."], X: ["fox, box, six", "Two slants that cross in the middle."], Y: ["yarn, yogurt, yellow", "A small V on top, then a line down from its point."], Z: ["zebra, zipper, zoo", "Across, slant down to the left, and across again."],
};
const letters: Page[] = Object.entries(WORDS).map(([L, [words, how]]) => ({
  ...W(`letter-${L.toLowerCase()}-tracing`, "trace", `Letter ${L} tracing`, `Letter ${L} Tracing Worksheet`, "Single letters", "Preschool", { set: "letter", text: L }, `Trace capital ${L} and lowercase ${L.toLowerCase()}, then write your own.`, [v("sheet", `${L} and ${L.toLowerCase()}`, { set: "letter", text: L })], `How to write capital ${L}`, how, L === "X" ? "Words with X" : `Words that start with ${L}`, `Say them together while tracing: ${words}. ${L === "X" ? "Very few words start with X, so listen for the sound at the end." : "Ask the child to find one more thing in the room with the same first sound."}`),
}));

// ---------- release queue: one page a day, letters first with 2028 months in between
const queue: Page[] = [];
for (let i = 0; i < 26; i++) {
  queue.push(letters[i]);
  if (i % 2 && i < 24) queue.push(monthPage(2028, (i + 1) / 2));
}
const day0 = Date.parse(SITE.queueStart + "T00:00:00Z");
queue.forEach((p, i) => (p.publish = new Date(day0 + i * 864e5).toISOString().slice(0, 10)));

export const ALL: Page[] = [...MONTHS.map((_, i) => monthPage(2027, i + 1)), yearPage(2027), yearPage(2028), ...planners, ...charts, ...tablePages, ...arithPages, ...others.filter((p) => p.group !== "Number charts"), ...numbers, ...others.filter((p) => p.group === "Number charts"), ...papers, ...writing, ...queue];
const today = new Date().toISOString().slice(0, 10);
/** Pages whose release day has come. The daily build picks up new ones by itself. */
export const PAGES = ALL.filter((p) => !p.publish || p.publish <= today);
export const inCat = (c: Cat) => PAGES.filter((p) => p.cat === c);
export const find = (cat: string, slug: string) => PAGES.find((p) => p.cat === cat && p.slug === slug);
export const groups = (ps: Page[]) => [...new Set(ps.map((p) => p.group))].map((g) => ({ g, items: ps.filter((p) => p.group === g) }));
export function related(p: Page): Page[] {
  const same = PAGES.filter((q) => q !== p && q.cat === p.cat), g = same.filter((q) => q.group === p.group);
  const at = PAGES.filter((q) => q.cat === p.cat && q.group === p.group).indexOf(p);
  const near = [...g.slice(Math.max(0, at - 2), at), ...g.slice(at, at + 4)];
  const grade = same.filter((q) => q.grade && q.grade === p.grade && q.group !== p.group);
  return [...new Set([...near, ...grade, ...same.filter((q) => q.group !== p.group)])].slice(0, 6);
}
export const fileOf = (p: Page, v: Variant) => `/files/${p.slug}-${v.id}.pdf`;
export const imgOf = (p: Page, v: Variant = p.variants[0]) => `/img/${p.slug}-${v.id}.webp`;
