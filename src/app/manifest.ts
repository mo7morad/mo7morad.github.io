import type { MetadataRoute } from "next";
import { PROFILE } from "@/data/profile";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PROFILE.name} · Software Engineer`,
    short_name: PROFILE.name,
    description:
      "Backend-grounded software engineer building cloud APIs, PostgreSQL pipelines, native iOS/iPadOS apps, and applied AI systems.",
    start_url: "/",
    display: "standalone",
    background_color: "#F8F5F0",
    theme_color: "#2D6A5B",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
