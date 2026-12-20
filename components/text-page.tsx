import type { ReactNode } from "react";
import { Top } from "./bits";

export function TextPage({ title, lead, children }: { title: string; lead?: string; children: ReactNode }) {
  return (
    <>
      <Top />
      <main id="main">
        <div className="mat"><div className="wrap page-head"><h1>{title}</h1>{lead && <p className="lead">{lead}</p>}</div></div>
        <div className="sec wrap"><div className="prose">{children}</div></div>
      </main>
    </>
  );
}
