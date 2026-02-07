import { MetadataRoute } from "next";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://www.urjapranichealing.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/services", "/training", "/gallery", "/testimonials", "/contact"];
  return routes.map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : ("monthly" as const),
    priority: path === "" ? 1 : 0.8,
  }));
}
