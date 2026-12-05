import type { CSSProperties } from "react";
import "./figures.css";

/**
 * Animated line illustrations for the Services page. Pure SVG + CSS (see app/services/services.css) —
 * no GIFs, so they stay sharp on any screen, weigh almost nothing, and pause when off-screen.
 * The *resting* state of every element is the finished picture, so with reduced motion you see that.
 */

const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

/* 01 — a pen draws a curve on an artboard */
export function DesignFigure() {
  const curve = "M104 214 C150 140 220 250 304 126";
  return (
    <svg className="fig" viewBox="0 0 400 300" role="img" aria-label="Animation: a pen draws a curve on a design artboard">
      <text className="f-mono" x="72" y="40">ARTBOARD · 01</text>
      <rect className="f-paper" x="70" y="48" width="260" height="190" rx="6" />

      <g className="f1-frame">
        <rect className="f-tint" x="98" y="80" width="104" height="64" rx="5" />
        <rect className="f1-select" x="94" y="76" width="112" height="72" rx="3" />
        {[[90, 72], [202, 72], [90, 144], [202, 144]].map(([x, y], i) => (
          <rect key={i} className="f1-handle" x={x} y={y} width="8" height="8" style={d(i * 0.15)} />
        ))}
      </g>

      <path className="f-soft" d="M104 214 L150 140" />
      <path className="f-soft" d="M304 126 L220 250" />
      <path className="f-line f1-curve" d={curve} pathLength={100} />
      <circle className="f1-anchor" cx="104" cy="214" r="5" />
      <circle className="f1-anchor" cx="304" cy="126" r="5" />
      <circle className="f1-ctrl" cx="150" cy="140" r="3" />
      <circle className="f1-ctrl" cx="220" cy="250" r="3" />

      <g className="f1-cursor" style={{ offsetPath: `path("${curve}")` }}>
        <polygon points="0,0 0,17 4.6,13 7.6,20 10.4,18.8 7.4,12 13,12" />
      </g>
    </svg>
  );
}

/* 02 — code is typed in a browser window, then it deploys */
export function BuildFigure() {
  const lines = [
    { y: 92, w: 150 },
    { y: 110, w: 108 },
    { y: 128, w: 180, hi: true },
    { y: 146, w: 84 },
    { y: 164, w: 128 },
  ];
  return (
    <svg className="fig" viewBox="0 0 400 300" role="img" aria-label="Animation: code is written in a browser window and then deployed">
      <rect className="f-paper" x="52" y="44" width="296" height="176" rx="8" />
      <path className="f-line" d="M52 72 H348" opacity=".35" />
      {[["#ffc9c9", 70], ["#fbf29e", 85], ["#b7f2b0", 100]].map(([fill, cx]) => (
        <circle key={cx} cx={cx as number} cy="58" r="4.5" fill={fill as string} stroke="#111" strokeWidth="1.5" />
      ))}
      <rect className="f-paper" x="126" y="50" width="150" height="16" rx="8" opacity=".9" />
      <text className="f-mono" x="201" y="61" textAnchor="middle">studio.dev</text>

      {lines.map((l, i) => (
        <rect
          key={l.y}
          className={`f2-line${l.hi ? " f2-hi" : ""}`}
          x="76"
          y={l.y}
          width={l.w}
          height="9"
          rx="4.5"
          style={d(0.45 + i * 0.4)}
        />
      ))}
      <rect className="f2-caret" x="210" y="161" width="7" height="15" />

      <rect className="f-paper" x="76" y="190" width="200" height="12" rx="6" />
      <rect className="f2-progress" x="76" y="190" width="200" height="12" rx="6" />
      <g className="f2-check">
        <circle cx="308" cy="196" r="14" />
        <path d="M301 196 l5 5 l10 -11" />
      </g>
      <text className="f-hand" x="52" y="250">git push → deploy → live</text>
    </svg>
  );
}

/* 03 — an event flows through a gear to an action */
export function AutomateFigure() {
  const p1 = "M98 150 H156";
  const p2 = "M244 150 H302";
  const teeth = (r: number, n: number, w: number) => {
    const c = 2 * Math.PI * r;
    const dash = c / (n * 2);
    return { r, strokeWidth: w, strokeDasharray: `${dash} ${dash}` };
  };
  return (
    <svg className="fig" viewBox="0 0 400 300" role="img" aria-label="Animation: a form submission flows through a gear into a CRM update">
      <circle className="f-paper" cx="70" cy="150" r="28" />
      <path className="f3-bolt" d="M74 133 L60 155 H70 L66 169 L82 146 H72 Z" />
      <text className="f-hand" x="70" y="198" textAnchor="middle">when: form sent</text>

      <circle className="f-paper" cx="330" cy="150" r="28" />
      <path className="f-line" d="M317 150 H343 M335 141 L344 150 L335 159" />
      <text className="f-hand" x="330" y="198" textAnchor="middle">then: crm updated</text>

      <path className="f3-flow" d={p1} />
      <path className="f3-flow" d={p2} />
      <circle className="f3-dot" r="4.5" style={{ offsetPath: `path("${p1}")` }} />
      <circle className="f3-dot" r="4.5" style={{ offsetPath: `path("${p2}")`, animationDelay: "0.55s" }} />

      <g transform="translate(200 146)">
        <g className="f3-gear f3-gear-a">
          <circle className="f3-teeth" {...teeth(34, 20, 9)} />
          <circle className="f-tint" r="29" />
          <path className="f-line" d="M0 0 V-21 M0 0 L18 10 M0 0 L-18 10" />
          <circle className="f-paper" r="8" />
        </g>
      </g>
      <g transform="translate(238 184)">
        <g className="f3-gear f3-gear-b">
          <circle className="f3-teeth" {...teeth(17, 12, 7)} />
          <circle className="f-paper" r="13" />
          <path className="f-line" d="M0 0 V-9 M0 0 L8 5 M0 0 L-8 5" />
          <circle className="f-tint" r="4" />
        </g>
      </g>

      <text className="f-hand" x="150" y="258">runs while you sleep</text>
      {[0, 1, 2].map((i) => (
        <text key={i} className="f3-z" x={296 + i * 12} y={252 - i * 10} style={d(i * 0.6)}>z</text>
      ))}
    </svg>
  );
}

/* 04 — bars grow, a trend line climbs */
export function GrowthFigure() {
  const bars = [
    { x: 86, h: 38 },
    { x: 136, h: 58 },
    { x: 186, h: 84 },
    { x: 236, h: 112, hot: true },
    { x: 286, h: 148, hot: true },
  ];
  return (
    <svg className="fig" viewBox="0 0 400 300" role="img" aria-label="Animation: a bar chart grows and a trend line climbs to +48%">
      <path className="f-line" d="M62 38 V240 H352" />
      {bars.map((b, i) => (
        <rect
          key={b.x}
          className={`f4-bar${b.hot ? " f4-hot" : ""}`}
          x={b.x}
          y={240 - b.h}
          width="34"
          height={b.h}
          rx="3"
          style={d(i * 0.2)}
        />
      ))}
      <path className="f-line f4-trend" d="M80 222 C140 205 190 190 240 150 S306 86 326 64" pathLength={100} />
      <circle className="f4-ring" cx="326" cy="64" r="6" />
      <circle className="f4-target" cx="326" cy="64" r="6" />
      <g className="f4-badge">
        <rect x="236" y="22" width="70" height="30" rx="8" />
        <text x="271" y="44" textAnchor="middle">+48%</text>
      </g>
      <text className="f-mono" x="62" y="262">ORGANIC TRAFFIC · AI ANSWERS</text>
    </svg>
  );
}

/* 05 — a terminal builds and ships while switches flip */
export function SoftwareFigure() {
  const out = [
    { y: 92, t: "$ next build" },
    { y: 110, t: "✓ compiled in 330 ms" },
    { y: 128, t: "✓ 8 routes" },
    { y: 146, t: "$ deploy --prod" },
    { y: 164, t: "▲ live · studio.dev", live: true },
  ];
  return (
    <svg className="fig" viewBox="0 0 400 300" role="img" aria-label="Animation: a terminal builds and deploys software while toggle switches flip">
      <rect className="f-paper" x="50" y="44" width="300" height="178" rx="8" />
      <path className="f-line" d="M50 70 H350 M122 70 V222" opacity=".35" />
      {[["#ffc9c9", 68], ["#fbf29e", 83], ["#b7f2b0", 98]].map(([fill, cx]) => (
        <circle key={cx} cx={cx as number} cy="57" r="4.5" fill={fill as string} stroke="#111" strokeWidth="1.5" />
      ))}

      <rect className="f5-pick" x="58" y="80" width="56" height="16" rx="4" />
      {[84, 102, 120].map((y) => (
        <rect key={y} x="64" y={y + 4} width="44" height="7" rx="3.5" fill="#111" opacity=".28" />
      ))}

      {out.map((l, i) => (
        <text key={l.y} className={`f5-line f-mono${l.live ? " f5-live" : ""}`} x="136" y={l.y} style={d(0.4 + i * 0.55)}>
          {l.t}
        </text>
      ))}
      <rect className="f5-caret" x="136" y="171" width="7" height="13" />

      {[88, 112, 136].map((y, i) => (
        <g key={y}>
          <rect className="f-paper" x="298" y={y} width="34" height="16" rx="8" />
          <rect className="f5-on" x="298" y={y} width="34" height="16" rx="8" style={d(i * 0.7)} />
          <circle className="f5-knob" cx="306" cy={y + 8} r="6" style={d(i * 0.7)} />
        </g>
      ))}
    </svg>
  );
}

/* 06 — a shield with a heartbeat, a checklist and an uptime badge */
export function CareFigure() {
  const shield =
    "M200 54 C232 68 262 72 288 70 C292 142 270 204 200 240 C130 204 108 142 112 70 C138 72 168 68 200 54 Z";
  const ecg = "M124 152 H162 L174 124 L188 184 L202 138 L212 152 H276";
  return (
    <svg className="fig" viewBox="0 0 400 300" role="img" aria-label="Animation: a shield with a heartbeat line, a checklist being ticked and a 99.98% uptime badge">
      <circle className="f6-ripple" cx="200" cy="148" r="62" />
      <circle className="f6-ripple" cx="200" cy="148" r="62" style={d(1.4)} />
      <path className="f6-shield" d={shield} />
      <path className="f6-glow" d={ecg} pathLength={100} />
      <path className="f-line f6-ecg" d={ecg} />

      {[88, 126, 164].map((y, i) => (
        <g key={y}>
          <rect className="f-paper" x="26" y={y} width="18" height="18" rx="4" />
          <path className="f6-tick" d={`M30 ${y + 9} l5 5 l9 -11`} pathLength={100} style={d(i * 0.9)} />
          <rect x="52" y={y + 6} width={[40, 32, 44][i]} height="6" rx="3" fill="#111" opacity=".28" />
        </g>
      ))}

      <g className="f6-badge">
        <rect className="f-paper" x="298" y="186" width="88" height="42" rx="8" />
        <circle className="f6-dot" cx="311" cy="198" r="4" />
        <text className="f6-pct" x="344" y="214" textAnchor="middle">99.98%</text>
        <text className="f-mono" x="342" y="224" textAnchor="middle" style={{ fontSize: 7.5 }}>UPTIME · LIVE</text>
      </g>
      <text className="f-mono" x="200" y="268" textAnchor="middle">UPDATES · BACKUPS · SUPPORT</text>
    </svg>
  );
}

export const FIGURES = {
  design: DesignFigure,
  build: BuildFigure,
  automate: AutomateFigure,
  growth: GrowthFigure,
  software: SoftwareFigure,
  care: CareFigure,
} as const;
