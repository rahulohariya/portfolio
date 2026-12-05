import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { projects } from "@/data/projects";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Projects — Rahul Ohariya",
  description: "Selected web design & development projects by Rahul Ohariya — WordPress, Webflow, and Figma.",
  ogDescription: "Selected web design & development case studies in WordPress, Webflow, and Figma.",
  path: "/projects",
});

export default function Projects() {
  return (
    <>
      <section className="page-header pad-x">
        <SectionHeading as="h1">Projects</SectionHeading>
        <p className="lede">
          Prototyped in Figma, built in Webflow, WordPress &amp; Next.js — a selection of fast, conversion-focused sites
          I&apos;ve shipped.
        </p>
      </section>

      <section className="projects-section pad-x">
        <div className="project-list">
          {projects.map((p, i) => (
            <ProjectCard
              key={p.id}
              project={p}
              variant="full"
              index={i}
              total={projects.length}
              tilt={i % 2 === 0 ? -0.6 : 0.6}
            />
          ))}
        </div>
      </section>
    </>
  );
}
