import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Public pages are open to crawlers. /shop/wishlist is allowed to be crawled so its noindex tag is seen.
// Tool pages and the API are kept out of the crawl.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/audit", "/api/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
