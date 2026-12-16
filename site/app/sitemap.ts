import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const SITE_URL = "https://nabil.dev.bd";

// The site is a single page; add new routes here as they ship.
const PAGES = ["/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((path) => ({ url: `${SITE_URL}${path}` }));
}
