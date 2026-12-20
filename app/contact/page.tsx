import { TextPage } from "@/components/text-page";
import { SITE } from "@/lib/site";

export const metadata = { title: `Contact ${SITE.name}`, description: "Report a mistake on a sheet, ask for a new one, or write about copyright, privacy or advertising.", alternates: { canonical: "/contact" } };
const mail = (subject: string) => `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`;

export default function Contact() {
  return (
    <TextPage title="Contact" path="/contact">
      <section>
        <h2>Write to us</h2>
        <p><a href={mail("Sheet Drawer")}>{SITE.email}</a></p>
        <p>We read everything and usually answer within a few days. Messages in English are easiest for us.</p>
      </section>
      <section>
        <h2>A mistake on a sheet</h2>
        <p>Send the address of the page and the sheet number printed under its title, so we see the same problems you do. If something prints in the wrong size, add your browser, your printer and the paper. <a href={mail("Mistake on a sheet")}>Report a mistake</a></p>
      </section>
      <section>
        <h2>A sheet you couldn&apos;t find</h2>
        <p>Tell us what you need and which grade or purpose it&apos;s for. <a href={mail("Sheet request")}>Ask for a sheet</a></p>
      </section>
      <section>
        <h2>Anything official</h2>
        <p>Copyright notices go through the <a href="/dmca">DMCA page</a>. For personal data, see the <a href="/privacy-policy">privacy policy</a>. The site is published by {SITE.owner.company}, {SITE.owner.country}.</p>
      </section>
    </TextPage>
  );
}
