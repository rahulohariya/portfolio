export type CaseStudy = {
  /** One line under the title on the case study page */
  tagline: string;
  /** 2-3 sentence overview (can repeat/extend `desc`) */
  overview: string;
  /** What was actually done, as short bullet points */
  approach: string[];
  /** Honest, qualitative outcome — no invented metrics */
  result: string;
};

export type Project = {
  /** URL anchor on /projects (e.g. /projects#abbi-associates) */
  id: string;
  name: string;
  /** Small label on the image, e.g. WORDPRESS */
  badge: string;
  /** File inside /public/images */
  image: string;
  /** Description shown on /projects */
  desc: string;
  /** Shorter/alternate description for the homepage card (falls back to desc) */
  homeDesc?: string;
  tools: string[];
  /** Live site */
  url: string;
  /** Show on the homepage (first four featured are used) */
  featured?: boolean;
  /**
   * When present, the project tile links to /projects/{id} (a case study page with
   * desktop/tablet/mobile mockups, built from public/images/case-studies/{id}-{desktop,tablet,mobile}.jpg)
   * instead of straight to the live site. Omit for a project that shouldn't have one yet.
   */
  caseStudy?: CaseStudy;
  /** True = the tile shows but doesn't link anywhere (no case study, no live site) */
  disableLink?: boolean;
};

// Order here = order on the site. Add new projects at the top.
export const projects: Project[] = [
  {
    id: "sculp-tattoo-studio",
    name: "Sculp Tattoo Studio",
    badge: "NEXT.JS",
    image: "sculp-tattoo-studio.jpg",
    desc: "A Next.js site for a long-running Bangalore tattoo studio — gallery, styles, booking and reviews built to convert first-time visitors into consultations.",
    tools: ["Next.js", "SEO", "Vercel"],
    url: "https://sculp-tattoo-studios.vercel.app/",
    caseStudy: {
      tagline: "A booking-focused site for a decade-old tattoo studio",
      overview:
        "Sculp Tattoo Studio has been tattooing in Bangalore since 2013 with a strong local reputation (4.8★, 1,200+ Google reviews) but no site that reflected it. I built a Next.js site organised around the studio's eight tattoo styles, a featured-work gallery, and a clear path to booking a consultation.",
      approach: [
        "Built the site in Next.js, structured around Home, About, Gallery, Blogs and Contact",
        "Laid out all eight styles (freehand, blackwork, minimalism, cover-ups and more) as their own sections, each with a \"Book this style\" call to action",
        "Put studio trust signals — hours, location, 4.8★ rating, review count — right in the hero",
        "Set up SEO metadata so the studio shows up for \"tattoo studio Bangalore\" searches",
      ],
      result:
        "Sculp now has a site that matches a decade of reputation and reviews, with every style and featured piece leading back to a booking consultation.",
    },
  },
  {
    id: "abbi-associates",
    name: "ABBI Associates",
    badge: "NEXT.JS",
    image: "abbi-associates.jpg",
    desc: "A Next.js site for a Coimbatore ready-mix concrete and construction company, with clear product, service and project pages and built-in SEO metadata.",
    tools: ["Next.js", "SEO", "Vercel"],
    url: "https://abbi-beta.vercel.app/",
    featured: true,
    caseStudy: {
      tagline: "A fast, SEO-ready site for a ready-mix concrete company",
      overview:
        "ABBI Associates needed a site that could list products, equipment and completed projects for a construction and building-materials business in Coimbatore, without turning into a slow, hard-to-edit page pile. I built it as a proper Next.js app instead of a page builder, so it loads fast and stays easy to extend.",
      approach: [
        "Built the whole site with the Next.js App Router for speed and clean routing",
        "Split it into clear Products, Equipment, Services and Projects sections so the catalogue can grow",
        "Wired up canonical URLs, Open Graph tags and a sitemap from the start",
        "Deployed on Vercel for fast, reliable hosting",
      ],
      result:
        "ABBI now has a lightweight, fast-loading site that's straightforward for the team to extend as they add new products, equipment and completed projects.",
    },
  },
  {
    id: "mega-mulchers",
    name: "Mega Mulchers",
    badge: "WORDPRESS",
    image: "mega-mulchers.png",
    desc: "Rebuilt on WordPress from Webflow for better scalability and content control, with on-page SEO and performance tuning for search visibility.",
    tools: ["WordPress", "SEO", "CMS"],
    url: "https://megamulchers.com.au/",
    featured: true,
    caseStudy: {
      tagline: "Moving from Webflow to WordPress for long-term content control",
      overview:
        "Mega Mulchers' site had outgrown Webflow — the team wanted to edit services, quotes and blog posts themselves without going through a developer every time. I rebuilt it on WordPress, carrying over the existing landscape-supply and service catalogue into a proper CMS structure.",
      approach: [
        "Rebuilt the Webflow site on WordPress so the team can edit pages themselves",
        "Carried the landscape-supply and service catalogue over into a CMS-friendly structure",
        "Tuned on-page SEO — titles, headings and internal links — for local search",
        "Cleaned up render-blocking assets and checked load times for better Core Web Vitals",
      ],
      result:
        "The Mega Mulchers team can now update services, quotes and blog posts on their own, without needing a developer for every small change.",
    },
  },
  {
    id: "crappy-presentations",
    name: "Crappy Presentations",
    badge: "WEBFLOW",
    image: "crappy-presentations.png",
    desc: "A CMS-driven Webflow site with playful micro-interactions and smooth animations matched to the brand's quirky identity.",
    homeDesc:
      "A playful, CMS-driven Webflow site with custom micro-interactions and energetic page transitions.",
    tools: ["Figma", "Webflow"],
    url: "https://www.crappypresentations.com/",
    featured: true,
    // No caseStudy, and the tile links nowhere for now: the client has since rebranded and
    // redesigned the live site, so neither a case study nor the live link reflects this work.
    disableLink: true,
  },
  {
    id: "house-of-calisthenics",
    name: "House of Calisthenics",
    badge: "WEBFLOW",
    image: "house-of-calisthenics.png",
    desc: "Webflow with custom JavaScript for interactive forms and dynamic elements — energetic transitions, tested across every device.",
    tools: ["Figma", "Webflow", "JS"],
    url: "https://www.houseofcalisthenics.com/live-coaching",
    featured: true,
    caseStudy: {
      tagline: "A landing page built to fill a weekly live coaching class",
      overview:
        "House of Calisthenics runs a live group coaching session every week and needed a landing page that could turn Instagram traffic into sign-ups. I built a dedicated Webflow page with a booking form, backed by custom JavaScript for the bits Webflow's native fields couldn't handle.",
      approach: [
        "Built a dedicated Webflow landing page for the weekly live coaching session",
        "Added an always-current \"next session\" date and time block",
        "Wrote custom JavaScript for the booking form and the skill-level selector",
        "Designed mobile-first, since most sign-ups arrive from Instagram on a phone",
      ],
      result:
        "The page gives House of Calisthenics a single, fast link to drop into Instagram bios and stories that's always pointed at the next class.",
    },
  },
  {
    id: "united-enterprises",
    name: "United Enterprises",
    badge: "WORDPRESS",
    image: "united-enterprises.png",
    desc: "Custom WordPress theme tuned for speed and scale — clear service categorization, intuitive menus, and strong search visibility.",
    tools: ["Figma", "WordPress", "CMS"],
    url: "https://unitedenterprises.co.in/",
    caseStudy: {
      tagline: "A fast WordPress rebuild for a precision manufacturer",
      overview:
        "United Enterprises needed their machining and forging catalogue — services, machines, industries, clients — organised clearly for the engineers and procurement teams who actually read it, without the bloat a typical page-builder theme brings.",
      approach: [
        "Built a custom WordPress theme instead of a page-builder-heavy template",
        "Organised Services, Machines, Industries and Clients into clear, separate sections",
        "Set up on-page SEO and internal linking across every product category",
        "Optimised images and theme code for faster loads on catalogue-heavy pages",
      ],
      result:
        "The site now loads quickly even with a large parts catalogue, and the team can keep adding machines and clients without the structure getting messy.",
    },
  },
  {
    id: "queens-quinoa",
    name: "Queens Quinoa",
    badge: "WORDPRESS",
    image: "queens-quinoa.jpg",
    desc: "A minimal WordPress build that keeps the brand's story front and center — clean Figma wireframes translated into a fast, mobile-friendly, scalable site.",
    tools: ["Figma", "WordPress", "ACF"],
    url: "https://queensquinoa.com/",
    caseStudy: {
      tagline: "A minimal, editorial WordPress build for a quinoa exporter",
      overview:
        "Queens Quinoa wanted their site to read like a brand story first and a product catalogue second — numbers, farm photography and certifications doing the convincing, not a wall of sales copy. I took their Figma wireframes and built them out on WordPress with ACF, so the team can edit everything themselves.",
      approach: [
        "Turned Figma wireframes into a minimal, content-first WordPress build",
        "Used Advanced Custom Fields so the team can edit stats, products and pages without touching code",
        "Kept the brand's photography-led, editorial style consistent across every template",
        "Built it mobile-first, since most first-touch traffic arrives from a phone",
      ],
      result:
        "Queens Quinoa has a fast, mobile-friendly site that keeps their 13 years of farm and export story front and center, and that their team can update on their own.",
    },
  },
  {
    id: "avasa",
    name: "Avasa",
    badge: "WEBFLOW",
    image: "avasa.png",
    desc: "A minimalist, modular Webflow build with smooth animations and an elegant user journey, prototyped end-to-end in Figma.",
    tools: ["Figma", "Webflow"],
    url: "https://avaasa.us/",
    caseStudy: {
      tagline: "A dark, data-forward site for a real-estate automation startup",
      overview:
        "Avasa builds software that automates leasing workflows for real-estate teams, and wanted a site that looked as technical as the product. I prototyped the whole flow in Figma, then built it in Webflow as a modular, dark, data-forward design system.",
      approach: [
        "Prototyped the full user journey in Figma before building anything in Webflow",
        "Built a modular design system so new sections reuse the same components",
        "Added scroll-triggered animations without slowing the page down",
        "Kept the dark, data-forward look consistent from the homepage through to the demo-booking flow",
      ],
      result:
        "Avasa now has a site that looks and feels like the automation product it's selling, with a design system that makes adding new pages straightforward.",
    },
  },
];

export const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);
