import { PostCard } from "@/components/PostCard";
import { SectionHeading } from "@/components/SectionHeading";
import { TalkSection } from "@/components/TalkSection";
import { getAllPosts } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Blog — Rahul Ohariya",
  description:
    "Notes on web design, development, Webflow, WordPress, SEO and building fast, conversion-focused websites.",
  path: "/blog",
});

export default function BlogIndex() {
  const posts = getAllPosts();
  return (
    <>
      <section className="page-header pad-x">
        <SectionHeading as="h1">Blog</SectionHeading>
        <p className="lede">
          Notes on web design, development, Webflow, WordPress and SEO — what I&apos;m learning while building fast,
          conversion-focused websites.
        </p>
      </section>

      <section className="post-list pad-x">
        {posts.length === 0 ? (
          <p className="post-empty">First posts coming soon. ✍️</p>
        ) : (
          posts.map((p) => <PostCard key={p.slug} post={p} />)
        )}
      </section>

      <TalkSection tight />
    </>
  );
}
