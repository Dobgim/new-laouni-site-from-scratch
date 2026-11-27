import type { MetadataRoute } from "next";
import { categories } from "@/data/equipment";
import { events } from "@/data/events";
import { areas } from "@/data/areas";
import { posts } from "@/data/blog";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, freq: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: absoluteUrl(path),
    lastModified: now,
    changeFrequency: freq,
    priority,
  });
  return [
    page("/", 1, "weekly"),
    page("/quote", 0.9, "weekly"),
    page("/equipment-hire", 0.9),
    ...categories.map((c) => page(`/equipment-hire/${c.slug}`, 0.85)),
    page("/events", 0.8),
    ...events.map((e) => page(`/events/${e.slug}`, 0.8)),
    page("/pricing", 0.8),
    page("/service-areas", 0.7),
    ...areas.map((a) => page(`/service-areas/${a.slug}`, 0.7)),
    page("/gallery", 0.6),
    page("/blog", 0.6, "weekly"),
    ...posts.map((p) => ({ ...page(`/blog/${p.slug}`, 0.6), lastModified: new Date(p.date) })),
    page("/about", 0.5),
    page("/faqs", 0.5),
    page("/contact", 0.6),
    page("/privacy-policy", 0.2, "yearly"),
    page("/terms-and-conditions", 0.2, "yearly"),
  ];
}
