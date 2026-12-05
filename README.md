# rahulohariya.com

Personal portfolio + blog, built with **Next.js (App Router, TypeScript)**. Blog posts are **MDX files** in this repo — no database, no external CMS.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000  (draft posts are visible here)
npm run build    # production build (what Vercel runs)
```

Requires Node 20.9+.

## Write a blog post

1. Create `content/blog/my-post.mdx` (the file name becomes the URL: `/blog/my-post`).
2. Add frontmatter at the top, then write in Markdown:

```mdx
---
title: "My post title"
description: "One or two sentences — used on /blog and in Google / WhatsApp previews."
date: 2026-12-31
tags: ["Webflow", "SEO"]
cover: "/images/blog/my-cover.jpg"   # optional (file in public/images/blog/)
coverAlt: "Describe the image"        # optional
draft: false                          # true = hidden on the live site
---

Your post here. **Markdown**, images, tables, code blocks, and components all work.

<Callout emoji="🚀">Custom React components can be used inside posts.</Callout>
```

3. Commit and push — Vercel rebuilds and the post is live. It also appears in `/blog`, the RSS feed (`/blog/rss.xml`) and the sitemap automatically.

Required fields: `title`, `description`, `date`. Files starting with `_` are ignored. See `content/blog/welcome-to-the-blog.mdx` for a full example (it is a draft, so it only shows locally).

Add your own MDX components in `src/components/Mdx.tsx`.

## Visual editor (TinaCMS) at /admin

Write and publish posts in the browser instead of editing files. It is a visual layer on top of the same
`content/blog/*.mdx` files: **saving in the editor commits to GitHub, and Vercel redeploys**. The site never depends on
it, so if the editor is off or not configured, the site and the file-based workflow above keep working unchanged.

### One-time setup (about 10 minutes)

1. Sign in at <https://app.tina.io> with GitHub and **create a project** for the `rahulohariya/portfolio` repo,
   branch `main` (the free plan is enough for one editor).
2. In the project settings, add `https://www.rahulohariya.com` to the **allowed site URLs**.
3. Copy the project's **Client ID**, then create a **token** (Tokens tab).
4. In Vercel → this project → *Settings → Environment Variables*, add (Production **and** Preview):
   - `NEXT_PUBLIC_TINA_CLIENT_ID` = the Client ID
   - `TINA_TOKEN` = the token
5. Redeploy. Open **https://www.rahulohariya.com/admin** and log in.

Without those two variables the build simply skips the editor (`scripts/build.mjs`) and nothing else changes.

### Using it

*Blog posts → Create new*: fill in title, description, date, optional cover image and tags, write the post, then turn
**Draft off** and save. New posts start as drafts so nothing goes live by accident. The post is live about a minute
after saving. Images you upload are stored in `public/images/blog/`. The **Callout box** block is available in the editor.

### Trying it locally (no account needed)

```bash
npm run dev:cms     # http://localhost:3000/admin/index.html — edits write straight to content/blog/*.mdx
```

### Notes

- If you add a field or a component to `tina/config.ts`, run `npx tinacms build` once and commit the updated `tina/tina-lock.json`.
- `/admin` is marked `noindex`; the editor's own login protects it.

## Edit other content

| What | File |
| --- | --- |
| Projects (home + /projects) | `src/data/projects.ts` |
| Services flip-cards | `src/data/services.ts` |
| Tools grid | `src/data/tools.ts` |
| Links, skills, experience, education, notes | `src/data/profile.ts` |
| Email, WhatsApp, contact form URL | `src/lib/site.ts` |
| Page titles / descriptions / social previews | `export const metadata` in each `src/app/**/page.tsx` |
| Styles | `src/app/globals.css` |
| Images, resume, icons | `public/` |

## Structure

```
content/blog/        MDX posts
public/              static files (images, resume.pdf, standalone tools ielts.html / invoice.html)
src/app/             routes: /, /about, /projects, /blog, /blog/[slug], sitemap, robots, RSS
src/components/      UI (ServicesSection, ProjectCard, nav, …)
src/data/            editable content (see table above)
src/lib/             blog loader, SEO helper, site constants
next.config.ts       redirects (old URLs) + clean URLs for /ielts and /invoice
vercel.json          tells Vercel this is a Next.js project
```

## Deploy

Pushing to the production branch deploys on Vercel (framework is set in `vercel.json`). Other branches get a preview URL.
