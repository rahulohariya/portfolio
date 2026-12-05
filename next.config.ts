import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Don't auto-generate AGENTS.md when running `next dev`
  agentRules: false,
  async redirects() {
    return [
      // Old design-tool URLs (kept so existing links / search results still work)
      { source: "/Home.dc.html", destination: "/", permanent: true },
      { source: "/About.dc.html", destination: "/about", permanent: true },
      { source: "/Projects.dc.html", destination: "/projects", permanent: true },
      // Old static-site URLs
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/projects.html", destination: "/projects", permanent: true },
      { source: "/ielts.html", destination: "/ielts", permanent: true },
      { source: "/invoice.html", destination: "/invoice", permanent: true },
    ];
  },
  async rewrites() {
    // Standalone tools that live as static HTML in /public, served on clean URLs
    return [
      { source: "/ielts", destination: "/ielts.html" },
      { source: "/invoice", destination: "/invoice.html" },
      // The visual editor (TinaCMS) is a static app generated into public/admin at build time
      { source: "/admin", destination: "/admin/index.html" },
    ];
  },
  async headers() {
    return [{ source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default nextConfig;
