import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  const paths = ["", "/treatments", "/wellness", "/our-process", "/enquiry", ...services.map((s) => `/treatments/${s.slug}`)];
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
