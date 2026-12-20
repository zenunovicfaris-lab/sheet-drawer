import type { MetadataRoute } from "next";
import { CATS, PAGES, imgOf, path } from "@/lib/catalog";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", ...Object.keys(CATS).map((c) => `/${c}`), "/about", "/contact"].map((u) => ({ url: SITE.url + u })),
    ...PAGES.map((p) => ({ url: SITE.url + path(p), lastModified: p.publish, images: p.variants.map((v) => SITE.url + imgOf(p, v)) })),
  ];
}
