import { TextPage } from "@/components/text-page";
import { SITE } from "@/lib/site";

export const metadata = { title: `Terms of Use | ${SITE.name}`, description: "How you may use the printable sheets.", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <TextPage title="Terms of use">
      <p>Last updated December 20, 2026.</p>
      <section>
        <h2>What you may do</h2>
        <p>Print as many copies as you like for yourself, your family, your classroom or your office. You may share a link to any page.</p>
      </section>
      <section>
        <h2>What you may not do</h2>
        <p>Do not sell the sheets, alone or as part of a product, and do not upload the files to another website. Link to the page here instead.</p>
      </section>
      <section>
        <h2>Accuracy</h2>
        <p>We check dates and answers carefully, but mistakes are possible. Confirm important dates, such as school and office closings, with the organization itself. The site is provided as it is, without a warranty.</p>
      </section>
    </TextPage>
  );
}
