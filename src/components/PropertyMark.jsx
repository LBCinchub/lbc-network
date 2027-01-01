import React from 'react';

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
export const PROPERTY_LOGOS = {
  network: '/brand/lbc-network-logo-512-transparent.png',
  hub: '/brand/lbc-hub-logo-512-transparent.png',
  auto: '/brand/lbc-auto-logo-512-transparent.png',
};

export default function PropertyMark({ logo, size = 56, className = '' }) {
  const src = PROPERTY_LOGOS[logo] || PROPERTY_LOGOS.network;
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
