import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import {
  aboutNotes,
  education,
  experienceAbout,
  experienceHome,
  homeNotes,
  skills,
  socialLinks,
} from "@/data/profile";
import { MagneticLink } from "./MagneticLink";
import { SectionHeading } from "./SectionHeading";

type Variant = "home" | "about";

function PortraitCircle() {
  return (
    <div className="portrait-wrap">
      <div className="portrait-arrow">
        <svg viewBox="0 0 56 70" width="56" height="70" fill="none">
          <path d="M50 6C30 2 8 14 10 40c0 8 4 16 10 22" stroke="#111" strokeWidth="2" strokeLinecap="round" />
          <path d="M20 62l-8-6M20 62l2-10" stroke="#111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="portrait-circle">
        <Image src="/images/rahul-photo.jpg" alt="Rahul Ohariya" fill sizes="118px" />
      </div>
      <span className="portrait-caption">Yours Truly</span>
    </div>
  );
}

const noteStyle = (n: (typeof homeNotes)[number]): CSSProperties =>
  ({
    "--r": n.rot,
    "--dur": n.dur,
    "--delay": n.delay,
    ...(n.z !== undefined ? { "--z": n.z } : {}),
    background: n.bg,
    ...(n.ml !== undefined ? { marginLeft: n.ml } : {}),
    ...(n.mt !== undefined ? { marginTop: n.mt } : {}),
  }) as CSSProperties;

export function AboutBlock({ variant }: { variant: Variant }) {
  const isHome = variant === "home";
  const notes = isHome ? homeNotes : aboutNotes;
  const experience = isHome ? experienceHome : experienceAbout;

  return (
    <section className="about-block pad-x container-sm">
      {isHome && <SectionHeading>About</SectionHeading>}

      <div className="about-columns">
        {/* LEFT: portrait + notes */}
        <div className="about-left">
          <PortraitCircle />
          <div className={isHome ? "note-stack" : "notes-grid"}>
            {notes.map((n) => (
              <div className="note" key={n.text} style={noteStyle(n)}>
                <span>{n.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: links, skills, education, experience */}
        <div className="about-right">
          <h3>Links</h3>
          <div className="links-row">
            {socialLinks.map((l) => (
              <MagneticLink
                key={l.label}
                className="link-circle magnetic"
                href={l.href}
                aria-label={l.label}
                {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                dangerouslySetInnerHTML={{ __html: l.icon }}
              />
            ))}
          </div>

          <h3>Skills</h3>
          <div className="skills-row">
            {skills.map((s) => (
              <span className="skill-chip" key={s}>
                {s}
              </span>
            ))}
          </div>

          {!isHome && (
            <>
              <h3>Education</h3>
              <div className="edu-list" style={{ marginBottom: 44 }}>
                {education.map((e) => (
                  <div className="edu-item" key={e.org}>
                    <div className="org">{e.org}</div>
                    <div className="degree">{e.degree}</div>
                    <div className="date">{e.date}</div>
                  </div>
                ))}
              </div>
            </>
          )}

          <h3>Experience</h3>
          <div className="exp-list">
            {experience.map((e) => (
              <div className="exp-item" key={e.org}>
                <div className="org">{e.org}</div>
                <div className="meta">
                  <span>{e.role}</span>
                  <span>{e.date}</span>
                </div>
                <p>{e.blurb}</p>
              </div>
            ))}
          </div>

          {isHome ? (
            <Link className="more-link" href="/about">
              <span>→</span> View more about Rahul Ohariya
            </Link>
          ) : (
            <a className="resume-link" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              <span>↓</span> Download Resume
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
