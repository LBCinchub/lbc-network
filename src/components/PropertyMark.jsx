import React from 'react';
import LbcLogo from './LbcLogo';

// ── Per-property logo registry ────────────────────────────────────────────
// RULE (Tarek, Dec 31, 2026): every property has ONE plug — its own single
// central logo source, in its own repo — and lbc.network takes each
// property's logo FROM that property's own plug, verbatim. The files under
// /brand/ below are copies of each property's own canonical asset: never
// recoloured, redrawn, resized-into-a-new-file, or substituted. Where a
// property's own plug serves an opaque original on a black field (LBC AI),
// the file served here is that artwork's transparent rendition by the
// approved luminance-key method (alpha = max(r,g,b), colours
// un-premultiplied, pixel-exact over black) — the same rendition method as
// this app's own Network mark; the artwork itself is never touched. Never
// generate or substitute a logo for a property. A property with no logo of
// its own on record has NO entry here and renders name-only until it has one.
//
//   network  — LBC Network's own mark. Not a file entry: it renders through
//              LbcLogo, this app's own plug (see LbcLogo.jsx).
//   hub      — LBCinchub/lbc-hub-app · src/components/brand/HubLogo.jsx
//              (HUB_LOGO_SRC) → public/brand/lbc-hub-logo-v2-transparent.png
//   auto     — LBCinchub/lbc-auto · src/components/brand/LbcAutoLogo.jsx
//              (LBC_AUTO_LOGO_SRC) → public/brand/lbc-auto-logo-v1-transparent.png
//   protocol — LBCinchub/lbc-protocol · src/components/LBCLogo.jsx
//              (LOGO_SRC) → public/brand/lbc-protocol-logo-transparent.png
//   support  — LBCinchub/lbc-network-support · src/components/branding/
//              SupportLogo.jsx (SUPPORT_LOGO_URL) →
//              public/brand/lbc-support-logo-transparent.png
//   ai       — LBC AI's own mark: the teal builder logo in LBCinchub/
//              lumina-ai · public/brand/lbc-builder-teal.v1.512.png. That
//              source is a finished RGB image on a black field (no alpha),
//              so the file served here is its transparent rendition,
//              public/brand/lbc-builder-teal.v1.512-transparent.png —
//              luminance-keyed from that source, artwork untouched;
//              compositing it over black reproduces the source with a max
//              per-channel diff of 1 (verified Jan 1, 2027).
//
// Name-only (no logo of their own on record — no entry, no substitute):
//   LBC Charity (no repo and no site exist), LBC Live (no repo), LBC Wallet
//   (repo LBCinchub/LBC-Wallet exists but contains no logo artwork),
//   LBCOS, Driver Portal, LBC Travel, LBC Hardware.
//
// `glow` holds each logo's OWN colours for the centre light: a bright radial
// light radiating from the middle of the mark outward, the way the LBC
// Network mother logo's light comes from its centre (Tarek, Dec 31, 2026).
export const PROPERTY_LOGOS = {
  hub: { src: '/brand/lbc-hub-logo-v2-transparent.png', glow: ['#2E9BFF', '#7510C9'] },
  auto: { src: '/brand/lbc-auto-logo-v1-transparent.png', glow: ['#F5A83D', '#F08A1D'] },
  protocol: { src: '/brand/lbc-protocol-logo-transparent.png', glow: ['#A34FE0', '#7510C9'] },
  support: { src: '/brand/lbc-support-logo-transparent.png', glow: ['#38BDF8', '#0A74EA'] },
  ai: { src: '/brand/lbc-builder-teal.v1.512-transparent.png', glow: ['#2DD4BF', '#0D9488'] },
};

const NETWORK_GLOW = ['#2E9BFF', '#A34FE0'];

// The centre light: a radial gradient whose bright core sits at the middle
// of the mark and radiates outward, breathing on the same ~4s cycle as
// .lbc-logo-breathe. Rendered as a layer behind the artwork; the artwork
// file itself is never touched.
export function CenterGlow({ colors, size }) {
  return (
    <span
      aria-hidden="true"
      className="logo-center-glow"
      style={{
        position: 'absolute',
        inset: '-12%',
        borderRadius: '9999px',
        background: `radial-gradient(circle at center, ${colors[0]}59 0%, ${colors[1]}30 42%, transparent 70%)`,
        pointerEvents: 'none',
      }}
    />
  );
}

export default function PropertyMark({ logo, size = 56, className = '' }) {
  // LBC Network's own mark: delegate to the central LbcLogo plug so a logo
  // change lands everywhere at once, with the centre light behind it.
  if (logo === 'network') {
    return (
      <span
        className={`relative inline-flex shrink-0 ${className}`}
        style={{ width: size, height: size }}
      >
        <CenterGlow colors={NETWORK_GLOW} size={size} />
        <LbcLogo size={size} decorative className="relative" />
      </span>
    );
  }
  const entry = PROPERTY_LOGOS[logo];
  // No logo of its own on record → name-only. The property's name is
  // rendered by the caller beside this mark; never substitute another
  // property's logo or the mother mark.
  if (!entry) return null;
  return (
    <span
      className={`relative inline-flex shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <CenterGlow colors={entry.glow} size={size} />
      <img
        src={entry.src}
        alt=""
        aria-hidden="true"
        width={size}
        height={size}
        loading="lazy"
        decoding="async"
        draggable="false"
        className="relative object-contain shrink-0"
        style={{ width: size, height: size }}
      />
    </span>
  );
}
