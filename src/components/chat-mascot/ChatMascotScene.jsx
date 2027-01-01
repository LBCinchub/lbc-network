import React from 'react';
import LbcLogo from '@/components/LbcLogo';
import CuteRobot from './CuteRobot';

// The chat mascot scene: the cute robot standing in front of a wall, with
// the property's REAL logo hanging on the wall behind it. The logo is the
// canonical LbcLogo component (the approved transparent artwork, byte-exact)
// — never a redraw. The wall logo breathes: a slow glow swell on a ~4s
// ease-in-out cycle (see .mascot-wall-logo in index.css), and the robot
// bobs gently; both animations only run under
// prefers-reduced-motion: no-preference.
export default function ChatMascotScene({ variant = 'header' }) {
  const isHeader = variant === 'header';
  return (
    <div
      className={`relative w-full overflow-hidden ${isHeader ? 'h-[136px]' : 'h-full'}`}
      style={{
        background:
          'repeating-linear-gradient(90deg, rgba(255,255,255,0.028) 0 1px, transparent 1px 26px), linear-gradient(180deg, #0C1730 0%, #081020 72%, #060A14 100%)',
      }}
      aria-hidden="true"
    >
      {/* logo on the wall */}
      <div
        className={`absolute left-1/2 -translate-x-1/2 ${isHeader ? 'top-3' : 'top-[5px]'}`}
      >
        <span
          className="mascot-wall-logo inline-flex"
          style={{ '--mascot-glow': 'rgba(46,155,255,0.55)' }}
        >
          <LbcLogo size={isHeader ? 'lg' : 'sm'} />
        </span>
      </div>

      {/* baseboard */}
      <div className="absolute inset-x-0 bottom-0 h-[11%] bg-white/[0.05] border-t border-white/10" />

      {/* floor shadow */}
      <div
        className="absolute left-1/2 -translate-x-1/2 bottom-[3%] rounded-[50%] bg-black/50 blur-[3px]"
        style={{ width: isHeader ? 74 : 40, height: isHeader ? 10 : 6 }}
      />

      {/* the robot, standing in front of the wall */}
      <div className="mascot-bob absolute left-1/2 -translate-x-1/2 bottom-[4%]">
        <CuteRobot style={{ height: isHeader ? 92 : 47, width: 'auto', display: 'block' }} />
      </div>
    </div>
  );
}
