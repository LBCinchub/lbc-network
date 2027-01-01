import React from 'react';
import LbcLogo from '@/components/LbcLogo';
import CuteRobot from './CuteRobot';

// The chat mascot scene: the LBC bot — the ecosystem’s one recognized chat mascot — standing in front of a wall,
// with the property's REAL logo hanging on the wall behind it. The logo is
// the canonical LbcLogo component (the approved transparent artwork,
// byte-exact) — never a redraw. The wall logo breathes: its light radiates
// from the CENTER of the logo outward — a radial core glow in the logo's
// own colours (.mascot-core-glow in index.css) swelling and easing on a
// ~4s cycle, like the bright middle of the LBC Network mark — and the
// robot bobs gently; both animations only run under
// prefers-reduced-motion: no-preference.
//
// When a visitor types a trick command in the chat ("run", "jump",
// "take a nap"...), the chat passes the trick name down and the robot
// performs it — see robotTricks.js and the .trick-* keyframes in
// index.css. Under reduced motion the chat never sets a trick.
export default function ChatMascotScene({ variant = 'header', trick = null }) {
  const isHeader = variant === 'header';
  return (
    <div
      className={`relative w-full ${isHeader ? 'h-[118px]' : 'h-full'}`}
      aria-hidden="true"
    >
      {/* wall — clipped to the scene box on its own layer, so the robot
          layer above it can overflow visibly when a trick needs room */}
      <div
        className={`absolute inset-0 overflow-hidden ${isHeader ? '' : 'rounded-2xl'}`}
        style={{
          background:
            'repeating-linear-gradient(90deg, rgba(255,255,255,0.028) 0 1px, transparent 1px 26px), linear-gradient(180deg, #0C1730 0%, #081020 72%, #060A14 100%)',
        }}
      >
        {/* baseboard */}
        <div className="absolute inset-x-0 bottom-0 h-[11%] bg-white/[0.05] border-t border-white/10" />
      </div>
      {/* logo on the wall — light radiating from its center outward */}
      <div
        className={`absolute left-1/2 -translate-x-1/2 ${isHeader ? 'top-3' : 'top-[5px]'}`}
      >
        <span
          className="mascot-wall-logo inline-flex"
          style={{
            '--mascot-glow': 'rgba(46,155,255,0.55)',
            '--mascot-glow-core': 'rgba(191,226,255,0.95)',
          }}
        >
          <span className="mascot-core-glow" />
          <span className="relative inline-flex">
            {/* wall logo at ~1.5x the old scale (panel 64→96px,
                launcher 40→56px) so the mark reads big behind the bot */}
            <LbcLogo size={isHeader ? 96 : 56} />
          </span>
        </span>
      </div>

      {/* floor shadow */}
      <div
        className="absolute left-1/2 -translate-x-1/2 bottom-[3%] rounded-[50%] bg-black/50 blur-[3px]"
        style={{ width: isHeader ? 56 : 32, height: isHeader ? 8 : 5 }}
      />

      {/* the robot, standing in front of the wall */}
      <div
        className="absolute left-1/2 bottom-[4%]"
        style={{ transform: 'translateX(-50%)' }}
      >
        <div className={trick ? `mascot-trick trick-${trick}` : undefined}>
          <div className="mascot-bob">
            <CuteRobot style={{ height: isHeader ? 68 : 38, width: 'auto', display: 'block' }} />
          </div>
        </div>
        {trick === 'nap' && (
          <span className="mascot-zzz">
            Z<i>z</i>
            <i>z</i>
          </span>
        )}
      </div>
    </div>
  );
}
