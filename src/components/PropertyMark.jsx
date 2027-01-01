import React from 'react';
import LbcLogo, { LBC_LOGO_512 } from './LbcLogo';

// Per-property logo marks, presented big beside each property's name so every
// property reads clearly. Only three own-colour renditions of the approved
// connected-node mark exist, each the property's own approved artwork with
// its black background field removed and its colours untouched (no redraw,
// no recolour):
//   network — the multicolour mother mark (LBC Network itself)
//   hub     — the Hub's own blue/violet rendition
//   auto    — LBC Auto's own orange rendition
// Every other property uses the mother mark, shown at the same large size
// beside its full name — no recolours are invented for them.
//
// The NETWORK mark is the LBC Network logo, so it is NOT hardcoded here:
// it renders through LbcLogo (the one central logo component) and its path
// comes from LbcLogo's LBC_LOGO_512 constant. Only the hub/auto per-property
// renditions keep their own paths in this map.
export const PROPERTY_LOGOS = {
  network: LBC_LOGO_512,
  hub: '/brand/lbc-hub-logo-512-transparent.png',
  auto: '/brand/lbc-auto-logo-512-transparent.png',
};

export default function PropertyMark({ logo, size = 56, className = '' }) {
  // Network logo (and the fallback for properties with no own rendition):
  // delegate to the central LbcLogo so a logo change lands everywhere at once.
  if (!PROPERTY_LOGOS[logo] || logo === 'network') {
    return <LbcLogo size={size} decorative className={className} />;
  }
  const src = PROPERTY_LOGOS[logo];
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      draggable="false"
      className={`object-contain shrink-0 ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
