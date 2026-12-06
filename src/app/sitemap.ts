import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { projects } from "@/data/projects";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/about", "/projects", "/blog"].map((p) => ({
    url: `${SITE_URL}${p || "/"}`,
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : 0.8,
  }));
  const posts = getAllPosts().map((p) => ({
    url: `${SITE_URL}/blog/${p.slug}`,
    lastModified: p.updated ?? p.date,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));
  const caseStudies = projects
    .filter((p) => p.caseStudy)
    .map((p) => ({
      url: `${SITE_URL}/projects/${p.id}`,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    }));
  return [...pages, ...posts, ...caseStudies];
}
