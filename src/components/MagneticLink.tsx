"use client";

import { useRef, type ComponentPropsWithoutRef } from "react";

type Props = ComponentPropsWithoutRef<"a"> & { strength?: number };

const canAnimate = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** An <a> that gently follows the cursor (desktop, motion-allowed only). */
export function MagneticLink({ strength = 0.3, onMouseMove, onMouseLeave, ...rest }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  return (
    <a
      ref={ref}
      {...rest}
      onMouseMove={(e) => {
        onMouseMove?.(e);
        const el = ref.current;
        if (!el || !canAnimate()) return;
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
      }}
      onMouseLeave={(e) => {
        onMouseLeave?.(e);
        const el = ref.current;
        if (!el) return;
        el.style.transition = "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)";
        el.style.transform = "translate(0, 0)";
        clearTimeout(timer.current);
        timer.current = setTimeout(() => {
          el.style.transition = "";
        }, 400);
      }}
    />
  );
}
