import { TextPage } from "@/components/text-page";
import { SITE } from "@/lib/site";

export const metadata = { title: `Privacy Policy | ${SITE.name}`, description: `What ${SITE.name} collects, what it does not, how Google ads use cookies here, and the choices you have.`, alternates: { canonical: "/privacy-policy" } };

export default function Page() {
  return (
    <TextPage title="Privacy policy" path="/privacy-policy" updated>
      <p>This policy covers {SITE.domain}, which is run by {SITE.owner.company}, {SITE.owner.country} ("we"). Write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a> about anything on this page.</p>
      <section>
        <h2>What you type on a sheet</h2>
        <p>Sheets are drawn in your browser. Names, dates, headings and settings stay on your device. They are not sent to us and not saved. The search box works the same way: it looks through a list on your device. If you open a tracing sheet from the home page, the name travels in the part of the address after #, which browsers do not send to a server.</p>
      </section>
      <section>
        <h2>What we collect</h2>
        <p>You don't need an account and we don't ask for your name. Our hosting provider, Cloudflare, processes technical data such as your IP address, browser type and the page requested, to deliver the site and protect it from abuse. We don't keep a copy of those logs ourselves.</p>
        <p>To see which sheets are useful, we count visits with Cloudflare Web Analytics, which sets no cookies and doesn't follow individual visitors. When you download or print a PDF, we also count the page, the kind of sheet, whether you changed its settings, the paper size and your country. No IP address, name or other identifier is stored with that count.</p>
        <p>If you write to us, we keep your message and address only as long as we need to answer it.</p>
      </section>
      <section>
        <h2>Advertising and cookies</h2>
        <p>The site is paid for by ads from Google AdSense. Third parties, including Google, use cookies, web beacons and IP addresses to serve ads based on your visits to this and other websites, and to measure them.</p>
        <p>You can turn off personalized ads in <a href="https://adssettings.google.com">Google Ads Settings</a>, or for many companies at once at <a href="https://optout.aboutads.info">aboutads.info</a>. Google explains the rest in <a href="https://policies.google.com/technologies/partner-sites">How Google uses information from sites that use its services</a>. Our <a href="/cookie-policy">cookie policy</a> lists what is set and why.</p>
      </section>
      <section>
        <h2>Visitors in the EEA, the UK and Switzerland</h2>
        <p>Before advertising cookies are used, Google's consent message asks for your choice. You can change it later with Cookie settings at the bottom of any page. Ads are based on your consent. Server logs are based on our legitimate interest in keeping the site running and safe.</p>
        <p>You can ask to see, correct or delete personal data we hold about you, object to its use, or complain to the data protection authority where you live.</p>
      </section>
      <section>
        <h2>Visitors in California and other US states</h2>
        <p>We don't sell your information for money. Letting Google use cookies for personalized ads can count as "sharing" or "targeted advertising" under some state laws. To opt out, use the Google settings above or turn on Global Privacy Control in your browser. You can also ask us what we hold about you or have it deleted, and we won't treat you differently for asking.</p>
      </section>
      <section>
        <h2>Children</h2>
        <p>The site is written for parents, teachers and other adults who print sheets for children. It isn't directed to children under 13, and we don't knowingly collect personal information from them. If you think a child has sent us something, tell us and we'll delete it.</p>
      </section>
      <section>
        <h2>Where data goes</h2>
        <p>Google and Cloudflare may process data in the United States and other countries, using the safeguards described in their own policies.</p>
      </section>
      <section>
        <h2>Changes</h2>
        <p>When this policy changes, the new version is posted here with a new date.</p>
      </section>
    </TextPage>
  );
}
