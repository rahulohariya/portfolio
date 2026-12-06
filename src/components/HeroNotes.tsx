"use client";

import { useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";

type DragState = {
  startX: number;
  startY: number;
  baseX: number;
  baseY: number;
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
};

function DraggableNote({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const drag = useRef<DragState | null>(null);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    el.setPointerCapture(e.pointerId);

    const bounds = el.closest(".hero")?.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    const margin = 4;
    let minX = -Infinity, maxX = Infinity, minY = -Infinity, maxY = Infinity;
    if (bounds) {
      minX = pos.x + (bounds.left + margin - elRect.left);
      maxX = pos.x + (bounds.right - margin - elRect.right);
      minY = pos.y + (bounds.top + margin - elRect.top);
      maxY = pos.y + (bounds.bottom - margin - elRect.bottom);
    }

    drag.current = { startX: e.clientX, startY: e.clientY, baseX: pos.x, baseY: pos.y, minX, maxX, minY, maxY };
    setDragging(true);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const x = Math.min(d.maxX, Math.max(d.minX, d.baseX + (e.clientX - d.startX)));
    const y = Math.min(d.maxY, Math.max(d.minY, d.baseY + (e.clientY - d.startY)));
    setPos({ x, y });
  };

  const endDrag = () => {
    drag.current = null;
    setDragging(false);
  };

  return (
    <div
      ref={ref}
      className={`hero-note-drag${dragging ? " hero-note-drag-active" : ""}`}
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      {children}
    </div>
  );
}

export function HeroNotes() {
  return (
    <div className="hero-notes">
      <DraggableNote>
        <div className="hero-note" style={{ ["--r" as string]: "-7deg", background: "#b7f2b0" }}>
          <span>
            Available
            <br />
            for hire
          </span>
        </div>
      </DraggableNote>
      <DraggableNote>
        <div className="hero-note hero-note-wave">
          <span>👋</span>
        </div>
      </DraggableNote>
    </div>
  );
}
