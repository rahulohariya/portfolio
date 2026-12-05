export type ServiceDetail = {
  /** "01" … "06" */
  n: string;
  tag: string;
  /** The highlighted first word of the headline (handwritten + highlighter) */
  accent: string;
  /** The rest of the headline */
  title: string;
  desc: string;
  cta: string;
  /** Caption under the animated figure */
  caption: string;
  /** Sticky-note colour (matches the flip cards on the home page) */
  tint: string;
  /** Which animated figure to show (see components/ServiceFigures.tsx) */
  figure: "design" | "build" | "automate" | "growth" | "software" | "care";
};

export const serviceDetails: ServiceDetail[] = [
  {
    n: "01",
    tag: "DESIGN",
    accent: "Design",
    title: "of experiences and interfaces.",
    desc: "Users are at the heart of my experience creation process. I design relevant products pixel by pixel that they love to use. Full process in Figma, from wireframes to visual design.",
    cta: "Start a design project",
    caption: "Fig. 01 — the canvas. pixels, placed with intent.",
    tint: "#ffe08a",
    figure: "design",
  },
  {
    n: "02",
    tag: "BUILD",
    accent: "Build",
    title: "websites and custom builds.",
    desc: "I specialise in developing fully self-managed websites using the latest technologies, achieving performance, quality and security. Webflow, Framer, WordPress or fully custom Next.js code.",
    cta: "Start a build",
    caption: "Fig. 02 — the craft. clean code, shipped on schedule.",
    tint: "#b7d9f2",
    figure: "build",
  },
  {
    n: "03",
    tag: "AUTOMATE",
    accent: "Automate",
    title: "workflows and integrations.",
    desc: "Form submissions triggering emails, CRM entries, notifications and more. Connected and running on autopilot, so your operations keep moving while you sleep.",
    cta: "Automate the busywork",
    caption: "Fig. 03 — the linkage. motion that feeds itself.",
    tint: "#b7f2b0",
    figure: "automate",
  },
  {
    n: "04",
    tag: "GROWTH",
    accent: "Grow",
    title: "with SEO and AI search optimization.",
    desc: "Classic SEO plus visibility in ChatGPT, Perplexity and Google AI Overviews. Showing up in AI answers, not just search rankings. Your website, findable everywhere.",
    cta: "Get found everywhere",
    caption: "Fig. 04 — the ascent. data, pointing up.",
    tint: "#ffc9c9",
    figure: "growth",
  },
  {
    n: "05",
    tag: "PREMIUM",
    accent: "Engineer",
    title: "custom software development.",
    desc: "Booking systems, internal dashboards, member portals. Real tools for the business, not just marketing sites. Built to fit the way your team actually works.",
    cta: "Engineer a real tool",
    caption: "Fig. 05 — the seam. software under the surface.",
    tint: "#e6d7ff",
    figure: "software",
  },
  {
    n: "06",
    tag: "RETAINER",
    accent: "Maintain",
    title: "website management and care plans.",
    desc: "Ongoing updates, monitoring, backups and support after launch. A retainer, not a one-off build. Your website, our responsibility, for the long term.",
    cta: "Keep it protected",
    caption: "Fig. 06 — the vault. always on, watched over.",
    tint: "#f2b7df",
    figure: "care",
  },
];
