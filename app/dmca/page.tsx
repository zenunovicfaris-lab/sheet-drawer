import { TextPage } from "@/components/text-page";
import { SITE } from "@/lib/site";

export const metadata = { title: `Copyright and DMCA Notices | ${SITE.name}`, description: `How to report content on ${SITE.name} that you believe infringes your copyright.`, alternates: { canonical: "/dmca" } };

export default function Page() {
  return (
    <TextPage title="Copyright and DMCA" path="/dmca" updated>
      <p>If something here copies your work, tell us and we'll look at it right away.</p>
      <section>
        <h2>What to send</h2>
        <p>Write to <a href={`mailto:${SITE.email}?subject=Copyright`}>{SITE.email}</a> with:</p>
        <ul className="dots"><li>the work you own, with a link if it's online</li><li>the address of the page here that copies it</li><li>your name, address, phone number and email</li><li>a statement that you believe in good faith the use isn't allowed by the owner, its agent or the law</li><li>a statement, under penalty of perjury, that the notice is accurate and that you are the owner or may act for them</li><li>your signature, typed is fine</li></ul>
      </section>
      <section>
        <h2>What happens next</h2>
        <p>If the notice is complete, we take the material down while we check. If you think something of yours was removed by mistake, send a counter-notice to the same address.</p>
      </section>
      <section>
        <h2>Copies of our sheets</h2>
        <p>Found our PDFs on another site? We'd like to know about that too.</p>
      </section>
    </TextPage>
  );
}
