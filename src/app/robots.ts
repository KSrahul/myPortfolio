import type { MetadataRoute } from "next";
import { siteUrl } from "@constant";

// Tells search engines they may read every page, and where the page list is.
// Served at /robots.txt.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteUrl}/sitemap.xml` };
}
