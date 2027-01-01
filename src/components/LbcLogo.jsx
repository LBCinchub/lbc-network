import React from 'react';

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
export const LBC_LOGO_256 = '/brand/lbc-network-logo-256-transparent.png';
export const LBC_LOGO_512 = '/brand/lbc-network-logo-512-transparent.png';

const SIZES = { sm: 40, md: 48, navc: 56, lg: 64, xl: 112, hero: 248 };

export default function LbcLogo({ size = 'md', className = '', priority = false }) {
  const px = SIZES[size] || SIZES.md;
  const src = px >= 112 ? LBC_LOGO_512 : LBC_LOGO_256;
  return (
    <img
      src={src}
      alt="LBC Network"
      width={px}
      height={px}
      decoding={priority ? 'sync' : 'async'}
      loading={priority ? 'eager' : 'lazy'}
      draggable="false"
      className={`object-contain shrink-0 transition-all duration-300 ${className}`}
      style={{ width: px, height: px }}
    />
  );
}
