import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";
// Search engines, the AdSense crawler and assistants that link to their sources are welcome.
// Crawlers that only copy for training or for SEO tools bring no readers.
const COPIERS = ["GPTBot", "CCBot", "ClaudeBot", "Bytespider", "meta-externalagent", "Amazonbot", "PetalBot", "AhrefsBot", "MJ12bot", "DotBot", "BLEXBot", "DataForSeoBot", "Barkrowler", "SeekportBot", "ImagesiftBot"];
const WELCOME = ["Googlebot", "Googlebot-Image", "Bingbot", "Mediapartners-Google", "AdsBot-Google", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Perplexity-User", "Claude-SearchBot", "Claude-User", "Google-Extended", "Applebot", "DuckAssistBot", "Pinterestbot"];
export default function robots(): MetadataRoute.Robots {
  // Pages stay crawlable before launch so search engines can read their noindex tag.
  return { rules: [{ userAgent: "*", allow: "/" }, { userAgent: WELCOME, allow: "/" }, { userAgent: COPIERS, disallow: "/" }], ...(SITE.live ? { sitemap: `${SITE.url}/sitemap.xml`, host: SITE.url } : {}) };
}
