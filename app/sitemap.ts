import type { MetadataRoute } from "next";
import { CATS, PAGES, imgOf, path } from "@/lib/catalog";
import { GRADES } from "@/lib/grades";
import { SITE } from "@/lib/site";
import { LIVE_GUIDES, guidePath } from "@/lib/guides";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", ...Object.keys(CATS).map((c) => `/${c}`), ...GRADES.map((g) => `/worksheets/${g.slug}`), "/christmas", "/about", "/contact", "/editorial-policy", "/privacy-policy", "/cookie-policy", "/terms", "/disclaimer", "/dmca"].map((u) => ({ url: SITE.url + u, lastModified: SITE.updated })),
    ...(LIVE_GUIDES.length ? [{ url: `${SITE.url}/guides`, lastModified: LIVE_GUIDES.map((g) => g.approved!).sort().at(-1) }] : []),
    ...LIVE_GUIDES.map((g) => ({ url: SITE.url + guidePath(g), lastModified: g.approved })),
    ...PAGES.map((p) => ({ url: SITE.url + path(p), lastModified: p.publish ?? SITE.updated, images: p.variants.map((v) => SITE.url + imgOf(p, v)) })),
  ];
}
