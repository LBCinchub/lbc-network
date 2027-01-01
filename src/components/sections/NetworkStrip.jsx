import React from 'react';
import Reveal from './Reveal';
import { networkBusinesses } from '@/data/ecosystem';

// Dot colours cycle through the logo palette: azure, violet, warm, teal.
const DOT_COLORS = ['#2E9BFF', '#A34FE0', '#F08A1D', '#17A398'];

function StripList({ duplicate = false }) {
  return (
    <ul
      aria-hidden={duplicate || undefined}
      className={`flex items-center gap-3 pr-3${duplicate ? ' network-marquee-dup' : ''}`}
    >
      {networkBusinesses.map((b, i) => (
        <li
          key={b.name}
          className="flex items-center gap-2.5 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.02] px-4 py-2"
        >
          <span
            className="w-1.5 h-1.5 rounded-full shrink-0"
            style={{ background: DOT_COLORS[i % DOT_COLORS.length] }}
            aria-hidden="true"
          />
          <span className="text-sm font-semibold text-white/85">{b.name}</span>
          <span className="w-1 h-1 rounded-full bg-white/20 shrink-0" aria-hidden="true" />
          <span className="text-xs text-white/45">{b.type}</span>
        </li>
      ))}
    </ul>
  );
}

// Thin scrolling ticker of the businesses in the LBC Network, rendered at
// the foot of the Partners section. The list is duplicated so the loop
// stays full; animation lives in index.css (.network-marquee*) and only
// runs under prefers-reduced-motion: no-preference.
export default function NetworkStrip() {
  return (
    <Reveal delay={0.15}>
      <div className="mt-16">
        <h3 className="text-lg font-semibold text-white">
          Businesses in the <span className="text-gradient-brand">LBC Network</span>
        </h3>
        <p className="text-sm text-white/40 mt-1 mb-6">
          Local shops and services growing with the network.
        </p>
        <div
          className="network-marquee relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
          aria-label="Businesses in the LBC Network"
        >
          <div className="network-marquee-track flex w-max">
            <StripList />
            <StripList duplicate />
          </div>
        </div>
      </div>
    </Reveal>
  );
}
