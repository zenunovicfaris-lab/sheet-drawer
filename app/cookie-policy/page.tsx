import { TextPage } from "@/components/text-page";
import { SITE } from "@/lib/site";

export const metadata = { title: `Cookie Policy | ${SITE.name}`, description: `Which cookies are used on ${SITE.name}, what each kind is for, and how to change your choice.`, alternates: { canonical: "/cookie-policy" } };

export default function Page() {
  return (
    <TextPage title="Cookie policy" path="/cookie-policy" updated>
      <p>{SITE.name} itself sets no cookies. Making and printing sheets works without them. The cookies described here come from Google and its partners, through the ads that pay for the site.</p>
      <section>
        <h2>What they're for</h2>
        <table className="rows"><tbody><tr><td>Your choice</td><td>Remembers what you picked in the consent message, so it isn't shown on every page.</td></tr><tr><td>Advertising</td><td>Chooses ads, limits how often you see the same one, counts views and clicks, and helps stop fraud. With your consent, also used to personalize ads.</td></tr></tbody></table>
        <p>Names often seen are __gads, __gpi and FCCDCF on this site, and IDE on doubleclick.net. Google changes them from time to time and keeps its own list under <a href="https://policies.google.com/technologies/cookies">How Google uses cookies</a>.</p>
      </section>
      <section>
        <h2>Changing your mind</h2>
        <p>In the EEA, the UK and Switzerland, use Cookie settings at the bottom of the page. The new choice replaces the old one. Everywhere else, use <a href="https://adssettings.google.com">Google Ads Settings</a> or <a href="https://optout.aboutads.info">aboutads.info</a>.</p>
        <p>You can also block or delete cookies in your browser. Deleting them removes your saved choice too, so the message will come back.</p>
      </section>
      <section>
        <h2>More</h2>
        <p>What happens with personal data in general is in the <a href="/privacy-policy">privacy policy</a>.</p>
      </section>
    </TextPage>
  );
}
