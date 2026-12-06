"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, type CSSProperties } from "react";
import type { Project } from "@/data/projects";

type Props = {
  project: Project;
  /** "compact" = homepage card (links to /projects#id); "full" = /projects card (links to the live site) */
  variant: "compact" | "full";
  index: number;
  total: number;
  /** Degrees; the cards alternate a tiny tilt like paper pinned to a board */
  tilt?: number;
};

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasFinePointer = () => window.matchMedia("(pointer: fine)").matches;

export function ProjectCard({ project, variant, index, total, tilt = 0 }: Props) {
  const full = variant === "full";
  const ref = useRef<HTMLElement | null>(null);
  const setRef = useCallback((el: HTMLElement | null) => {
    ref.current = el;
  }, []);

  // Scroll-in "stacking" reveal
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const base = `rotate(${tilt}deg)`;
    if (prefersReducedMotion()) {
      el.style.opacity = "1";
      el.style.transform = base;
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        el.style.transition = "none";
        el.style.animation = "cardStackIn 0.7s cubic-bezier(0.16,1,0.3,1) both";
        el.style.opacity = "1";
        raf = requestAnimationFrame(() => {
          el.style.transform = base;
          el.style.transition = "transform 0.2s ease-out, box-shadow 0.2s ease-out";
        });
        io.disconnect();
      },
      { threshold: 0.2, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [tilt]);

  // 3D tilt following the cursor (desktop only)
  useEffect(() => {
    const el = ref.current;
    if (!el || project.disableLink || prefersReducedMotion() || !hasFinePointer()) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(1000px) rotate(${tilt * 0.3}deg) rotateY(${px * 4}deg) rotateX(${-py * 4}deg) translateY(-4px)`;
      el.style.boxShadow = "6px 8px 0 rgba(17,17,17,0.9)";
    };
    const onLeave = () => {
      el.style.transition = "transform 0.3s ease-out, box-shadow 0.3s ease-out";
      el.style.transform = `rotate(${tilt}deg)`;
      el.style.boxShadow = "none";
      clearTimeout(timer);
      timer = setTimeout(() => {
        el.style.transition = "";
      }, 300);
    };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      clearTimeout(timer);
    };
  }, [tilt]);

  const style = {
    "--tilt": `${tilt}deg`,
    "--sticky-top": `${110 + index * 22}px`,
    "--z": index + 1,
  } as CSSProperties;

  const className = `project-card${full ? " project-card--full" : ""}${project.disableLink ? " project-card--static" : ""} hd-border`;
  const Title = full ? "h2" : "h3";
  const hasCaseStudy = Boolean(project.caseStudy);
  const caseStudyHref = `/projects/${project.id}`;
  const image = (
    <div className="project-img">
      <Image
        src={`/images/${project.image}`}
        alt={project.name}
        fill
        sizes="(max-width: 820px) 100vw, 400px"
      />
      <span className="project-badge">{project.badge}</span>
    </div>
  );
  const text = (
    <div className="project-text">
      {full && (
        <div className="project-index">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </div>
      )}
      <Title className="project-title">{project.name}</Title>
      <p className="project-desc">{full ? project.desc : (project.homeDesc ?? project.desc)}</p>
      {full && (
        <>
          <div className="project-tools">
            {project.tools.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          {project.disableLink ? null : hasCaseStudy ? (
            <span className="view-case-study">View case study →</span>
          ) : (
            <span className="visit-live">Visit live site ↗</span>
          )}
        </>
      )}
    </div>
  );

  // Not linked anywhere yet (e.g. the live site no longer reflects this work): show the
  // tile, but it's not clickable.
  if (project.disableLink) {
    return (
      <div id={project.id} ref={setRef as (el: HTMLDivElement | null) => void} className={className} style={style}>
        {image}
        {text}
      </div>
    );
  }

  // With a case study, the whole tile (home and /projects) links to it; the live site is
  // one click further, from the case study page itself. Without one, it behaves as before.
  if (hasCaseStudy) {
    return (
      <Link id={project.id} ref={setRef} href={caseStudyHref} className={className} style={style}>
        {image}
        {text}
      </Link>
    );
  }

  return full ? (
    <a
      id={project.id}
      ref={setRef}
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      style={style}
    >
      {image}
      {text}
    </a>
  ) : (
    <Link ref={setRef} href={`/projects#${project.id}`} className={className} style={style}>
      {image}
      {text}
    </Link>
  );
}
