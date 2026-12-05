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
public/              static files (images, resume.pdf) and public/tools/*.js (scripts of the standalone tools)
src/app/(site)/      the portfolio: /, /about, /projects, /blog, /blog/[slug], RSS, 404
src/app/(ielts)/     standalone tool: /ielts   (own root layout + CSS)
src/app/(invoice)/   standalone tool: /invoice (own root layout + CSS, noindex)
src/app/             sitemap + robots
src/components/      UI (ServicesSection, ProjectCard, nav, …)
src/data/            editable content (see table above)
src/lib/             blog loader, SEO helper, site constants
next.config.ts       redirects (old URLs)
vercel.json          tells Vercel this is a Next.js project
```

## Deploy

Pushing to the production branch deploys on Vercel (framework is set in `vercel.json`). Other branches get a preview URL.

## Standalone tools (/ielts, /invoice)

These are full-screen apps with their own look, so each has its **own root layout** (route groups `(ielts)`,
`(invoice)`): their CSS never mixes with the portfolio's, and moving between a tool and the portfolio is a full
page load. Each tool = `markup.html` + `*.css` in its folder and a plain script in `public/tools/`.

- **Invoice payment details are not in the source.** Account number, IFSC and UPI start empty and are remembered
  in your browser (localStorage key `invoice_payment`) after you type them once. `/invoice` is `noindex`.
- IELTS keeps using the localStorage key `ielts_state`.
- Don't add `<Link>`s to or from the tools; use plain `<a>` tags.
