import type { Metadata, Viewport } from "next";
import { Foot } from "@/components/bits";
import { SITE } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  applicationName: SITE.name,
  robots: SITE.live ? { index: true, follow: true, googleBot: { "max-image-preview": "large" } } : { index: false, follow: false },
  icons: { icon: "/icon.svg" },
};
export const viewport: Viewport = { themeColor: "#0c4a40" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      {SITE.adsense && (
        <head>
          <script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${SITE.adsense}`} crossOrigin="anonymous" />
        </head>
      )}
      <body>
        {children}
        <Foot />
      </body>
    </html>
  );
}
