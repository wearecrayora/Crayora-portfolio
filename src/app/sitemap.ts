import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: "monthly" | "yearly" = "monthly") => ({
    url: absoluteUrl(path),
    lastModified: now,
    changeFrequency,
    priority,
  });

  return [
    page("/", 1),
    page("/services", 0.9),
    ...services.map((s) => page(`/services/${s.slug}`, 0.9)),
    page("/sectors", 0.9),
    page("/reels", 0.8),
    page("/studio", 0.7),
    page("/process", 0.7),
    page("/work", 0.8),
    ...projects.map((p) => ({
      ...page(`/work/${p.slug}`, 0.7, "yearly"),
      images: [absoluteUrl(p.image.src)],
    })),
    page("/contact", 0.8, "yearly"),
  ];
}
