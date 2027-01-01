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

// Thin scrolling ticker of the businesses in the LBC Network, rendered as
// its own section on the Home page. The list is duplicated so the loop
// stays full; animation lives in index.css (.network-marquee*) and only
// runs under prefers-reduced-motion: no-preference.
export default function NetworkStrip() {
  return (
    <section id="network" className="relative z-10 py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <Reveal delay={0.15}>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-3">
            Businesses in the <span className="text-gradient-brand">LBC Network</span>
          </h2>
          <p className="text-white/45 max-w-2xl mb-10">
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
        </Reveal>
      </div>
    </section>
  );
}
