import type { MetadataRoute } from "next";
import { CASE_STUDIES } from "@/data/projects";

export const dynamic = "force-static";

const BASE_URL = "https://morad.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = ["", "/about/", "/cv/"].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const workRoutes = CASE_STUDIES.map((study) => ({
    url: `${BASE_URL}/work/${study.slug}/`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...workRoutes];
}
