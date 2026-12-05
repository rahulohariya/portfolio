"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/** One row on the Services page. Fades in when scrolled into view and starts its figure's animation then. */
export function ServiceRow({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -60px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <article ref={ref} className={`svc-row${seen ? " in-view" : ""}`} style={style}>
      {children}
    </article>
  );
}
