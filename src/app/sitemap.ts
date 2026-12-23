// src/app/sitemap.ts
import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/clinic";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const routes = ["/", "/services/", "/appointment/", "/doctors/", "/contact/"];

  return routes.map((route) => ({
    url: `${SITE_CONFIG.url}${route}`,
    lastModified,
    changeFrequency: route === "/" || route === "/appointment/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route === "/appointment/" ? 0.9 : 0.8,
  }));
}