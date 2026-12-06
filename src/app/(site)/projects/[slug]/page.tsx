import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DeviceFrame } from "@/components/DeviceFrame";
import { projects } from "@/data/projects";
import { buildMetadata } from "@/lib/seo";

type Params = { slug: string };

const withCaseStudy = projects.filter((p) => p.caseStudy);

export function generateStaticParams(): Params[] {
  return withCaseStudy.map((p) => ({ slug: p.id }));
}

function getProject(slug: string) {
  return withCaseStudy.find((p) => p.id === slug);
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || !project.caseStudy) return {};
  return buildMetadata({
    title: `${project.name} — case study — Rahul Ohariya`,
    description: project.caseStudy.tagline,
    path: `/projects/${project.id}`,
    image: {
      url: `/images/case-studies/${project.id}-desktop.jpg`,
      width: 1200,
      height: 750,
      type: "image/jpeg",
      alt: `${project.name} on desktop`,
    },
  });
}

export default async function CaseStudy({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || !project.caseStudy) notFound();
  const { caseStudy } = project;

  const i = withCaseStudy.findIndex((p) => p.id === project.id);
  const next = withCaseStudy[(i + 1) % withCaseStudy.length];

  return (
    <>
      <section className="case-hero">
        <Link href="/projects" className="case-back">
          ← All projects
        </Link>
        <div className="case-tag-row">
          <span className="project-badge">{project.badge}</span>
        </div>
        <h1 className="case-title">{project.name}</h1>
        <p className="case-tagline">{caseStudy.tagline}</p>
        <div className="case-cta-row">
          <a href={project.url} target="_blank" rel="noopener noreferrer" className="case-visit">
            Visit live site ↗
          </a>
          <div className="case-tools">
            {project.tools.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
      </section>

      <div className="device-gallery">
        <DeviceFrame kind="desktop" src={`/images/case-studies/${project.id}-desktop.jpg`} alt={`${project.name} — desktop view`} />
        <div className="device-stack">
          <DeviceFrame kind="tablet" src={`/images/case-studies/${project.id}-tablet.jpg`} alt={`${project.name} — tablet view`} />
          <DeviceFrame kind="mobile" src={`/images/case-studies/${project.id}-mobile.jpg`} alt={`${project.name} — mobile view`} />
        </div>
      </div>

      <section className="case-section">
        <h2>Overview</h2>
        <p>{caseStudy.overview}</p>
      </section>

      <section className="case-section">
        <h2>Approach</h2>
        <ul className="case-approach">
          {caseStudy.approach.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>

      <section className="case-section">
        <h2>Result</h2>
        <p>{caseStudy.result}</p>
      </section>

      <nav className="case-nav">
        <Link href="/projects">← All projects</Link>
        <Link href={`/projects/${next.id}`}>Next: {next.name} →</Link>
      </nav>
    </>
  );
}
