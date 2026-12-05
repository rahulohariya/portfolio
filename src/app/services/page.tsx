import type { CSSProperties } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceRow } from "@/components/ServiceRow";
import { FIGURES } from "@/components/ServiceFigures";
import { TalkSection } from "@/components/TalkSection";
import { serviceDetails } from "@/data/service-details";
import { buildMetadata } from "@/lib/seo";
import "./services.css";

export const metadata = buildMetadata({
  title: "Services — Rahul Ohariya",
  description:
    "Web design & UI/UX, website development, automation, SEO & AI search optimization, custom software and care plans — everything from first sketch to long-term care.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="page-header pad-x">
        <SectionHeading as="h1">Services</SectionHeading>
        <p className="lede">
          Design, build, automate, grow, engineer and maintain — the whole journey from the first sketch to long-term
          care, handled in one place.
        </p>
      </section>

      <section className="svc-list">
        {serviceDetails.map((s) => {
          const Figure = FIGURES[s.figure];
          return (
            <ServiceRow key={s.n} style={{ "--tint": s.tint } as CSSProperties}>
              <div className="svc-text">
                <div className="svc-head">
                  <span className="svc-num">{s.n}</span>
                  <span className="svc-tag">{s.tag}</span>
                </div>
                <h2 className="svc-title">
                  <span className="svc-accent">{s.accent}</span> {s.title}
                </h2>
                <p className="svc-desc">{s.desc}</p>
                <a className="svc-cta" href="#talk">
                  {s.cta} <span aria-hidden="true">→</span>
                </a>
              </div>

              <div className="svc-fig-wrap">
                <div className="svc-fig hd-border">
                  <span className="svc-fig-label">Fig. {s.n}</span>
                  <Figure />
                </div>
                <p className="svc-caption">{s.caption}</p>
              </div>
            </ServiceRow>
          );
        })}
      </section>

      <div id="talk">
        <TalkSection />
      </div>
    </>
  );
}
