// Guides: longer answers to one question each, linked to the sheets that go with them.
// A guide stays out of search engines (noindex, no sitemap, feed, llms.txt or IndexNow) until Damir Babić (SITE.owner.person) has read it
// and put the date in `approved`. Add `release` to put it online on a later day. `take` is the editor's own short note, written by them only; leave it out otherwise.
import type { Block } from "./catalog";

export type Guide = {
  slug: string; title: string; h1: string; desc: string; lead: string;
  written: string; approved?: string; release?: string; take?: string;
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
  {
    slug: "equivalent-fractions", written: "2026-12-21", approved: "2026-12-21", release: "2026-12-24",
    title: "Equivalent Fractions: How to Find Them, With a Chart", h1: "Equivalent fractions",
    desc: "Equivalent fractions name the same amount, like 1/2, 2/4 and 4/8. How to make them, how to check two fractions in a few seconds, and a chart of the common ones.",
    lead: "Two fractions are equivalent when they stand for the same amount. Half a pizza cut into 2 slices or into 8 is still half a pizza, so 1/2 = 4/8.",
    sheets: ["equivalent-fractions", "fraction-strips", "simplifying-fractions"],
    sources: [["Common Core State Standards, Number and Operations, Fractions", "https://www.thecorestandards.org/Math/Content/NF/"]],
    body: [
      { h: "The one rule", p: ["Multiply the top and the bottom by the same number and you get an equivalent fraction. 3/4 times 2 on top and bottom is 6/8. Times 5 it's 15/20.", "Dividing works too, as long as both numbers divide evenly. 12/18 divided by 6 on top and bottom is 2/3. Going down like this is what simplifying a fraction means."] },
      { h: "Why it works", p: ["Multiplying top and bottom by 3 is the same as multiplying the whole fraction by 3/3, and 3/3 is 1. Multiplying by 1 never changes a number. The pieces get smaller and there are more of them, but the amount stays put.", "Fraction strips show this better than any rule. Lay the 1/3 strip over the sixths and two of them fit exactly under it."] },
      { h: "Common equivalent fractions", p: [], head: ["Fraction", "Equivalent to"], rows: [["1/2", "2/4, 3/6, 4/8, 5/10, 6/12"], ["1/3", "2/6, 3/9, 4/12, 5/15"], ["2/3", "4/6, 6/9, 8/12, 10/15"], ["1/4", "2/8, 3/12, 4/16, 5/20"], ["3/4", "6/8, 9/12, 12/16, 15/20"], ["1/5", "2/10, 3/15, 4/20"], ["2/5", "4/10, 6/15, 8/20"]] },
      { h: "Checking two fractions fast", p: ["Multiply across the diagonals. For 4/6 and 10/15, that's 4 × 15 = 60 and 6 × 10 = 60. The products match, so the fractions are equal. If they don't match, the fractions aren't equivalent.", "This is a check, not an explanation. Kids who only learn the shortcut tend to forget which numbers to multiply, so show the strips first."] },
      { h: "Finding a missing number", p: ["In 3/5 = ?/20, ask what turned 5 into 20. It was times 4, so the 3 gets times 4 as well, and the answer is 12. If the known numbers are on top, as in 2/? = 8/12, work out what turned 2 into 8 and divide 12 by the same 4."] },
      { h: "Where this shows up in school", p: ["Third grade starts with simple cases on a number line, such as 1/2 = 2/4 and 4/6 = 2/3 (3.NF.A.3). Fourth grade explains why multiplying top and bottom works (4.NF.A.1), and uses it to compare fractions and add ones with different denominators."] },
      { h: "A mistake to watch for", p: ["Adding the same number to the top and bottom. 1/2 becomes 2/3 that way, and 2/3 is bigger than 1/2. If a child does this, put the two fraction strips side by side and let them see the difference."] },
    ],
  },
  {
    slug: "comparing-fractions", written: "2026-12-21", approved: "2026-12-21", release: "2027-01-07",
    title: "Comparing Fractions: 5 Ways to Tell Which Is Bigger", h1: "How to compare fractions",
    desc: "Five ways to compare fractions, from the quickest to the one that always works: same denominator, same numerator, one half, common denominator and cross multiplying.",
    lead: "Most pairs of fractions can be compared without any calculating. Try the quick checks first and keep the common denominator for when they don't help.",
    sheets: ["comparing-fractions", "fraction-strips", "equivalent-fractions"],
    sources: [["Common Core State Standards, Number and Operations, Fractions", "https://www.thecorestandards.org/Math/Content/NF/"]],
    body: [
      { h: "1. Same bottom number", p: ["When the denominators match, the pieces are the same size, so more pieces is more. 5/8 is bigger than 3/8."] },
      { h: "2. Same top number", p: ["When the numerators match, you have the same number of pieces, and the question is which pieces are bigger. Smaller denominators mean bigger pieces, so 3/5 is bigger than 3/7. This one feels backwards to kids, because 7 is the bigger number."] },
      { h: "3. Compare with one half", p: ["A fraction is more than a half when its top number is more than half of its bottom number. 5/9 is over a half, since half of 9 is 4.5. 2/7 is under. One over and one under means you're done.", "Whole numbers work as benchmarks too. 9/8 is more than 1 and 7/9 is less, so 9/8 is bigger."] },
      { h: "4. Common denominator", p: ["Rewrite both fractions with the same bottom number, then compare the tops. For 3/4 and 5/7, use 28: 3/4 = 21/28 and 5/7 = 20/28. 21 is more than 20, so 3/4 wins by a hair.", "Multiplying the two denominators always gives a common denominator. It's not always the smallest one, but it works."] },
      { h: "5. Cross multiply", p: ["Multiply each numerator by the other fraction's denominator and compare. For 3/4 and 5/7: 3 × 7 = 21 and 5 × 4 = 20. The 21 belongs to 3/4, so 3/4 is bigger.", "It's the common denominator method with the denominator left off, which is why it gives the same 21 and 20."] },
      { h: "Which method when", p: [], head: ["Pair", "Fastest way", "Answer"], rows: [["4/9 and 7/9", "Same bottom", "7/9"], ["2/5 and 2/3", "Same top", "2/3"], ["3/8 and 4/6", "One half", "4/6"], ["5/6 and 7/8", "Distance to 1", "7/8"], ["2/3 and 5/8", "Cross multiply", "2/3"]] },
      { h: "Distance to one", p: ["5/6 is one sixth short of a whole and 7/8 is one eighth short. An eighth is the smaller gap, so 7/8 is closer to 1 and bigger. It's a nice trick for fractions that are just under a whole."] },
      { h: "When kids learn it", p: ["Third grade compares fractions with the same top or the same bottom number (3.NF.A.3d). Fourth grade adds fractions with different tops and bottoms, using benchmarks like 1/2 or a common denominator (4.NF.A.2). Both grades write the answer with >, = or <."] },
    ],
  },
  {
    slug: "why-is-a-negative-times-a-negative-positive", written: "2026-12-21", approved: "2026-12-21", release: "2026-12-31",
    title: "Why Is a Negative Times a Negative Positive?", h1: "Why is a negative times a negative a positive?",
    desc: "Three ways to see why (−3) × (−4) = 12: a number pattern, the distributive property and a money example. With the sign rules in one table.",
    lead: "Because anything else would break the rules of arithmetic that already work for positive numbers. Here are three ways to see it, from the easiest to the one a math teacher would give.",
    sheets: ["multiplying-integers", "number-line-with-negatives", "adding-integers"],
    sources: [["Common Core State Standards, Grade 7, The Number System", "https://www.thecorestandards.org/Math/Content/7/NS/"]],
    body: [
      { h: "The sign rules", p: [], head: ["Multiply", "Answer", "Example"], rows: [["positive × positive", "positive", "3 × 4 = 12"], ["positive × negative", "negative", "3 × (−4) = −12"], ["negative × positive", "negative", "(−3) × 4 = −12"], ["negative × negative", "positive", "(−3) × (−4) = 12"]] },
      { h: "Follow the pattern", p: ["Write a column where the first number drops by one each time and the second stays at −4:", "3 × (−4) = −12, 2 × (−4) = −8, 1 × (−4) = −4, 0 × (−4) = 0.", "Each answer is 4 more than the one before. Keep going past zero and the pattern doesn't stop: (−1) × (−4) = 4, (−2) × (−4) = 8, (−3) × (−4) = 12. The answers have to turn positive, or the pattern would break for no reason."] },
      { h: "The distributive property", p: ["We know that −1 + 1 = 0. Multiply both sides by −1: (−1) × (−1 + 1) = 0.", "Distribute the −1 over the brackets: (−1) × (−1) + (−1) × 1 = 0. The second part is −1, so (−1) × (−1) − 1 = 0, and that only works if (−1) × (−1) = 1.", "This is the real reason. Mathematicians want multiplication to distribute over addition for every number, and this rule is what that costs."] },
      { h: "A money example", p: ["Say a phone plan takes $5 out of your account each week. That's −5 per week. Three weeks from now you'll have 3 × (−5) = −15, so $15 less.", "Now look back in time. Three weeks ago is −3 weeks, and back then you had $15 more than now: (−3) × (−5) = 15. Taking away a loss leaves you better off."] },
      { h: "Division follows the same rules", p: ["12 ÷ (−4) = −3 and (−12) ÷ (−4) = 3. Division undoes multiplication, so it can't have different sign rules. Seventh grade covers both together (7.NS.A.2)."] },
      { h: "More than two numbers", p: ["Count the negative signs. An even number of them gives a positive answer and an odd number gives a negative one. (−2) × (−3) × (−1) has three, so it's −6."] },
      { h: "Where students slip", p: ["Mixing the multiplying rule with adding. Two negatives multiplied make a positive, but two negatives added stay negative: (−3) + (−4) = −7. If a student writes 7, ask whether they were adding or multiplying.", "Squaring a negative on a calculator. Typing −3² gives −9 on most calculators, because the square happens before the minus. Type (−3)² to get 9."] },
    ],
  },
  {
    slug: "cursive-capital-letters", written: "2026-12-21", approved: "2026-12-21", release: "2027-01-04",
    title: "Cursive Capital Letters: How Each One Is Formed", h1: "Cursive capital letters",
    desc: "How to write all 26 cursive capitals in the traditional style, which ones look nothing like print, which pairs get mixed up and the order that makes them easier to learn.",
    lead: "Most cursive capitals are a bigger, fancier version of the printed letter. A handful look like nothing you'd guess, and those are the ones worth slowing down for.",
    sheets: ["cursive-alphabet-capitals", "cursive-name-tracing", "cursive-alphabet-lowercase"],
    body: [
      { h: "Start with the easy group", p: ["C, O, A and E are built from curves that kids already make in lowercase cursive. Teach them first and the rest of the alphabet feels less strange.", "M, N, U and Y are close behind. They're the lowercase letter written tall, with a small hook added at the start of M and N."] },
      { h: "The ones that don't look like print", p: [], head: ["Letter", "What it looks like", "Tip"], rows: [["G", "A tall loop with a stroke sweeping up across it", "Trace it slowly five times before writing it alone"], ["Q", "The number 2", "Say \"it's a 2\" out loud the first few times"], ["S", "A long upstroke, a small top loop and a round belly on the right", "Don't try to make it look like a printed S"], ["Z", "A 3 on top with a loop below the line", "Start it like the number 3"], ["X", "A backwards C crossed by a straight line", "Write the curve first, then the line"]] },
      { h: "Pairs that get mixed up", p: ["I and J start the same way. J keeps going below the line and makes a loop there, I doesn't.", "T and F are the same letter until the very end. F gets a short dash through the middle.", "U and V both start with a stroke down into a round bottom. V finishes with a little curl at the top right, and that curl is the whole difference."] },
      { h: "Learn the ones in your name first", p: ["A child signs their name far more often than they write a Q. Practicing the first letter of their first and last name gives them something they'll use every day, and the rest can follow at a letter or two a week.", "Our name tracing sheet takes any name and prints it in the same cursive style as the capital letters page, with a gray copy to trace and empty rows below."] },
      { h: "Joining a capital to the next letter", p: ["Some capitals end with a stroke that runs out along the bottom line, and that stroke carries straight into the next letter. Others finish up high or curl back into themselves. After those, lift the pencil and start the next letter close by. Either way is correct, and the sample sheets show which capitals join."] },
      { h: "Which cursive is this?", p: ["Our sheets use a traditional looped style, the kind many US schools taught for most of the last century and many grandparents still write. Some schools now teach a simpler style with fewer loops on the capitals. If your child's teacher sends home a different style, follow the school's version so they don't have to learn two."] },
      { h: "How much practice", p: ["Five to ten minutes a day works better than one long session a week. Have them trace a letter three times, write it twice on their own and then use it in a word. Stop while the writing still looks good, before the hand gets tired."] },
    ],
  },
  {
    slug: "dolch-vs-fry-sight-words", written: "2026-12-21", approved: "2026-12-21", release: "2027-01-11",
    title: "Dolch vs Fry Sight Words: What's the Difference?", h1: "Dolch vs Fry sight words",
    desc: "Dolch has 220 words split by grade level, Fry has 1,000 in order of how often they appear. How the two lists differ, which one schools use and how to teach either.",
    lead: "Both are lists of the words children meet most often in print. Dolch is shorter and grouped by grade. Fry is longer, includes nouns and runs in order of frequency.",
    sheets: ["sight-words-checklist", "sight-word-flash-cards", "kindergarten-sight-words"],
    sources: [["Dolch word list, Wikipedia", "https://en.wikipedia.org/wiki/Dolch_word_list"], ["Reading Rockets, Sight words and orthographic mapping", "https://www.readingrockets.org/reading-101/reading-and-writing-basics/sight-words-and-orthographic-mapping"]],
    body: [
      { h: "Side by side", p: [], head: ["", "Dolch", "Fry"], rows: [["Made by", "Edward William Dolch", "Edward Fry"], ["First published", "1936", "1950s, updated in 1980"], ["How many words", "220, plus a separate list of 95 nouns", "1,000"], ["Grouped by", "Grade level, Pre-K to grade 3", "Frequency, in sets of 100"], ["Nouns", "Not in the 220", "Included"]] },
      { h: "Dolch", p: ["Dolch picked words from children's books of his time and left out nouns, because nouns change from book to book while words like the, said and because show up everywhere. The 220 are split into five levels: Pre-K, kindergarten, first, second and third grade.", "Because the list stops at third grade, it's a natural fit for the early years. Most kids who know all 220 have moved on to reading real books, where the rest comes from practice."] },
      { h: "Fry", p: ["Fry's list goes on much longer and is ordered by how often each word appears, so the first hundred are the most common of all. Many schools work through it in sets of one hundred, starting in kindergarten or first grade and carrying on for several years.", "Because it includes nouns and runs to 1,000 words, Fry is the better choice for older readers who are still catching up."] },
      { h: "How much they overlap", p: ["Quite a bit, though counts differ depending on how the words are compared. Both lists are built on the most common words in English, so a child who learns one is well on the way with the other. Pick the list your child's school uses. If the school doesn't use one, Dolch is shorter and easier to finish."] },
      { h: "Memorizing isn't the goal", p: ["Most sight words can be sounded out, at least partly. Reading researchers now suggest teaching them the same way as other words: say the word, then link each sound to its letters. Only the truly odd parts, like the o in of, need to be learned by heart.", "Words stick once a child has connected the letters to the sounds and read the word a few times in real sentences. Flash cards help, but a short book with the same words helps more."] },
      { h: "A routine that works at home", p: ["Choose five new words. Read each one together, sound it out and point to any part that doesn't follow the rules. Mix the five with ten words your child already knows and go through the pile once a day.", "Move a word to the known pile after three days in a row of reading it without stopping. Keep the checklist on the fridge so you both can see the list getting shorter."] },
    ],
  },
  {
    slug: "how-to-tell-time", written: "2026-12-21", approved: "2026-12-21", release: "2027-01-14",
    title: "How to Tell Time on a Clock, Step by Step (for Kids and Parents)", h1: "How to tell time on a clock",
    desc: "The order that makes clock reading easier: hours, half hours, counting by fives, quarters, then minutes. What each grade covers and the mistakes kids make most.",
    lead: "Go in small steps and don't start with the minute hand. A child who can read the hour hand alone is halfway there.",
    sheets: ["telling-time-to-the-hour", "telling-time-to-the-half-hour", "telling-time-to-five-minutes", "telling-time-to-the-minute"],
    sources: [["Common Core State Standards, Measurement and Data", "https://www.thecorestandards.org/Math/Content/MD/"]],
    body: [
      { h: "The order, step by step", p: [], head: ["Step", "What to practice", "Usually in"], rows: [["1", "The hour hand alone, on the hour", "Grade 1"], ["2", "Half past", "Grade 1"], ["3", "Counting by fives around the clock", "Grade 2"], ["4", "Quarter past and quarter to", "Grade 2"], ["5", "Time to the nearest five minutes, a.m. and p.m.", "Grade 2"], ["6", "Time to the minute, and how much time has passed", "Grade 3"]] },
      { h: "Step 1: the short hand first", p: ["Take the minute hand off a toy clock, or cover it with a sticky note. Now the clock only has one job: show the hour. When the hand points between two numbers, the hour is the one it just passed.", "Spend a few days here. Ask what time it is whenever you walk past a clock at home, even if it says 4:37. \"It's after 4\" is a correct answer at this stage."] },
      { h: "Step 2: half past", p: ["Bring the long hand back and show that at half past, it points straight down at the 6. The short hand sits halfway between two numbers, which is exactly what trips kids up: at 7:30 it's halfway to 8, and plenty of children read it as 8:30."] },
      { h: "Step 3: counting by fives", p: ["Before reading minutes, practice counting by fives around the clock face, starting at the 12. Write 5, 10, 15 next to the numbers on a paper clock if it helps. Once they can point at the 4 and say \"20\" without counting from the top, minutes get easy."] },
      { h: "Step 4: quarter past and quarter to", p: ["These are words, not math, so they need explaining. Cut a paper circle into four and lay it on the clock. A quarter of the way around is 15 minutes. Quarter to means 15 minutes before the next hour, so quarter to 3 is 2:45."] },
      { h: "Mistakes kids make", p: ["Reading the hour too early. At 2:50, the short hand is almost on the 3, so they say 3:50. Ask whether the hour has finished yet.", "Mixing up the hands. Long hand for minutes is hard to remember. \"The short hand is the hour, because hours are fewer\" sticks for some kids, and coloring the hands differently on worksheets helps others.", "Reading the minute hand as the number it points at, so 2:20 becomes 2:04. Go back to counting by fives."] },
      { h: "Keep an analog clock where they can see it", p: ["Most kids only see digital clocks now, so the worksheets are often the only analog clock they look at. A cheap wall clock in the kitchen and a habit of asking \"what time does it say?\" before breakfast does more than an extra page of practice."] },
    ],
  },
  {
    slug: "a4-vs-letter-paper", written: "2026-12-21", approved: "2026-12-21", release: "2026-12-28",
    title: "A4 vs Letter Paper: Size Difference and How to Print", h1: "A4 vs Letter paper",
    desc: "Letter is 8.5 x 11 inches and A4 is 210 x 297 mm, a bit narrower and taller. Who uses which, and how to print one on the other without losing the edges.",
    lead: "US Letter is 8.5 by 11 inches. A4 is 210 by 297 millimeters, which is about 8.27 by 11.69 inches. A4 is a bit narrower and noticeably taller.",
    sheets: ["college-ruled-paper", "printable-ruler", "ring-size-chart"],
    sources: [["ISO 216, Paper sizes", "https://www.iso.org/standard/36631.html"]],
    body: [
      { h: "Side by side", p: [], head: ["", "Letter", "A4"], rows: [["Inches", "8.5 × 11", "8.27 × 11.69"], ["Millimeters", "215.9 × 279.4", "210 × 297"], ["Narrower or wider", "6 mm wider", "6 mm narrower"], ["Taller or shorter", "18 mm shorter", "18 mm taller"], ["Used in", "US and Canada, and parts of Latin America", "Almost everywhere else"]] },
      { h: "Where each one comes from", p: ["Letter is an American size with no neat math behind it. It became the standard for US offices in the 20th century, and Canada uses it too, with a few countries in Latin America.", "A4 is part of the ISO 216 series. Every A size has sides in the ratio 1 to the square root of 2, so cutting a sheet in half gives the next size down with the same shape. Two A4 sheets side by side make an A3, and an A4 folded in half is A5."] },
      { h: "Printing an A4 file on Letter paper", p: ["The page is 18 mm too tall for Letter, so something gets cut off at the bottom, usually a page number or a footer. Choose Fit to page or Shrink to fit in the print window. The printer scales the page to about 94%, and everything fits.", "On a worksheet that's fine. On anything that has to measure right, like a ruler or a ring sizer, it isn't. Find the Letter version of the file instead."] },
      { h: "Printing a Letter file on A4", p: ["The page is 6 mm too wide for A4, so the edges can get clipped, especially if the margins are small. Fit to page shrinks it to about 97%, which is hard to notice. There'll be a strip of empty space at the bottom of the sheet."] },
      { h: "Our sheets come in both", p: ["Every sheet on this site can be downloaded in Letter or A4. Pick the size of the paper in your printer before you download, and the page is laid out for it from the start, so nothing needs to be scaled.", "If it has to be exact, print at Actual size or 100%, then check. The ring size chart has a line that is exactly 2 inches long, and the ruler page tells you to measure a bank card, whose long side is 85.6 mm."] },
      { h: "Other sizes you'll run into", p: [], head: ["Size", "Measures", "Used for"], rows: [["Legal", "8.5 × 14 in", "Contracts and forms in the US"], ["Tabloid (Ledger)", "11 × 17 in", "Posters, spreadsheets, newsletters"], ["A5", "148 × 210 mm", "Notebooks and planners"], ["A3", "297 × 420 mm", "Posters, drawings"], ["Half Letter", "5.5 × 8.5 in", "Planners, booklets"]] },
      { h: "Ring binders and sheet protectors", p: ["US binders have three rings and are made for Letter. A4 sheets fit in most of them but stick out a little at the top and bottom. In the UK and Europe, binders often have two or four rings, so US three-hole paper won't line up with them."] },
    ],
  },
  {
    slug: "cornell-notes-method", written: "2026-12-21", approved: "2026-12-21", release: "2027-01-18",
    title: "The Cornell Notes Method: How to Take and Use Them", h1: "How to take Cornell notes",
    desc: "How the Cornell note-taking method works: the three parts of the page, what to write in each, how to study from them afterward and where students go wrong.",
    lead: "Cornell notes split the page into three parts: a wide column for notes, a narrow column for questions and a box at the bottom for a summary. Most of the value comes after class.",
    sheets: ["cornell-notes", "college-ruled-paper"],
    sources: [["Cornell University Learning Strategies Center, The Cornell Note Taking System", "https://lsc.cornell.edu/how-to-study/taking-notes/cornell-note-taking-system/"]],
    body: [
      { h: "Where it comes from", p: ["Walter Pauk, a professor of education at Cornell University, came up with the layout in the 1950s and wrote about it in his book How to Study in College. It's still taught in middle schools, high schools and colleges across the US."] },
      { h: "The page", p: ["On our template the cue column is 2 1/2 inches wide, measured from the left edge of the paper, and the summary box is the bottom 2 inches. The notes column takes the rest. Lines are 9/32 inch apart, the same as college ruled paper."] },
      { h: "During class: the notes column", p: ["Write in the wide right-hand column only. Short phrases, not full sentences. Skip a line between ideas so you can add to them later.", "Don't try to catch everything. Listen for what the teacher repeats, writes on the board or says will be on the test, and get that down."] },
      { h: "After class: the cue column", p: ["The same day, if you can, read your notes and write questions in the left column, each one next to the part it's about. \"What caused the Dust Bowl?\" next to the notes on the Dust Bowl. Key words work too, but questions are better for studying.", "This step is where you'll notice the gaps. If you can't write a question for a section, you probably didn't understand it."] },
      { h: "After class: the summary", p: ["In the box at the bottom, sum up the whole page in two to four sentences, in your own words. If you can't, read the notes again until you can. This is the part students skip most and the part that helps most."] },
      { h: "Studying from them", p: ["Fold the page or lay a sheet of paper over the notes column so only the questions show. Read each one and answer it out loud. Then check.", "A few minutes on old pages each week is better than rereading all of them the night before the test. Mark the questions you got wrong and start there next time."] },
      { h: "Common mistakes", p: ["Filling in the cue column during class. There's no time, and the questions come out better when you know where the lesson went.", "Copying slides word for word. If the slides are shared afterward, write only what the teacher said that isn't on them.", "Leaving the summary blank. Two sentences are enough, but write them."] },
    ],
  },
];

export const guidePath = (g: Guide) => `/guides/${g.slug}`;
/** Guides the editor has read and released to search engines. */
// `approved` is the day the editor checked it (shown under the title). `release`, if set, holds it back until that day; the daily build releases it.
const today = new Date().toISOString().slice(0, 10);
export const LIVE_GUIDES = GUIDES.filter((g) => g.approved && (g.release ?? g.approved) <= today);
/** Released: approved and its day has come. */
export const isLive = (g: Guide) => LIVE_GUIDES.includes(g);
export const guidesFor = (sheet: string) => LIVE_GUIDES.filter((g) => g.sheets.includes(sheet));
