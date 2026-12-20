import type { ReactNode } from "react";
import { Json, Top } from "./bits";
import { SITE } from "@/lib/site";

export function TextPage({ title, path, updated, children }: { title: string; path?: string; updated?: boolean; children: ReactNode }) {
  return (
    <>
      <Top />
      <main id="main">
        <div className="pad"><div className="wrap head"><h1>{title}</h1></div></div>
        <div className="wrap"><div className="prose">{updated && <p>Last updated {SITE.policies}.</p>}{children}</div></div>
      </main>
      {path && <Json data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Home", ""], [title, path]].map(([name, u], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE.url + u })) }} />}
    </>
  );
}
