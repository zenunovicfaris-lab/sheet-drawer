import { TextPage } from "@/components/text-page";
import { SITE } from "@/lib/site";

export const metadata = { title: `Contact ${SITE.name}`, description: "Report a mistake on a sheet or suggest a new printable.", alternates: { canonical: "/contact" } };

export default function Contact() {
  return (
    <TextPage title="Contact" lead="Report a mistake or ask for a sheet you could not find.">
      <section>
        <h2>Write to us</h2>
        <p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
        <p>If something is wrong on a sheet, include the page address and the sheet number printed under its title. If a page prints in the wrong size, tell us your browser and paper size.</p>
      </section>
    </TextPage>
  );
}
