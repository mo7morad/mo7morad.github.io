import type { MetadataRoute } from "next";
import { CASE_STUDIES } from "@/data/projects";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    { path: "/", priority: 1 },
    { path: "/about/", priority: 0.85 },
    { path: "/cv/", priority: 0.85 },
  ].map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority,
  }));

  const workRoutes = CASE_STUDIES.map((study) => ({
    url: `${SITE_URL}/work/${study.slug}/`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...workRoutes];
}
