import { TextPage } from "@/components/text-page";
import { SITE } from "@/lib/site";

export const metadata = { title: `About ${SITE.name}`, description: `How ${SITE.name} makes its printable calendars, worksheets and paper, and how the sheets are checked.`, alternates: { canonical: "/about" } };

export default function About() {
  return (
    <TextPage title={`About ${SITE.name}`}>
      <section>
        <p>Most printable sites give you a picture of a sheet and make you take it as it is. Here you can change the sheet first: another month, harder numbers, your child&apos;s name, wider lines. Then you download it or print it.</p>
        <p>It&apos;s free and there&apos;s nothing to sign up for.</p>
      </section>
      <section>
        <h2>Where the numbers come from</h2>
        <p>Federal holidays follow the schedule of the US Office of Personnel Management. Cooking temperatures are the USDA&apos;s. Map outlines come from the US Census Bureau and Natural Earth, and the sight words are Edward Dolch&apos;s lists. Grade levels follow the Common Core, so your school may teach something earlier or later.</p>
      </section>
      <section>
        <h2>Checking the answers</h2>
        <p>The answer keys are calculated, not typed. Before a change goes online, a test works out thousands of problems a second time and compares them with the key. It also checks that every sudoku has exactly one solution.</p>
      </section>
      <section>
        <h2>Your child&apos;s name</h2>
        <p>Sheets are made in your browser. A name you type stays on your device and isn&apos;t sent to us.</p>
      </section>
      <section>
        <h2>Something wrong?</h2>
        <p><a href="/contact">Tell us</a> which sheet and what you saw. Corrections come before new pages.</p>
      </section>
    </TextPage>
  );
}
