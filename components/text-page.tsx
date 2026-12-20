import type { ReactNode } from "react";
import { Top } from "./bits";

export function TextPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <Top />
      <main id="main">
        <div className="pad"><div className="wrap head"><h1>{title}</h1></div></div>
        <div className="wrap"><div className="prose">{children}</div></div>
      </main>
    </>
  );
}
