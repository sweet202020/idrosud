import { siteUrl } from "@/content/config";
import type { MetadataRoute } from "next";
import { sectors } from "@/content/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    ...sectors.map((s) => `/${s.slug}`),
    "/chi-siamo",
    "/contatti",
    "/promozioni",
  ].map((path) => ({
    url: new URL(path || "/", siteUrl).href,
    changeFrequency: "monthly",
    priority: path ? 0.7 : 1,
  }));
}
