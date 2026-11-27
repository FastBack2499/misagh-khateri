import type { MetadataRoute } from "next";
import { noIndex, siteUrl } from "./lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return noIndex ? [] : [{ url: siteUrl }];
}
