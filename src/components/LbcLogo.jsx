import React from 'react';

// THE single source of truth for the LBC Network logo in this app.
// Every rendered LBC Network logo — nav, hero (centerpiece and backdrop),
// footer, error screens, and the network mark inside PropertyMark — goes
// through this component, and the canonical artwork paths live only here.
// To change the network logo, replace the two rendition files below (or
// repoint these constants) and every surface updates at once.
//
// Owner-approved multicolour connected-node radial logo with luminous centre,
// derived from the exact approved PNG (1200x1200). No AI redraw, recolour,
// crop, or substitution. Two renditions of the same approved artwork are
// served: 256px for small sizes, 512px for large presentations so the mark
// stays sharp when displayed big.
//
// The renditions served here are the approved artwork with its black
// background field removed (alpha keyed from the artwork's own luminance and
// colours un-premultiplied, so the mark's colours and shape are pixel-exact —
// compositing them over black reproduces the approved original). With a true
// transparent background the mark sits directly on the page wallpaper on every
// surface, dark or light — no black box, and no blend modes or filters.
//
// Static references that cannot render a component (favicon links, PWA
// manifest icons, OG/Twitter images, JSON-LD logo in index.html and
// public/manifest.json) point at these same canonical /brand/ files.
export const LBC_LOGO_256 = '/brand/lbc-network-logo-256-transparent.png';
export const LBC_LOGO_512 = '/brand/lbc-network-logo-512-transparent.png';

const SIZES = { sm: 40, md: 48, navc: 56, lg: 64, xl: 112, hero: 248 };

export { SIZES as LBC_LOGO_SIZES };

// size: a named scale step ('sm' | 'md' | 'navc' | 'lg' | 'xl' | 'hero') or
// an exact pixel number for callers that already size in px (PropertyMark,
// the hero backdrop). decorative: render as a background mark (empty alt,
// aria-hidden) instead of a labelled logo. loading: override the
// priority-derived loading behaviour. breathe: opt-in breathing light
// (see .lbc-logo-breathe in index.css) for hero/header/footer/error
// placements — calm by default so dense grids (PropertyMark) and the
// hero backdrop stay still, and off entirely under reduced-motion. When
// breathing, the light radiates from the CENTRE of the mark outward — a
// bright radial core in the logo's own azure/violet behind the artwork,
// the way the mother logo's own light comes from its middle (Tarek,
// Dec 31, 2026) — not a flat outer halo.
export default function LbcLogo({
  size = 'md',
  className = '',
  priority = false,
  decorative = false,
  loading,
  style,
  breathe = false,
}) {
  const px = typeof size === 'number' ? size : SIZES[size] || SIZES.md;
  const src = px >= 112 ? LBC_LOGO_512 : LBC_LOGO_256;
  const img = (
    <img
      src={src}
      alt={decorative ? '' : 'LBC Network'}
      aria-hidden={decorative || undefined}
      width={px}
      height={px}
      decoding={priority ? 'sync' : 'async'}
      loading={loading ?? (priority ? 'eager' : 'lazy')}
      draggable="false"
      className={`object-contain shrink-0 transition-all duration-300 ${breathe ? 'lbc-logo-breathe' : ''} ${className}`}
      style={{ width: px, height: px, ...(breathe ? {} : style) }}
    />
  );
  if (!breathe) return img;
  return (
    <span
      className="relative inline-flex shrink-0"
      style={{ width: px, height: px, ...style }}
    >
      <span
        aria-hidden="true"
        className="logo-center-glow"
        style={{
          position: 'absolute',
          inset: '-12%',
          borderRadius: '9999px',
          background:
            'radial-gradient(circle at center, rgba(46,155,255,0.35) 0%, rgba(163,79,224,0.19) 42%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      {img}
    </span>
  );
}
