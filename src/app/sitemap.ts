import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

const PAGES = ["", "/about-us", "/support", "/customer-care", "/terms", "/privacy-policy", "/pricing-and-refunds", "/copyright-policy", "/grievance-redressal", "/app", "/app/festivals"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({ url: `${SITE.url}${p}` }));
}
