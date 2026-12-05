import { AboutBlock } from "@/components/AboutBlock";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { ServicesSection } from "@/components/ServicesSection";
import { TalkSection } from "@/components/TalkSection";
import { ToolsSection } from "@/components/ToolsSection";
import { featuredProjects } from "@/data/projects";
import { buildMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import Link from "next/link";

export const metadata = buildMetadata({
  title: "Rahul O.| AI & Web",
  description:
    "Rahul Ohariya — web developer & designer building fast, conversion-focused websites in Figma, Webflow, and WordPress.",
  path: "/",
  ogTitle: "Rahul Ohariya — Web Developer & Designer",
  ogDescription: "Fast, conversion-focused websites in Figma, Webflow, and WordPress — from strategy through launch.",
});

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Rahul Ohariya",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/images/og-cover.jpg`,
  jobTitle: "Web Developer & Designer",
  email: "mailto:hi@rahulohariya.com",
  alumniOf: { "@type": "CollegeOrUniversity", name: "IIM Ranchi" },
  knowsAbout: ["Web Development", "UI/UX Design", "Webflow", "WordPress", "Figma", "SEO"],
  sameAs: ["https://www.linkedin.com/in/rahulohariya"],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />

      {/* HERO */}
      <section className="hero pad-x">
        <h1>Hi, I&apos;m Rahul</h1>
        <p className="hero-sub">
          I design and build fast, search-ready websites, plus the automations behind them, so your business gets found, trusted and chosen.
        </p>

        <div className="hero-notes">
          <div className="hero-note" style={{ ["--r" as string]: "-7deg", background: "#b7f2b0" }}>
            <span>
              Available
              <br />
              for hire
            </span>
          </div>
          <div className="hero-note hero-note-wave">
            <span>👋</span>
          </div>
        </div>
      </section>

      <ServicesSection />
      <AboutBlock variant="home" />
      <ToolsSection />

      {/* PROJECTS */}
      <section className="projects-section pad-x">
        <SectionHeading>Projects</SectionHeading>
        <div className="project-list">
          {featuredProjects.map((p, i) => (
            <ProjectCard key={p.id} project={p} variant="compact" index={i} total={featuredProjects.length} tilt={0} />
          ))}
        </div>
        <div className="view-all">
          <Link href="/projects">→ View all projects</Link>
        </div>
      </section>

      <TalkSection />
    </>
  );
}
