import type { MetadataRoute } from "next";
import { noIndex, siteUrl } from "./lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(noIndex ? {} : { sitemap: new URL("sitemap.xml", siteUrl).href }),
  };
}
