// AUTO-GENERATED from the original static site, then maintained by hand.
// Icon fields hold trusted inline SVG markup (rendered with dangerouslySetInnerHTML).

export type SocialLink = { label: string; href: string; external: boolean; icon: string };
export type Note = { text: string; rot: string; dur: string; delay: string; bg: string; z?: number; ml?: number; mt?: number };
export type Experience = { org: string; role: string; date: string; blurb: string };
export type Education = { org: string; degree: string; date: string };

export const socialLinks: SocialLink[] = [
  {
    "label": "LinkedIn",
    "href": "https://www.linkedin.com/in/rahulohariya/",
    "external": true,
    "icon": "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><rect x=\"4\" y=\"9.5\" width=\"3\" height=\"9\" fill=\"currentColor\"></rect><circle cx=\"5.5\" cy=\"6\" r=\"1.7\" fill=\"currentColor\"></circle><path d=\"M10.5 18.5v-9h3v1.3c.6-.9 1.7-1.6 3.1-1.6 2.5 0 3.9 1.7 3.9 4.5v4.8h-3v-4.3c0-1.3-.5-2.2-1.7-2.2-1 0-1.6.7-1.9 1.3-.1.3-.1.6-.1 1v4.2Z\" fill=\"currentColor\"></path></svg>"
  },
  {
    "label": "Notion",
    "href": "https://notion.rahulohariya.com",
    "external": true,
    "icon": "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><rect x=\"3.5\" y=\"3.5\" width=\"17\" height=\"17\" rx=\"3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"></rect><path d=\"M8.2 7.5v9h1.9v-6l4.1 6h1.7v-9h-1.9v6l-4-6Z\" fill=\"currentColor\"></path></svg>"
  },
  {
    "label": "Email",
    "href": "mailto:hi@rahulohariya.com",
    "external": false,
    "icon": "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><rect x=\"3\" y=\"5.5\" width=\"18\" height=\"13\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"></rect><path d=\"M4 6.5l8 6.5 8-6.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></svg>"
  },
  {
    "label": "WhatsApp",
    "href": "https://wa.me/+916261559267",
    "external": true,
    "icon": "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><path d=\"M12 2.5c5.2 0 9.5 4.2 9.5 9.5 0 5.2-4.2 9.5-9.5 9.5-1.6 0-3.2-.4-4.5-1.2L2.5 21.5l1.2-4.9C3 15.2 2.5 13.6 2.5 12 2.5 6.8 6.8 2.5 12 2.5Z\" fill=\"currentColor\"></path><path d=\"M8.7 7.6c-.3-.6-.5-.6-.8-.6h-.6c-.3 0-.7.1-1 .5-.4.4-1.3 1.2-1.3 3s1.4 3.4 1.6 3.7c.2.3 2.8 4.2 6.8 5.7 3.3 1.3 4-.1 4.7-.7.7-.6.7-1.2.5-1.4-.2-.3-2.4-1.4-2.7-1.5-.4-.1-.6-.2-.9.2-.3.4-1 1.3-1.2 1.5-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-2-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8.2-.2.4-.5.5-.7.2-.2.2-.4.3-.6.1-.2 0-.5-.1-.7-.1-.2-.9-2.3-1.1-2.7Z\" fill=\"#fbfbf8\"></path></svg>"
  }
];

export const homeNotes: Note[] = [
  {
    "text": "25+ projects shipped",
    "rot": "-4deg",
    "dur": "4.2s",
    "delay": "0s",
    "z": 4,
    "bg": "#b7f2b0",
    "ml": 0,
    "mt": 0
  },
  {
    "text": "conversion-focused",
    "rot": "3deg",
    "dur": "3.7s",
    "delay": "0.4s",
    "z": 3,
    "bg": "#ffc9c9",
    "ml": 90,
    "mt": -30
  },
  {
    "text": "IIM Ranchi grad",
    "rot": "-3deg",
    "dur": "4.1s",
    "delay": "0.15s",
    "z": 2,
    "bg": "#e6d7ff",
    "ml": -10,
    "mt": 16
  },
  {
    "text": "SEO-minded",
    "rot": "2deg",
    "dur": "3.6s",
    "delay": "0.5s",
    "z": 1,
    "bg": "#fbf29e",
    "ml": 100,
    "mt": -26
  }
];

export const aboutNotes: Note[] = [
  {
    "text": "25+ projects shipped",
    "rot": "-4deg",
    "dur": "4.2s",
    "delay": "0s",
    "bg": "#b7f2b0"
  },
  {
    "text": "conversion-focused",
    "rot": "3deg",
    "dur": "3.7s",
    "delay": "0.4s",
    "bg": "#ffc9c9"
  },
  {
    "text": "IIM Ranchi grad",
    "rot": "-3deg",
    "dur": "4.1s",
    "delay": "0.15s",
    "bg": "#e6d7ff"
  },
  {
    "text": "SEO-minded",
    "rot": "2deg",
    "dur": "3.6s",
    "delay": "0.5s",
    "bg": "#fbf29e"
  }
];

export const skills: string[] = [
  "UI/UX Design",
  "Web Development",
  "Webflow",
  "Figma",
  "Framer",
  "WordPress"
];

export const experienceHome: Experience[] = [
  {
    "org": "Freelance",
    "role": "Web Developer & Consultant",
    "date": "Now",
    "blurb": "Building fast, conversion-focused websites for startups — from strategy through launch."
  },
  {
    "org": "PixySquare",
    "role": "Web Development Intern",
    "date": "2024 – 25",
    "blurb": "Webflow, WordPress & Figma work across marketing initiatives."
  }
];

export const experienceAbout: Experience[] = [
  {
    "org": "Freelance",
    "role": "Web Developer & Consultant",
    "date": "Now",
    "blurb": "Building fast, conversion-focused websites for startups — from strategy through launch."
  },
  {
    "org": "PixySquare",
    "role": "Web Development Intern",
    "date": "2024 – 25",
    "blurb": "Webflow, WordPress & Figma work across marketing initiatives."
  },
  {
    "org": "IIM Ranchi",
    "role": "Media & Branding Cell",
    "date": "2022 – 24",
    "blurb": "Ran live streams and media outreach for national conferences."
  },
  {
    "org": "Adiveer Production",
    "role": "Content Creator",
    "date": "2020 – 22",
    "blurb": "Produced music videos and digital content."
  }
];

export const education: Education[] = [
  {
    "org": "Indian Institute of Management, Ranchi",
    "degree": "Integrated Programme in Management (BBA)",
    "date": "Oct 2022 – Jul 2025"
  },
  {
    "org": "Jawahar Navodaya Vidyalaya – JNV",
    "degree": "High School Diploma",
    "date": "Sep 2014 – Apr 2019"
  }
];

