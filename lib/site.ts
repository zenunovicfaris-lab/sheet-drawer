// The only file to change when the domain is bought.
export const SITE = {
  name: "Sheet Drawer",
  domain: "sheetdrawer.com",
  url: "https://sheetdrawer.com",
  email: "hello@sheetdrawer.com",
  /** False keeps every page out of search engines. Switch on when the domain is live. */
  live: true,
  /** AdSense publisher id (ca-pub-...). Empty means no ad code and no ads.txt. The code loads only when the site is live. */
  adsense: "",
  /** Ad unit ids, filled in after AdSense approves the site. Empty means no ad space on the page. */
  ads: { sheet: "", list: "" },
  /** Who runs the site, as shown on /about and in the legal pages. */
  owner: { person: "Damir Babić", profile: "https://www.linkedin.com/in/damir-babi%C4%87/", company: "ZT Media", country: "Bosnia and Herzegovina" },
  /** First day online, and the last day sheets or text changed. Search engines see both. */
  published: "2026-12-21",
  updated: "2026-12-21",
  /** Date shown on the legal pages. Change it when a policy really changes. */
  policies: "December 21, 2026",
  /** Public key that tells Bing and others about new pages (IndexNow). Not a secret: it is served at /<key>.txt. */
  indexnow: "d93f647b4acbc455d2bb446a47049469",
  /** First and last day of the Christmas look. It switches off by itself the day after. */
  christmas: [["2026-12-01", "2027-02-28"]] as [string, string][],
  /** First day of the daily release queue (YYYY-MM-DD). One queued page goes live per day. */
  queueStart: "2027-01-11",
};
