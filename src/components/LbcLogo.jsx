import React from 'react';

// Owner-approved multicolour connected-node radial logo with luminous centre on
// black, derived from the exact approved PNG (1200x1200). No AI redraw,
// recolour, crop, or substitution. Two renditions of the same approved
// artwork are served: 256px for small sizes, 512px for large presentations
// so the mark stays sharp when displayed big.
const LOGO_256 =
  'https://base44.app/api/apps/699cff0a14d0376abefd6bc9/files/mp/public/699cff0a14d0376abefd6bc9/b8b23f0ef_lbc-network-logo-256.png?v=1';
const LOGO_512 =
  'https://base44.app/api/apps/699cff0a14d0376abefd6bc9/files/mp/public/699cff0a14d0376abefd6bc9/bafd4a47c_lbc-network-icon-512.png?v=1';

const SIZES = { sm: 40, md: 48, navc: 56, lg: 64, xl: 112, hero: 248 };

// Default presentation (`blend`): the artwork's baked-in black is made
// transparent with mix-blend-mode: screen, so on the site's dark surfaces
// the mark melts into the starfield wallpaper instead of sitting in a
// visible black box. Screen blend is only safe on dark backgrounds — on a
// light surface it would wash the mark out — so light-surface usages pass
// blend={false} and keep the original black tile presentation.
export default function LbcLogo({ size = 'md', className = '', priority = false, blend = true }) {
  const px = SIZES[size] || SIZES.md;
  const src = px >= 112 ? LOGO_512 : LOGO_256;
  // Intentional clear space around the mark, scaled with the optical size.
  // Only the boxed (light-surface) presentation needs it; the blended
  // presentation renders the artwork edge-to-edge at the same outer size.
  const clearSpace = Math.max(2, Math.round(px * 0.07));
  return (
    <img
      src={src}
      alt="LBC Network"
      width={px}
      height={px}
      decoding={priority ? 'sync' : 'async'}
      loading={priority ? 'eager' : 'lazy'}
      draggable="false"
      className={`object-contain shrink-0 transition-all duration-300 ${
        blend ? 'mix-blend-screen' : 'rounded-lg bg-[#05080F]'
      } ${className}`}
      style={
        blend
          ? { width: px, height: px }
          : { width: px, height: px, padding: clearSpace }
      }
    />
  );
}
