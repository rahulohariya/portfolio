"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { services } from "@/data/services";
import { SectionHeading } from "./SectionHeading";
import { FIGURES } from "./ServiceFigures";

const FIG_BY_TAG = {
  DESIGN: FIGURES.design,
  BUILD: FIGURES.build,
  AUTOMATE: FIGURES.automate,
  RETAINER: FIGURES.care,
  GROWTH: FIGURES.growth,
  PREMIUM: FIGURES.software,
} as const;

/** The animated illustration on the front of a card, tinted with that service's colour. */
function ServiceArt({ tag, bg }: { tag: string; bg: string }) {
  const Fig = FIG_BY_TAG[tag as keyof typeof FIG_BY_TAG];
  if (!Fig) return null;
  return (
    <div className="service-art" style={{ ["--tint" as string]: bg }} aria-hidden="true">
      <Fig />
    </div>
  );
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasFinePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches;

function ServiceIcon({ html }: { html: string }) {
  return <span className="service-icon" dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Mobile: slides in from alternating sides, tap to flip. */
function ServiceSlide({ service, side }: { service: (typeof services)[number]; side: "left" | "right" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.25, rootMargin: "0px 0px -60px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-side={side}
      className={`service-slide${inView ? " in-view" : ""}${flipped ? " flipped" : ""}`}
      onClick={() => setFlipped((f) => !f)}
    >
      <div className="service-card-inner">
        <div className="service-face service-face--front hd-border">
          <ServiceArt tag={service.tag} bg={service.bg} />
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
            <ServiceIcon html={service.icon} />
            <span className="service-tag">{service.tag}</span>
          </div>
          <div>
            <h3 className="service-title">{service.title}</h3>
            <span className="tap-hint">Tap to flip →</span>
          </div>
        </div>
        <div className="service-face service-face--back hd-border" style={{ background: service.bg }}>
          <span className="service-tag">{service.tag}</span>
          <p className="service-desc">{service.desc}</p>
        </div>
      </div>
    </div>
  );
}

export function ServicesSection() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [auto, setAuto] = useState<number | null>(null);
  const [tapped, setTapped] = useState<Set<number>>(new Set());
  const hoveredRef = useRef<number | null>(null);
  hoveredRef.current = hovered;

  // Gentle auto-demo: every few seconds one card flips by itself (not while hovering it)
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let off: ReturnType<typeof setTimeout> | undefined;
    const id = setInterval(() => {
      const candidates = services.map((_, i) => i).filter((i) => i !== hoveredRef.current);
      const pick = candidates[Math.floor(Math.random() * candidates.length)];
      setAuto(pick);
      off = setTimeout(() => setAuto((a) => (a === pick ? null : a)), 1300);
    }, 2600);
    return () => {
      clearInterval(id);
      clearTimeout(off);
    };
  }, []);

  return (
    <section className="services-section pad-x">
      <SectionHeading>Services</SectionHeading>
      <p className="services-lede">Hover a card to flip it</p>

      <div className="services-grid">
        {services.map((s, i) => {
          const flipped = hovered === i || auto === i || tapped.has(i);
          return (
            <div
              key={s.title}
              className={`service-card${s.colSpan === 2 ? " service-card--wide" : ""}${flipped ? " flipped" : ""}`}
              style={{ gridColumn: `span ${s.colSpan}`, gridRow: `span ${s.rowSpan}` }}
              tabIndex={0}
              onMouseEnter={() => hasFinePointer() && setHovered(i)}
              onMouseLeave={() => setHovered((h) => (h === i ? null : h))}
              onFocus={() => setHovered(i)}
              onBlur={() => setHovered((h) => (h === i ? null : h))}
              onClick={() => {
                if (hasFinePointer()) return;
                setTapped((t) => {
                  const n = new Set(t);
                  n.has(i) ? n.delete(i) : n.add(i);
                  return n;
                });
              }}
            >
              <div className="service-card-inner">
                <div className="service-face service-face--front hd-border">
                  <ServiceArt tag={s.tag} bg={s.bg} />
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
                    <ServiceIcon html={s.icon} />
                    <span className="service-tag">{s.tag}</span>
                  </div>
                  <h3 className="service-title">{s.title}</h3>
                </div>
                <div className="service-face service-face--back hd-border" style={{ background: s.bg }}>
                  <span className="service-tag">{s.tag}</span>
                  <p className="service-desc">{s.desc}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* mobile: cards slide in from alternating sides as you scroll */}
      <div className="services-scroller">
        {services.map((s, i) => (
          <ServiceSlide key={s.title} service={s} side={i % 2 === 0 ? "left" : "right"} />
        ))}
      </div>
      <div className="view-all" style={{ marginTop: 36 }}>
        <Link href="/services">→ See every service in detail</Link>
      </div>
    </section>
  );
}
