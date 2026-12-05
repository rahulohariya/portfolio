# Blog posts

Add a post = add an `.mdx` file in this folder. See `welcome-to-the-blog.mdx` for a full example.

- File name = URL (`my-post.mdx` → `/blog/my-post`)
- Required frontmatter: `title`, `description`, `date`
- Optional: `tags`, `cover`, `coverAlt`, `updated`, `draft`
- `draft: true` posts are hidden on the live site (visible with `npm run dev`)
- Files starting with `_` are ignored
- Cover/inline images go in `public/images/blog/`
