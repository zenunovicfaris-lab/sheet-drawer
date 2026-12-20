import { TextPage } from "@/components/text-page";
import { SITE } from "@/lib/site";

export const metadata = { title: `Privacy Policy | ${SITE.name}`, description: `What ${SITE.name} does and does not collect.`, alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <TextPage title="Privacy policy">
      <p>Last updated December 20, 2026.</p>
      <section>
        <h2>What you type stays with you</h2>
        <p>Sheets are made in your browser. Names, headings and settings are not sent to us and are not saved. There are no accounts, and we do not ask for your name or email address.</p>
      </section>
      <section>
        <h2>Server logs</h2>
        <p>Our hosting provider processes technical data such as your IP address, browser type and the page you asked for. This is needed to deliver the site and protect it from abuse.</p>
      </section>
      <section>
        <h2>Advertising</h2>
        {SITE.adsense ? (
          <>
            <p>This site shows ads from Google. Google and its partners use cookies to show ads based on your visits to this and other sites, and to measure them. Where the law requires it, you are asked for consent before these cookies are used.</p>
            <p>You can turn off personalized ads in <a href="https://adssettings.google.com">Google Ads Settings</a>. Read <a href="https://policies.google.com/technologies/partner-sites">how Google uses data from sites that use its services</a>.</p>
          </>
        ) : <p>This site does not show ads or set advertising cookies at the moment. If that changes, this page will be updated first.</p>}
      </section>
      <section>
        <h2>Children</h2>
        <p>The site is meant for parents and teachers. We do not knowingly collect personal information from children.</p>
      </section>
      <section>
        <h2>Questions</h2>
        <p>If you write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>, we use your message and address only to reply. You can ask us to delete them at any time.</p>
      </section>
    </TextPage>
  );
}
