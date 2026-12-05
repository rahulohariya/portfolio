// tina/config.ts
import { defineConfig } from "tinacms";
var branch = process.env.NEXT_PUBLIC_TINA_BRANCH || process.env.VERCEL_GIT_COMMIT_REF || process.env.HEAD || "main";
var config_default = defineConfig({
  branch,
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,
  build: { outputFolder: "admin", publicFolder: "public" },
  // Images uploaded in the editor land in public/images/blog and are referenced as /images/blog/<file>
  media: { tina: { mediaRoot: "images/blog", publicFolder: "public" } },
  schema: {
    collections: [
      {
        name: "post",
        label: "Blog posts",
        path: "content/blog",
        format: "mdx",
        // New posts start as drafts so nothing is published by accident
        defaultItem: () => ({ draft: true, date: (/* @__PURE__ */ new Date()).toISOString() }),
        ui: {
          filename: {
            // File name = URL slug (/blog/<slug>)
            slugify: (values) => (values?.title || "new-post").toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
          }
        },
        fields: [
          { type: "string", name: "title", label: "Title", isTitle: true, required: true },
          {
            type: "string",
            name: "description",
            label: "Description (shown on /blog and in Google / WhatsApp previews)",
            required: true,
            ui: { component: "textarea" }
          },
          {
            type: "datetime",
            name: "date",
            label: "Publish date",
            required: true,
            ui: { dateFormat: "YYYY-MM-DD", timeFormat: "" }
          },
          {
            type: "datetime",
            name: "updated",
            label: "Last updated (optional)",
            ui: { dateFormat: "YYYY-MM-DD", timeFormat: "" }
          },
          { type: "string", name: "tags", label: "Tags", list: true },
          { type: "image", name: "cover", label: "Cover image (optional)" },
          { type: "string", name: "coverAlt", label: "Cover image description (alt text)" },
          {
            type: "boolean",
            name: "draft",
            label: "Draft (turn off to publish)"
          },
          {
            type: "rich-text",
            name: "body",
            label: "Post",
            isBody: true,
            // Components usable inside posts. Keep in sync with src/components/Mdx.tsx
            templates: [
              {
                name: "Callout",
                label: "Callout box",
                fields: [
                  { type: "string", name: "emoji", label: "Emoji" },
                  { type: "rich-text", name: "children", label: "Text", isBody: true }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
});
export {
  config_default as default
};
