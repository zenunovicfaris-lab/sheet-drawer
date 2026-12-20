import { TextPage } from "@/components/text-page";
import { SITE } from "@/lib/site";

export const metadata = { title: `Disclaimer | ${SITE.name}`, description: `Where to double-check: health logs, cooking temperatures, money forms, legal dates and printed measurements.`, alternates: { canonical: "/disclaimer" } };

export default function Page() {
  return (
    <TextPage title="Disclaimer" path="/disclaimer" updated>
      <section>
        <h2>Health</h2>
        <p>The blood pressure log, blood sugar log, medication list and eye chart are for keeping notes and for practice. They don't diagnose anything and don't replace a doctor. Ask yours what your numbers should be.</p>
      </section>
      <section>
        <h2>Money and taxes</h2>
        <p>Budget sheets, invoices, receipts and the mileage log are blank forms, not tax or financial advice. Rules change and differ by state, so check with the IRS or an accountant.</p>
      </section>
      <section>
        <h2>Dates</h2>
        <p>Federal holidays are worked out from the rules in US law. Your school, employer or bank may follow a different calendar.</p>
      </section>
      <section>
        <h2>Measurements</h2>
        <p>Rulers, protractors, ring sizes and graph paper are only right when printed at 100%. Measure something you know before you rely on them. Don't use them for work where a mistake could hurt someone.</p>
      </section>
      <section>
        <h2>School</h2>
        <p>Grade levels follow the Common Core and are a guide. Your state or teacher may do things in a different order. We aren't connected to any school district, testing company or publisher.</p>
      </section>
      <section>
        <h2>Names and trademarks</h2>
        <p>Names of products and organizations belong to their owners and are mentioned only to explain something. None of them sponsor or endorse this site.</p>
      </section>
    </TextPage>
  );
}
