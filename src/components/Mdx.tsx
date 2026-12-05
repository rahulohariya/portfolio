import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

/** Components available inside every .mdx post. Add your own here and use them as <Callout>…</Callout>. */
const components = {
  a: ({ href = "", children, ...rest }: ComponentPropsWithoutRef<"a">) => {
    const external = /^(https?:)?\/\//.test(href) || href.startsWith("mailto:");
    return external ? (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    ) : (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  },
  // eslint-disable-next-line @next/next/no-img-element
  img: (props: ComponentPropsWithoutRef<"img">) => <img loading="lazy" alt="" {...props} />,
  Callout: ({ emoji = "💡", children }: { emoji?: string; children: ReactNode }) => (
    <aside className="callout hd-border">
      <span className="callout-emoji" aria-hidden="true">
        {emoji}
      </span>
      <div>{children}</div>
    </aside>
  ),
};

export function Mdx({ source }: { source: string }) {
  return (
    <div className="prose">
      <MDXRemote
        source={source}
        components={components}
        options={{ mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug] } }}
      />
    </div>
  );
}
