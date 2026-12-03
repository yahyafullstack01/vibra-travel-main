import type { MetadataRoute } from "next";
import { getAllTripSlugs } from "@/lib/trips";

const BASE_URL = "https://vibratravel.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "/", priority: 1.0 },
    { path: "/trips", priority: 0.95 },
    { path: "/groups", priority: 0.9 },
    { path: "/for-businesses", priority: 0.9 },
    { path: "/schools", priority: 0.9 },
    { path: "/why-vibra", priority: 0.7 },
    { path: "/testemonials", priority: 0.6 },
    { path: "/contact", priority: 0.8 },
    { path: "/legal", priority: 0.3 },
  ];

  const tripPages = getAllTripSlugs().map((slug) => ({
    path: `/trips/${slug}`,
    priority: 0.85,
  }));

  return [...pages, ...tripPages].map(({ path, priority }) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "/" || path === "/trips" ? "weekly" : "monthly",
    priority,
  }));
}
