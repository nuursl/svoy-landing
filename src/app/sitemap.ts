import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.siteUrl;
  const routes = [
    "/",
    "/demo/",
    "/demo/cabinet/",
    "/pricing/",
    "/how-it-works/",
    "/case/burger-na-raione/",
    "/s/burger-na-raione/",
    "/contacts/",
    "/privacy/",
    "/terms/",
    "/login/",
    "/register/",
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route === "/demo/" || route === "/pricing/" ? 0.9 : 0.7,
  }));
}
