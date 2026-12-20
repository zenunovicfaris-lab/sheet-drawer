import { TextPage } from "@/components/text-page";
import { SITE } from "@/lib/site";

export const metadata = { title: `Terms of Use | ${SITE.name}`, description: `What you may do with the printable sheets on ${SITE.name}, and what you may not.`, alternates: { canonical: "/terms" } };

export default function Page() {
  return (
    <TextPage title="Terms of use" path="/terms" updated>
      <p>These terms apply when you use {SITE.domain}, run by {SITE.owner.company}, {SITE.owner.country}. If you don't agree with them, please don't use the site.</p>
      <section>
        <h2>What you may do</h2>
        <p>Print as many copies as you like for yourself, your family, your classroom, your library or your office. Hand them out, send the PDF to your students and link to any page.</p>
      </section>
      <section>
        <h2>What you may not do</h2>
        <p>Don't sell the sheets, alone or inside a product or a paid download. Don't upload the files to another website or app, and don't copy pages in bulk with a program. Search and answer engines that our robots.txt lets in may read and quote the site with a link. If you want to use a sheet in something you publish, <a href="/contact">ask us</a>.</p>
      </section>
      <section>
        <h2>Who owns what</h2>
        <p>The sheets, text and design belong to {SITE.owner.company}. Map outlines come from public domain data of the US Census Bureau and Natural Earth. The typefaces are free fonts used under their own licenses.</p>
      </section>
      <section>
        <h2>Accuracy</h2>
        <p>We check dates, sizes and answers, but we can't promise that everything is right. The <a href="/disclaimer">disclaimer</a> says where you should double-check.</p>
      </section>
      <section>
        <h2>Ads and links</h2>
        <p>The site shows ads from Google and links to other websites. We don't control them and aren't responsible for what they offer.</p>
      </section>
      <section>
        <h2>Liability</h2>
        <p>The site is provided as it is, free of charge and without a warranty. As far as the law allows, we aren't liable for losses that come from using it. Nothing here limits rights you have as a consumer.</p>
      </section>
      <section>
        <h2>Law and changes</h2>
        <p>These terms follow the law of {SITE.owner.country}. If you're a consumer, you keep the protection of the law where you live. We may change the terms, and the date above shows when that last happened.</p>
      </section>
    </TextPage>
  );
}
