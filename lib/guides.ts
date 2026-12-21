// Guides: longer answers to one question each, linked to the sheets that go with them.
// A guide stays out of search engines (noindex, no sitemap, feed, llms.txt or IndexNow) until Damir Babić (SITE.owner.person) has read it
// and put the date in `approved`. `take` is the editor's own short note, written by them only; leave it out otherwise.
import type { Block } from "./catalog";

export type Guide = {
  slug: string; title: string; h1: string; desc: string; lead: string;
  written: string; approved?: string; take?: string;
  sheets: string[]; sources?: [string, string][]; body: Block[];
};

export const GUIDES: Guide[] = [
  {
    slug: "how-to-measure-ring-size-at-home", written: "2026-12-21", approved: "2026-12-21",
    title: "How to Measure Ring Size at Home (With a Printable Chart)", h1: "How to measure your ring size at home",
    desc: "Two ways to find a US ring size at home: measure a ring that fits, or wrap your finger. With a size table in millimeters and the mistakes that make rings too tight.",
    lead: "You need a ruler with millimeters, a strip of paper and five minutes. If you already own a ring that fits, it's even quicker.",
    sheets: ["ring-size-chart", "printable-ruler"],
    body: [
      { h: "The quick way: a ring you already wear", p: ["Pick one that fits the same finger on the same hand. Lay it flat on a ruler and measure straight across the inside, from inner edge to inner edge. Don't count the metal itself.", "Most rings land between 15 and 21 mm. Find your number in the table and read the size next to it. If it falls between two rows, you're between sizes, and that's normal."], head: ["Inside, across", "US size"], rows: [["15.7 mm", "5"], ["16.5 mm", "6"], ["17.3 mm", "7"], ["18.1 mm", "8"], ["18.9 mm", "9"], ["19.8 mm", "10"], ["20.6 mm", "11"], ["21.4 mm", "12"]] },
      { h: "No ring? Wrap the finger", p: ["Cut a strip of paper about a quarter inch wide. String works too, as long as it doesn't stretch. Dental floss does.", "Wrap it around the base of the finger, snug but not tight. It should still slide over the knuckle with a little push. Mark the spot where the end overlaps, then lay the strip flat and measure from the end to the mark.", "That's the distance around. A size 7 is 54.4 mm around, and every full size adds about 2.55 mm, so 57 mm is a size 8 and 51.9 mm is a 6."] },
      { h: "Check your printer before trusting a paper sizer", p: ["Printed ring charts and sizers only work at 100%. Most print windows are set to Fit to page, which shrinks everything a few percent. On a ring, a few percent is half a size.", "Our ring size chart has a 2-inch line on it for exactly this. Put a ruler on it after printing. If it measures 1 15/16 inches, change the setting to Actual size and print again."] },
      { h: "When to measure", p: ["Fingers change size during the day. They're smallest in the morning and when you're cold, and they swell in heat, after a workout and after salty food.", "Measure in the afternoon or evening at room temperature. If you can, do it on two or three different days and go with the number you get most often."] },
      { h: "Big knuckles", p: ["If the knuckle is a lot wider than the base of the finger, a ring that fits the base won't go on. Measure both places. Pick a size between the two, closer to the knuckle, so it slides on and doesn't spin too much once it's there."] },
      { h: "Wide bands need a bit more room", p: ["A band wider than about 6 mm touches more skin and feels tighter than a thin one in the same size. For wide bands, many jewelers suggest going up a quarter or half size. Ask the shop if they size their wide styles differently."] },
      { h: "Other countries", p: ["Most of Europe uses the inside circumference in millimeters as the size, so a US 7 at 54.4 mm is about a 54. The UK and Australia use letters, and Japan uses its own numbers. If you're buying from abroad, send the shop your measurement in millimeters as well as the size."] },
    ],
  },
  {
    slug: "how-to-write-a-thank-you-note", written: "2026-12-21", approved: "2026-12-21",
    title: "How to Write a Thank-You Note (Examples for Gifts, Money and Teachers)", h1: "How to write a thank-you note",
    desc: "A simple order for a thank-you note, with short examples for a gift, money, a wedding present, a teacher and notes written by kids.",
    lead: "Three or four sentences are enough. What makes a note good is that it could only have been written to that one person.",
    sheets: ["thank-you-notes"],
    sources: [["The Emily Post Institute, wedding thank-yous", "https://emilypost.com/advice/wedding-thank-yous"]],
    body: [
      { h: "The order that works", p: ["Start with their name. Thank them for the thing itself, by name. Say how you're using it, or how it made you feel. Add a line about them or about seeing them soon. Sign it.", "That's it. If the note is late, one short line saying so is plenty. Skip the paragraph about how busy you've been."] },
      { h: "For a gift", p: ["Dear Aunt Linda, Thank you for the blue scarf. I wore it to the game on Saturday and it was the only warm thing about that afternoon. I hope we see you at Easter. Love, Maya"] },
      { h: "For money or a gift card", p: ["Say what the money is going toward, and leave out the amount. \"Thank you for the check. It's going into the fund for my first car, which is now a little less imaginary.\" If you don't know yet, say that you're saving it for something you'll enjoy."] },
      { h: "For a wedding present", p: ["Both names can go at the bottom, but one person usually writes the note. Mention the gift and something from the day, if the person was there. \"We loved seeing you dance with Grandpa.\" Gifts that came off the registry still get their own sentence, not a form letter."] },
      { h: "For a teacher", p: ["Teachers keep these. Name one thing they did that you noticed. \"Leo talks about the frog unit at dinner every night\" says more than \"thank you for a great year.\" If your child writes a line too, leave it as it is, spelling and all."] },
      { h: "When kids write them", p: ["Young children can fill in a card with blanks: who it's for, what the present was, and one thing they like about it. By second or third grade most can write the three sentences themselves if you leave the gift list next to them.", "Our fill-in thank-you notes print two to a page, with the first words already there. Cut them apart and let the kids add a drawing on the back."] },
      { h: "How soon to send it", p: [], head: ["After", "Send it within"], rows: [["A birthday or holiday gift", "About two weeks"], ["A wedding gift", "Three months is the usual outside limit"], ["A job interview", "A day, by email is fine"], ["A dinner or overnight stay", "A few days"]] },
      { h: "Ways to sign off", p: [], head: ["To", "Try"], rows: [["Family and close friends", "Love, Lots of love, Hugs"], ["Friends and neighbors", "Thanks again, Warmly, See you soon"], ["Teachers and coworkers", "With thanks, Gratefully, All the best"], ["Someone you barely know", "Sincerely, With appreciation"]] },
    ],
  },
  {
    slug: "what-is-expanded-form", written: "2026-12-21", approved: "2026-12-21",
    title: "Expanded Form in Math: What It Is, With Examples", h1: "What is expanded form?",
    desc: "Expanded form writes a number as the sum of what each digit is worth: 4,372 = 4,000 + 300 + 70 + 2. Examples with zeros, decimals, multiplication and powers of ten.",
    lead: "Expanded form takes a number apart by place value. 4,372 becomes 4,000 + 300 + 70 + 2, so you can see what each digit is actually worth.",
    sheets: ["expanded-form", "place-value-chart", "place-value-chart-to-millions"],
    sources: [["Common Core State Standards, Number and Operations in Base Ten", "https://www.thecorestandards.org/Math/Content/NBT/"]],
    body: [
      { h: "Three ways to write the same number", p: ["Standard form is the way numbers are normally written: 4,372. Word form spells it out: four thousand, three hundred seventy-two. Expanded form adds up the value of each digit: 4,000 + 300 + 70 + 2.", "Kids usually meet expanded form in second grade with numbers up to 1,000, and come back to it in fourth grade with numbers up to a million."] },
      { h: "Examples", p: [], head: ["Number", "Expanded form"], rows: [["58", "50 + 8"], ["406", "400 + 6"], ["3,190", "3,000 + 100 + 90"], ["72,045", "70,000 + 2,000 + 40 + 5"], ["800,301", "800,000 + 300 + 1"]] },
      { h: "What to do with zeros", p: ["Leave them out. A zero is worth nothing, so 406 is 400 + 6 and not 400 + 0 + 6. Some teachers accept the zero, but most want it skipped, and it's the version on tests."] },
      { h: "Expanded form with multiplication", p: ["From fourth or fifth grade on, each part is written as a digit times its place: 4,372 = (4 × 1,000) + (3 × 100) + (7 × 10) + (2 × 1). This version is sometimes called expanded notation.", "With exponents, the places become powers of ten: (4 × 10³) + (3 × 10²) + (7 × 10¹) + (2 × 10⁰). Anything to the power of zero is 1, which is why the last part is just 2."] },
      { h: "Decimals", p: ["The digits after the point work the same way, only smaller. 3.25 is 3 + 0.2 + 0.05. Written with fractions, that's 3 + 2/10 + 5/100. Fifth graders do this with decimals to the thousandths."] },
      { h: "Mistakes that come up a lot", p: ["Writing 4 + 3 + 7 + 2. Those are the digits, not their values, and they add up to 16, not 4,372.", "Adding a zero too many or too few, like 3,000 + 100 + 900 for 3,190. Counting the places from the right, out loud, fixes it fast.", "Mixing up 72,045 and 72,450. Have them read the number in word form before they split it."] },
      { h: "Checking an answer", p: ["Add the parts back up. If they don't make the original number, one of the places is off. A place value chart helps here: write each digit in its column, and the expanded form reads straight off the chart."] },
    ],
  },
  {
    slug: "college-ruled-vs-wide-ruled", written: "2026-12-21", approved: "2026-12-21",
    title: "College Ruled vs Wide Ruled Paper: The Difference", h1: "College ruled vs wide ruled paper",
    desc: "Wide ruled lines are 11/32 inch apart and college ruled are 9/32 inch. Which grades use which, how many lines fit on a page, and where narrow and primary paper fit in.",
    lead: "The only difference is the space between the lines. Wide ruled leaves 11/32 of an inch, about 8.7 mm. College ruled leaves 9/32, about 7.1 mm.",
    sheets: ["wide-ruled-paper", "college-ruled-paper", "narrow-ruled-paper", "primary-writing-paper"],
    body: [
      { h: "Side by side", p: ["The line counts are for our Letter-size sheets with half-inch margins. Store-bought filler paper has a bit more top margin, so it usually fits one or two fewer."], head: ["Ruling", "Between lines", "Metric", "Lines on a page"], rows: [["wide-ruled-paper|Wide ruled", "11/32 inch", "8.7 mm", "28"], ["college-ruled-paper|College ruled", "9/32 inch", "7.1 mm", "34"], ["narrow-ruled-paper|Narrow ruled", "1/4 inch", "6.4 mm", "38"]] },
      { h: "Which one for which grade", p: ["Kindergarten to second grade write on primary paper, with a dashed line through the middle of each row so kids can see how tall small letters go.", "Wide ruled usually takes over around third grade, when handwriting gets smaller but not small yet. Many supply lists ask for it through fifth grade.", "College ruled shows up on middle school lists and stays from then on. Teachers like it because notes take fewer pages."] },
      { h: "Which is better for adults?", p: ["It depends on how big you write. If your lowercase letters touch both lines on college ruled, switch to wide ruled. People with small, quick handwriting often go the other way and like narrow ruled for meeting notes.", "Legal pads are almost always wide ruled, which is why they feel roomier than a school notebook."] },
      { h: "What medium ruled means", p: ["Medium ruled is another name some brands use for college ruled. Same 9/32-inch spacing."] },
      { h: "Outside the US", p: ["A4 notebooks in the UK and much of Europe usually have lines 8 mm apart, between wide and college ruled. If a school abroad lists 8 mm ruled paper, wide ruled is the closer match."] },
      { h: "Printing your own", p: ["Print at Actual size or 100%. Fit to page shrinks the spacing a little, enough to turn wide ruled into something in between. You can check with a ruler: on wide ruled, eleven lines measure 3 7/16 inches from the first to the last."] },
    ],
  },
];

export const guidePath = (g: Guide) => `/guides/${g.slug}`;
/** Guides the editor has read and released to search engines. */
export const LIVE_GUIDES = GUIDES.filter((g) => g.approved);
export const guidesFor = (sheet: string) => LIVE_GUIDES.filter((g) => g.sheets.includes(sheet));
