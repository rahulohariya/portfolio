import Link from "next/link";
import { formatDate, type PostMeta } from "@/lib/blog";

export function PostCard({ post }: { post: PostMeta }) {
  return (
    <Link href={`/blog/${post.slug}`} className="post-card hd-border">
      <div className="post-card-meta">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span>·</span>
        <span>{post.readingMinutes} min read</span>
        {post.draft && <span className="draft-pill">DRAFT</span>}
      </div>
      <h2 className="post-card-title">{post.title}</h2>
      <p className="post-card-desc">{post.description}</p>
      {post.tags.length > 0 && (
        <div className="project-tools">
          {post.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      )}
      <span className="visit-live">Read post →</span>
    </Link>
  );
}
