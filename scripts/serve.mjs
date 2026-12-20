// Serves out/ the way the host does: /page finds page.html.
import fs from "node:fs";
import http from "node:http";
import path from "node:path";

const types = { html: "text/html", css: "text/css", js: "text/javascript", svg: "image/svg+xml", webp: "image/webp", woff: "font/woff", woff2: "font/woff2", pdf: "application/pdf", xml: "application/xml", txt: "text/plain" };
export function serve(port = 0, root = "out") {
  const server = http.createServer((q, r) => {
  const u = decodeURIComponent(new URL(q.url, "http://x").pathname);
  const base = path.resolve(root), f = ["", ".html", "/index.html"].map((s) => path.resolve(base, "." + u + s)).find((x) => x.startsWith(base + path.sep) && fs.existsSync(x) && fs.statSync(x).isFile());
  r.writeHead(f ? 200 : 404, { "content-type": types[(f ?? "x.html").split(".").pop()] ?? "application/octet-stream" });
  r.end(fs.readFileSync(f ?? `${root}/404.html`));
}).listen(port);
  return { base: `http://localhost:${server.address().port}`, close: () => server.close() };
}
if (process.argv[1]?.endsWith("serve.mjs")) console.log(serve(4310, process.argv[2]).base);
