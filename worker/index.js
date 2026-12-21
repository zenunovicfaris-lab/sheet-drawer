// Serves the static site. The one thing it adds: /api/event counts a PDF download or print
// (page, kind of sheet, whether the settings were changed, paper size, country) in Workers Analytics Engine.
// No IP address, cookie or identifier is stored.
const str = (v, n) => (typeof v === "string" ? v.slice(0, n) : "");

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/event") return env.ASSETS.fetch(request);
    if (request.method !== "POST") return new Response(null, { status: 405 });
    let e;
    try { e = JSON.parse((await request.text()).slice(0, 1000)); } catch { return new Response(null, { status: 400 }); }
    const action = str(e?.a, 10);
    if (action !== "download" && action !== "print") return new Response(null, { status: 400 });
    const page = str(e.p, 120) || "/";
    env.EVENTS?.writeDataPoint({
      blobs: [action, page, str(e.k, 40), e.c ? "changed" : "default", str(e.s, 10), str(request.cf?.country, 4)],
      doubles: [1],
      indexes: [page.slice(0, 90)],
    });
    return new Response(null, { status: 204, headers: { "cache-control": "no-store" } });
  },
};
