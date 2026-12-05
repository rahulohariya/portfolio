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
};

// Order here = order on the site. Add new projects at the top.
export const projects: Project[] = [
  {
    id: "abbi-associates",
    name: "ABBI Associates",
    badge: "NEXT.JS",
    image: "abbi-associates.jpg",
    desc: "A Next.js site for a Coimbatore ready-mix concrete and construction company, with clear product, service and project pages and built-in SEO metadata.",
    tools: ["Next.js", "SEO", "Vercel"],
    url: "https://abbi-beta.vercel.app/",
    featured: true,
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
  },
  {
    id: "united-enterprises",
    name: "United Enterprises",
    badge: "WORDPRESS",
    image: "united-enterprises.png",
    desc: "Custom WordPress theme tuned for speed and scale — clear service categorization, intuitive menus, and strong search visibility.",
    tools: ["Figma", "WordPress", "CMS"],
    url: "https://unitedenterprises.co.in/",
  },
  {
    id: "queens-quinoa",
    name: "Queens Quinoa",
    badge: "WORDPRESS",
    image: "queens-quinoa.jpg",
    desc: "A minimal WordPress build that keeps the brand's story front and center — clean Figma wireframes translated into a fast, mobile-friendly, scalable site.",
    tools: ["Figma", "WordPress", "ACF"],
    url: "https://queensquinoa.com/",
  },
  {
    id: "avasa",
    name: "Avasa",
    badge: "WEBFLOW",
    image: "avasa.png",
    desc: "A minimalist, modular Webflow build with smooth animations and an elegant user journey, prototyped end-to-end in Figma.",
    tools: ["Figma", "Webflow"],
    url: "https://avaasa.us/",
  },
];

export const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);
