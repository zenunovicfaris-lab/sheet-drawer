import { TextPage } from "@/components/text-page";
import { SITE } from "@/lib/site";

export const metadata = { title: `About ${SITE.name}`, description: `How ${SITE.name} makes its printable calendars, worksheets and paper, and how the sheets are checked.`, alternates: { canonical: "/about" } };

export default function About() {
  return (
    <TextPage title={`About ${SITE.name}`} lead="A small independent site for things you print at home or at school.">
      <section>
        <h2>How the sheets are made</h2>
        <p>Every sheet is drawn by a program we wrote, not scanned or copied from other sites. That is why you can change the month, the numbers or the line spacing and get a clean PDF in a few seconds.</p>
        <p>The PDF is made in your own browser. A name you type for a tracing sheet stays on your device.</p>
      </section>
      <section>
        <h2>How we check them</h2>
        <p>Before each update, a test solves every type of math problem again and compares the result with the answer key. It also checks federal holidays against the official list and confirms that nothing runs off the edge of the page.</p>
        <p>Grade levels follow the Common Core State Standards. Your school may teach a topic earlier or later.</p>
      </section>
      <section>
        <h2>Found a mistake?</h2>
        <p>Please <a href="/contact">tell us</a> which sheet it was on. We fix errors first, before adding anything new.</p>
      </section>
    </TextPage>
  );
}
