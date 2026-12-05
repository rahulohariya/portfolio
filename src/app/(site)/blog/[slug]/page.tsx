import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Mdx } from "@/components/Mdx";
import { TalkSection } from "@/components/TalkSection";
import { formatDate, getAllPosts, getPost } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return buildMetadata({
    title: `${post.title} — Rahul Ohariya`,
    ogTitle: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.date,
    modifiedTime: post.updated ?? post.date,
    tags: post.tags,
    ...(post.cover ? { image: { url: post.cover, alt: post.coverAlt ?? post.title } } : {}),
  });
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    image: `${SITE_URL}${post.cover ?? "/images/og-cover.jpg"}`,
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    keywords: post.tags.join(", "),
    author: { "@type": "Person", name: "Rahul Ohariya", url: SITE_URL },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="post pad-x">
        <Link href="/blog" className="post-back">
          ← All posts
        </Link>
        <header className="post-header">
          <div className="post-card-meta">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>·</span>
            <span>{post.readingMinutes} min read</span>
            {post.draft && <span className="draft-pill">DRAFT</span>}
          </div>
          <h1 className="post-title">{post.title}</h1>
          <p className="post-lede">{post.description}</p>
          {post.tags.length > 0 && (
            <div className="project-tools">
              {post.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          )}
        </header>

        {post.cover && (
          <div className="post-cover hd-border">
            <Image src={post.cover} alt={post.coverAlt ?? post.title} fill sizes="(max-width: 820px) 100vw, 720px" priority />
          </div>
        )}

        <Mdx source={post.content} />
      </article>

      <TalkSection tight />
    </>
  );
}
