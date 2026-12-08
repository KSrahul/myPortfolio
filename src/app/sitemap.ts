import type { MetadataRoute } from "next";
import { siteUrl, pages, experience } from "@constant";

// The list of pages Google and other search engines should find, served at
// /sitemap.xml. Company pages are added from the experience list.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [pages.home, pages.experience, ...experience.map((job) => pages.company(job.id)), pages.skills, pages.about, pages.contact];
  return paths.map((path) => ({ url: `${siteUrl}${path === "/" ? "" : path}` }));
}
