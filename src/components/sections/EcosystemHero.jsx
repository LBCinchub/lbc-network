import React from 'react';
import { ArrowRight, Github } from 'lucide-react';
import Reveal from './Reveal';
import LbcLogo from '@/components/LbcLogo';
import { HeroSpaceField } from '@/components/SiteBackground';
import { activeClientCount, liveProductCount, GITHUB_URL } from '@/data/ecosystem';

const LOGO_512 =
  'https://base44.app/api/apps/699cff0a14d0376abefd6bc9/files/mp/public/699cff0a14d0376abefd6bc9/bafd4a47c_lbc-network-icon-512.png?v=1';

export default function EcosystemHero() {
  const stats = [
    { value: String(activeClientCount), label: 'Active clients' },
    { value: String(liveProductCount), label: 'Live products' },
    { value: 'GitHub', label: 'Open-source footprint', href: GITHUB_URL, external: true },
    { value: 'Solana', label: 'Built on' },
  ];

  return (
    <section className="relative pt-28 lg:pt-40 pb-20 lg:pb-28 overflow-hidden" id="top">
      {/* deep-space field: nebula clouds, milky-way band, layered stars, constellation */}
      <HeroSpaceField />
      {/* the real logo artwork, large and soft, as a hero backdrop */}
      <img
        src={LOGO_512}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-32 right-[-140px] w-[560px] h-[560px] object-contain opacity-[0.08] blur-2xl"
        loading="eager"
        decoding="async"
      />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <Reveal y={32}>
          <div className="flex flex-col lg:flex-row lg:items-center gap-12 lg:gap-16">
            {/* logo centerpiece with palette glow */}
            <div className="relative shrink-0 mx-auto lg:mx-0 order-1 lg:order-2">
              <div
                className="absolute -inset-10 rounded-full bg-[#0A74EA]/25 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="absolute -inset-4 rounded-full bg-[#7510C9]/20 blur-2xl"
                aria-hidden="true"
              />
              <div
                className="absolute -inset-5 rounded-full border border-white/10"
                aria-hidden="true"
              />
              <LbcLogo size="hero" priority className="relative rounded-[2rem] shadow-2xl shadow-[#0A74EA]/25" />
            </div>
            <div className="flex-1 order-2 lg:order-1">
          <p className="text-xs sm:text-sm uppercase tracking-[0.25em] text-[#2E9BFF]/80 mb-5 flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#2E9BFF]" aria-hidden="true" />
            LBC NETWORK INC. · OTTAWA, CANADA
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight text-white max-w-4xl">
            Infrastructure for a{' '}
            <span className="text-gradient-brand">connected digital economy.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base lg:text-lg text-white/55 leading-relaxed">
            LBC Network connects community, commerce, operations, AI, and Solana-based
            infrastructure across a set of specialized products — rooted in Ottawa and
            built to serve businesses, communities, and builders worldwide.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-3 sm:items-center">
            <a
              href="#ecosystem"
              className="inline-flex items-center justify-center gap-2 px-6 h-12 rounded-full bg-[#2E9BFF] hover:bg-[#57AEFF] text-[#03101F] text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E9BFF]/60"
            >
              Explore the Ecosystem
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 h-12 rounded-full border border-white/15 text-white/80 hover:text-white hover:bg-white/5 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E9BFF]/60"
            >
              Work With LBC
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2 h-12 text-sm text-white/50 hover:text-white/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E9BFF]/60 rounded-md"
            >
              View on GitHub <Github className="w-4 h-4" />
            </a>
          </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="mt-14 lg:mt-20">
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-white/10 pt-8">
            {stats.map((s) => {
              const content = (
                <>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="flex flex-col gap-1">
                    <span className="text-2xl lg:text-3xl font-bold text-white [font-variant-numeric:tabular-nums]">
                      {s.value}
                    </span>
                    <span className="text-[11px] uppercase tracking-widest text-white/35">
                      {s.label}
                    </span>
                  </dd>
                </>
              );
              return s.href ? (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E9BFF]/60 rounded"
                >
                  {content}
                </a>
              ) : (
                <div key={s.label}>{content}</div>
              );
            })}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}