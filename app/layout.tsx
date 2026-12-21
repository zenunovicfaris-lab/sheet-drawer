import type { Metadata, Viewport } from "next";
import { Foot, Json } from "@/components/bits";
import { CONSENT } from "@/lib/consent";
import { season } from "@/lib/season";
import { SITE } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  applicationName: SITE.name,
  robots: SITE.live ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } } : { index: false, follow: false },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }, { url: "/icon-192.png", sizes: "192x192", type: "image/png" }], apple: "/apple-touch-icon.png" },
  manifest: "/manifest.webmanifest",
  openGraph: { siteName: SITE.name, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
  verification: { google: "hny46MCrt-Bz0eQtsrKU1zkKANfHDZ_HH9ojV5nCG4U" },
  other: SITE.adsense ? { "google-adsense-account": SITE.adsense } : {},
};
export const viewport: Viewport = { themeColor: season() ? "#a81e2b" : "#ffe873" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-season={season()}>
      {SITE.live && SITE.adsense && (
        <head>
          {/* Consent defaults have to run before any Google tag. */}
          <script dangerouslySetInnerHTML={{ __html: CONSENT }} />
          {/* React moves async scripts to the top of the head, ahead of the consent defaults. One with itemProp stays where it is. */}
          <script itemProp="ads" async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${SITE.adsense}`} crossOrigin="anonymous" />
        </head>
      )}
      <body>
        {children}
        <Foot />
        <Json data={{ "@context": "https://schema.org", "@graph": [
          { "@type": "Organization", "@id": `${SITE.url}/#org`, name: SITE.name, url: SITE.url, logo: { "@type": "ImageObject", url: `${SITE.url}/icon-512.png`, width: 512, height: 512 }, email: SITE.email, parentOrganization: { "@type": "Organization", name: SITE.owner.company, url: "https://zt-media.digital" }, publishingPrinciples: `${SITE.url}/editorial-policy`, correctionsPolicy: `${SITE.url}/editorial-policy` },
          { "@type": "WebSite", "@id": `${SITE.url}/#site`, name: SITE.name, url: SITE.url, inLanguage: "en-US", publisher: { "@id": `${SITE.url}/#org` } },
        ] }} />
      </body>
    </html>
  );
}
