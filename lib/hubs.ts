// What to choose, on the section and grade pages. Tables link to sheets by slug.
import type { Cat } from "./catalog";

export type Hub = { h: string; p?: string[]; head?: string[]; rows?: string[][] }[];
/** In a row, "slug|text" becomes a link to that sheet. */
export const HUBS: Record<Cat, Hub> = {
  calendars: [
    { h: "Which calendar do you need?", head: ["For", "Print"], rows: [["The fridge, with room to write", "2027-monthly-calendar|A page for each month"], ["Counting weeks at a glance", "2027-calendar|The year on one page"], ["Fiscal quarters and projects", "2027-quarterly-calendar|Three months on a page"], ["Teachers, August to July", "2027-2028-school-calendar|School year calendar"], ["Any month, any year", "blank-calendar|Blank calendar"]] },
    { h: "2027 in short", p: ["2027 starts and ends on a Friday. It has 365 days and 261 weekdays. Federal offices close on 12 of those, which leaves 249 working days.", "Easter is March 28, Memorial Day is May 31, Labor Day is September 6 and Thanksgiving is November 25."] },
    { h: "Sunday or Monday first", p: ["Calendars in the United States start the week on Sunday, and most of Europe starts on Monday. Every calendar here can do both. Pick one and stay with it, since switching between the two is how people end up at the dentist a day early."] },
  ],
  planners: [
    { h: "Start here", head: ["If you want to", "Print"], rows: [["Stop asking what's for dinner", "meal-planner|Meal planner"], ["Know where the money goes", "budget-spending-log|Spending log, then the budget"], ["Bring numbers to a checkup", "blood-pressure-log|Blood pressure log"], ["End the argument about chores", "chore-chart|Chore chart"], ["Run an event", "sign-up-sheet|Sign-up sheet"], ["Bill a customer", "invoice|Invoice"]] },
    { h: "Why on paper?", p: ["A sheet on the fridge is seen by everyone in the house, also by the ones who never open the shared app. It works for anything several people fill in, and for anyone who'd rather not keep health or money notes on a phone."] },
    { h: "Getting a month out of it", p: ["Set the number of copies in the print window. Thirty daily planners or four weekly ones fit on a clipboard. Put finished pages behind the empty ones, and you have a record without doing anything extra."] },
  ],
  math: [
    { h: "Find the right level", head: ["Grade", "Where most classes are"], rows: [["Kindergarten", "addition-within-10|Adding and subtracting within 10"], ["1st", "addition-within-20|Facts within 20, time to the half hour"], ["2nd", "2-digit-addition-with-regrouping|Two-digit sums with carrying"], ["3rd", "multiplication-chart-1-12|Times tables, area, rounding"], ["4th", "long-division-with-remainders|Long division, equivalent fractions"], ["5th", "adding-fractions-different-denominators|Fractions and decimals"], ["6th", "percent-of-a-number|Percent, negative numbers, equations"]] },
    { h: "A whole class, no two alike", p: ["On any practice sheet, set Different sheets to 10, 20 or 30. You get one PDF with that many versions, followed by all the answer keys. The number under the title tells you which key belongs to which sheet."] },
    { h: "When it's too hard", p: ["Go back one skill, not one grade. A child stuck on carrying usually needs a week of facts within 20. A child stuck on long division needs the times tables."] },
  ],
  writing: [
    { h: "In what order?", head: ["Age", "Sheet"], rows: [["3 to 4", "name-tracing|Their own name"], ["4 to 5", "alphabet-tracing-capital-letters|Capital letters and numbers"], ["5 to 6", "alphabet-tracing-lowercase-letters|Lowercase, then kindergarten sight words"], ["6 to 7", "writing-paper-with-picture-box|Short stories with a picture"], ["8 and up", "cursive-alphabet-lowercase|Cursive"]] },
    { h: "Which letters are these?", p: ["The tracing sheets use Andika, a typeface made for beginning readers. The a and g look the way children write them, not the way they look in books. Cursive is the traditional looped American style."] },
    { h: "Left-handed children", p: ["Turn the paper so its top right corner points up, and put the word to copy on the right side as well. Otherwise the hand covers it."] },
  ],
  paper: [
    { h: "Line spacing and square sizes", head: ["Paper", "Size", "Mostly used for"], rows: [["wide-ruled-paper|Wide ruled", "11/32 in, 8.7 mm", "Elementary school"], ["college-ruled-paper|College ruled", "9/32 in, 7.1 mm", "Middle school and up"], ["graph-paper-quarter-inch|1/4 inch graph", "4 squares per inch", "Math class, floor plans"], ["engineering-graph-paper|Engineering", "5 squares per inch", "Drawings in tenths"], ["graph-paper-5-mm|5 mm graph", "0.2 in", "Metric work"], ["dot-grid-paper|Dot grid", "5 mm", "Journals and lettering"]] },
    { h: "If the squares come out wrong", p: ["Nearly always it's the print window. Fit to page shrinks a sheet by three to six percent. Choose Actual size or 100%, print one page and measure ten squares before you print the rest."] },
    { h: "Printing your own notebook", p: ["Print on both sides, flip on the long edge and add a cover. An office store will spiral-bind a stack for a few dollars. 24 lb paper keeps ink from showing through."] },
  ],
  games: [
    { h: "By the time you have", head: ["Time", "Take"], rows: [["5 minutes", "tic-tac-toe|Tic tac toe"], ["10 to 15 minutes", "animals-word-search|A word search"], ["20 minutes", "medium-mazes|A medium maze or an easy sudoku"], ["Half an hour, two players", "sea-battle|Sea battle"], ["A whole group", "bingo-cards|Bingo, with the call sheet"]] },
    { h: "Every puzzle has an answer", p: ["Each sudoku has exactly one solution, each maze one way through, and each word is hidden once. The solution is on the last page. Set Solution to Leave out if you're printing for someone who peeks."] },
    { h: "For older players", p: ["Choose one large sudoku on a page and the easy word searches. The letters are big enough without glasses for most people, and black on white is easier than the tint in puzzle magazines."] },
  ],
  maps: [
    { h: "Three ways to use a blank map", p: ["Quiz: call out ten names and have students number them. Coloring: one color for each place they've been or read about. Journal: pin it up and add a sticker for every book, by where the story is set."] },
    { h: "How many?", head: ["Continent", "Countries"], rows: [["Africa", "54"], ["Asia", "47 in the UN, 49 with Taiwan and Palestine"], ["Europe", "44, counting Vatican City but not Kosovo"], ["North America", "23"], ["South America", "12"], ["Australia and Oceania", "14"]] },
    { h: "About borders", p: ["The outlines follow Natural Earth, a public domain data set that shows who controls an area in practice. A few borders are disputed, and your textbook may draw them differently."] },
  ],
};
/** Skills by grade: what it is, the sheet, the Common Core standard. */
export const SKILLS_BY_GRADE: Record<string, string[][]> = {
  Kindergarten: [["Count to 100 by ones and tens", "hundreds-chart|Hundreds chart", "K.CC.A.1"], ["Add and subtract within 10", "addition-within-10|Addition within 10", "K.OA.A.2"], ["Compare two numbers", "comparing-numbers-to-20|Comparing numbers", "K.CC.C.7"]],
  "Grade 1": [["Add and subtract within 20", "addition-within-20|Addition within 20", "1.OA.C.6"], ["Count to 120", "120-chart|120 chart", "1.NBT.A.1"], ["Time to the hour and half hour", "telling-time-to-the-half-hour|Telling time", "1.MD.B.3"], ["Find the missing number", "missing-addends|Missing addends", "1.OA.D.8"]],
  "Grade 2": [["Add and subtract within 100", "2-digit-addition-with-regrouping|With regrouping", "2.NBT.B.5"], ["Expanded form", "expanded-form|Expanded form", "2.NBT.A.3"], ["Time to five minutes", "telling-time-to-five-minutes|Telling time", "2.MD.C.7"], ["Count money", "counting-coins|Counting coins", "2.MD.C.8"]],
  "Grade 3": [["Times tables from memory", "100-multiplication-facts|100 facts", "3.OA.C.7"], ["Round to 10 and 100", "rounding-to-the-nearest-10|Rounding", "3.NBT.A.1"], ["Area", "area-of-rectangles|Area of rectangles", "3.MD.C.7"], ["Two-step word problems", "third-grade-word-problems|Word problems", "3.OA.D.8"]],
  "Grade 4": [["Multiply two-digit numbers", "2-digit-by-2-digit-multiplication|2-digit by 2-digit", "4.NBT.B.5"], ["Divide with remainders", "long-division-with-remainders|Long division", "4.NBT.B.6"], ["Equivalent fractions", "equivalent-fractions|Equivalent fractions", "4.NF.A.1"], ["Measure angles", "printable-protractor|Protractor", "4.MD.C.6"]],
  "Grade 5": [["Add fractions with different denominators", "adding-fractions-different-denominators|Adding fractions", "5.NF.A.1"], ["Multiply fractions", "multiplying-fractions|Multiplying fractions", "5.NF.B.4"], ["Add and subtract decimals", "adding-decimals|Adding decimals", "5.NBT.B.7"], ["Parentheses and order", "order-of-operations|Order of operations", "5.OA.A.1"], ["Read decimals to thousandths", "decimal-place-value-chart|Decimal place value", "5.NBT.A.3"]],
  "Grade 6": [["Divide fractions by fractions", "dividing-fractions|Dividing fractions", "6.NS.A.1"], ["Percent of a number", "percent-of-a-number|Percent", "6.RP.A.3"], ["Numbers below zero", "number-line-with-negatives|Number line with negatives", "6.NS.C.5"], ["Equations with one step", "one-step-equations|One-step equations", "6.EE.B.7"]],
};
