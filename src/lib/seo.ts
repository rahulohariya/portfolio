import type { Metadata } from "next";
import { OG_IMAGE } from "./site";

type Options = {
  /** <title> */
  title: string;
  description: string;
  /** Path, e.g. "/about" (use "/" for home) */
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  type?: "website" | "profile" | "article";
  /** Absolute or root-relative image; defaults to the site OG cover */
  image?: { url: string; width?: number; height?: number; type?: string; alt?: string };
  /** For articles */
  publishedTime?: string;
  modifiedTime?: string;
  tags?: string[];
};

/** One place that keeps <title>, canonical, Open Graph and Twitter tags consistent. */
export function buildMetadata(o: Options): Metadata {
  const ogTitle = o.ogTitle ?? o.title;
  const ogDescription = o.ogDescription ?? o.description;
  const image = o.image ?? OG_IMAGE;
  return {
    title: o.title,
    description: o.description,
    robots: { index: true, follow: true },
    // RSS discovery lives here (not in the layout) because page-level `alternates` replace the layout's
    alternates: { canonical: o.path, types: { "application/rss+xml": "/blog/rss.xml" } },
    openGraph: {
      type: o.type ?? "website",
      title: ogTitle,
      description: ogDescription,
      url: o.path,
      siteName: "Rahul Ohariya",
      images: [image],
      ...(o.type === "article"
        ? { publishedTime: o.publishedTime, modifiedTime: o.modifiedTime, tags: o.tags }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [image.url],
    },
  };
}
