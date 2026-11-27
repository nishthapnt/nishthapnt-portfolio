import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// One-page site: the home page is the only URL worth indexing.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl.toString(), changeFrequency: "monthly", priority: 1 }];
}
