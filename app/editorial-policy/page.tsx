import { TextPage } from "@/components/text-page";
import { SITE } from "@/lib/site";
import { LIVE_GUIDES } from "@/lib/guides";

export const metadata = { title: `Editorial Policy | ${SITE.name}`, description: `Where the facts on ${SITE.name} come from, how answer keys are checked, and how mistakes are corrected.`, alternates: { canonical: "/editorial-policy" } };

export default function Page() {
  return (
    <TextPage title="How sheets are made and checked" path="/editorial-policy" updated>
      <section>
        <h2>What gets a page</h2>
        <p>A sheet goes online when it does something useful on paper. We don't make a separate page for every small change, because you can change the sheet yourself. We don't use cartoon characters or brands that belong to someone else.</p>
      </section>
      <section>
        <h2>Where facts come from</h2>
        <table className="rows"><tbody><tr><td>Holidays</td><td><a href="https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/">US Office of Personnel Management</a></td></tr><tr><td>Grade levels</td><td><a href="https://www.thecorestandards.org/Math/">Common Core State Standards</a></td></tr><tr><td>Cooking temperatures</td><td><a href="https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart">USDA safe temperature chart</a></td></tr><tr><td>Maps</td><td>US Census Bureau and <a href="https://www.naturalearthdata.com">Natural Earth</a></td></tr><tr><td>Sight words</td><td>Edward Dolch's lists of 220 words</td></tr></tbody></table>
      </section>
      <section>
        <h2>How answers are checked</h2>
        <p>Answer keys are calculated together with the problems. Before every update, a separate test solves thousands of problems again and compares the results. It also confirms that each sudoku has one solution, that every maze has a way out, and that nothing is printed outside the page.</p>
      </section>
      {LIVE_GUIDES.length > 0 && <section>
        <h2>Guides</h2>
        <p>Guides answer one question each and link to the sheets that go with it. {SITE.owner.person} reads every guide and checks its numbers before it's listed. The date under the title is the day it was checked.</p>
      </section>}
      <section>
        <h2>Corrections</h2>
        <p><a href="/contact">Tell us</a> the page and the sheet number under the title. Wrong answers and dates are fixed first.</p>
      </section>
      <section>
        <h2>Advertising</h2>
        <p>Ads pay for the site. Advertisers don't decide what we publish and don't see it beforehand. We don't take paid posts, and there are no ads inside the PDFs.</p>
      </section>
      <section>
        <h2>Who is responsible</h2>
        <p>{SITE.owner.person} runs the site and answers for what's on it. It's published by {SITE.owner.company}. There's more on the <a href="/about">about page</a>.</p>
      </section>
    </TextPage>
  );
}
