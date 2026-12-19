import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/** Search engines are kept out until the public address is set. */
export default function robots(): MetadataRoute.Robots {
  if (!siteUrl) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${siteUrl}/sitemap.xml` };
}
