import { TextPage } from "@/components/text-page";
import { CATS } from "@/lib/catalog";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <TextPage title="This page is not here" lead="The address may be wrong, or the sheet has not been released yet.">
      <section>
        <h2>Look in one of these</h2>
        <ul className="links">{Object.entries(CATS).map(([c, x]) => <li key={c}><a href={`/${c}`}>{x.h1}</a></li>)}</ul>
      </section>
    </TextPage>
  );
}
