import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";
// Pages stay crawlable before launch so search engines can read their noindex tag.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, ...(SITE.live ? { sitemap: `${SITE.url}/sitemap.xml` } : {}) };
}
