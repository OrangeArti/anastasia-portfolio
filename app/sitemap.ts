import type { MetadataRoute } from "next";
import { langs } from "@/lib/dictionaries";
import { projects } from "@/lib/projects";
import { absolute } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const paths = ["", ...projects.map((p) => `/projects/${p.slug}`)];

  return paths.flatMap((path) =>
    langs.map((lang) => ({
      url: absolute(`/${lang}${path}`),
      lastModified,
      changeFrequency: "yearly" as const,
      priority: path === "" ? 1 : 0.8,
      alternates: {
        languages: Object.fromEntries(
          langs.map((l) => [l, absolute(`/${l}${path}`)]),
        ),
      },
    })),
  );
}
