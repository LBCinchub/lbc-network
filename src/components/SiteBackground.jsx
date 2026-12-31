import React, { useMemo } from 'react';

/**
 * Site wallpaper, derived from the owner-approved LBC Network logo artwork:
 * layered radial glows in the logo's azure / violet / warm hues over the
 * near-black blue base, plus a subtle connected-node network motif (the
 * logo is a connected-node radial mark) that is strongest at the top of
 * the page and fades as you scroll into the sections.
 *
 * Static by design — no animation, so it is fast and inherently respects
 * prefers-reduced-motion. Pointer-transparent and aria-hidden.
 */

// Deterministic pseudo-random generator so the motif is identical on
// every render / server-client boundary (no layout shift, no flicker).
function lcg(seed) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const NODE_COLORS = ['#2E9BFF', '#2E9BFF', '#7DB9FF', '#A34FE0', '#7510C9', '#F08A1D', '#17A398'];

function buildNetwork(count, width, height, seed) {
  const rand = lcg(seed);
  const nodes = Array.from({ length: count }, (_, i) => ({
    x: Math.round(rand() * width),
    y: Math.round(rand() * height),
    r: 1.4 + rand() * 2.4,
    color: NODE_COLORS[i % NODE_COLORS.length],
    o: 0.25 + rand() * 0.45,
  }));
  const links = [];
  nodes.forEach((n, i) => {
    const near = nodes
      .map((m, j) => ({ j, d: (m.x - n.x) ** 2 + (m.y - n.y) ** 2 }))
      .filter(({ j }) => j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2);
    near.forEach(({ j }) => {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (!links.some((l) => l.key === key)) {
        links.push({ key, x1: n.x, y1: n.y, x2: nodes[j].x, y2: nodes[j].y });
      }
    });
  });
  return { nodes, links };
}

export function NodeNetwork({ className = '', density = 26, seed = 7, viewBox = '0 0 1440 810' }) {
  const { nodes, links } = useMemo(
    () => buildNetwork(density, 1440, 810, seed),
    [density, seed]
  );
  return (
    <svg
      className={className}
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      {links.map((l) => (
        <line
          key={l.key}
          x1={l.x1}
          y1={l.y1}
          x2={l.x2}
          y2={l.y2}
          stroke="#7DB9FF"
          strokeOpacity="0.07"
          strokeWidth="1"
        />
      ))}
      {nodes.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r={n.r} fill={n.color} fillOpacity={n.o} />
      ))}
    </svg>
  );
}

export default function SiteBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* ambient colour fields — azure top-right, violet mid-left, warm low-right */}
      <div className="absolute inset-0 bg-[#05080F]" />
      <div className="absolute top-[-20%] right-[-12%] w-[720px] h-[720px] rounded-full bg-[#0A74EA]/[0.13] blur-3xl" />
      <div className="absolute top-[30%] left-[-14%] w-[620px] h-[620px] rounded-full bg-[#7510C9]/[0.10] blur-3xl" />
      <div className="absolute bottom-[-22%] right-[8%] w-[540px] h-[540px] rounded-full bg-[#D8580A]/[0.06] blur-3xl" />
      <div className="absolute bottom-[-10%] left-[22%] w-[420px] h-[420px] rounded-full bg-[#0A74EA]/[0.05] blur-3xl" />
      {/* connected-node motif, densest near the hero and fading down the page */}
      <NodeNetwork className="absolute inset-x-0 top-0 w-full h-[130vh] opacity-70 [mask-image:linear-gradient(to_bottom,black_0%,black_45%,transparent_95%)]" />
      <NodeNetwork
        className="absolute inset-x-0 bottom-0 w-full h-[90vh] opacity-30 [mask-image:linear-gradient(to_top,black_0%,transparent_90%)]"
        density={18}
        seed={23}
      />
    </div>
  );
}
