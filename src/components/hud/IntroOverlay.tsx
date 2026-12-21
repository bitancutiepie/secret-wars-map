import React, { useEffect, useState } from 'react';
import { Compass, ArrowRight } from 'lucide-react';
import { CompassDivider, CornerFiligreeSet } from './RoyalCrests';
import { FONT_DISPLAY, FONT_EDITORIAL, FONT_MONO, FONT_UI } from './hudStyles';

export interface IntroOverlayProps {
  onEnter: () => void;
  visible: boolean;
}

export const IntroOverlay: React.FC<IntroOverlayProps> = ({ onEnter, visible }) => {
  const [mounted, setMounted] = useState(visible);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    if (visible) {
      setMounted(true);
      const t = window.setTimeout(() => setSettled(true), 120);
      return () => window.clearTimeout(t);
    }
    setSettled(false);
    const timer = window.setTimeout(() => setMounted(false), 620);
    return () => window.clearTimeout(timer);
  }, [visible]);

  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === 'Escape' || e.key === ' ') {
        e.preventDefault();
        onEnter();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [visible, onEnter]);

  if (!mounted) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Secret Wars Royal Atlas Introduction"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
      style={{
        background:
          'radial-gradient(ellipse at 50% 42%, rgba(18, 30, 27, 0.72) 0%, rgba(7, 10, 14, 0.91) 52%, rgba(5, 7, 10, 0.97) 100%)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? 'auto' : 'none',
        transition: 'opacity 600ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <style>{`
        @keyframes swAtlasSpinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes swAtlasSpinRev {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes swPulseEmerald {
          0%, 100% { opacity: 0.55; transform: scale(0.96); }
          50% { opacity: 1; transform: scale(1.06); }
        }
      `}</style>

      {/* Subtle corner plate framing around the viewport */}
      <div className="pointer-events-none fixed inset-4 sm:inset-7 border border-[rgba(201,164,92,0.18)]">
        <CornerFiligreeSet size={26} color="rgba(201, 164, 92, 0.5)" />
      </div>

      {/* Top-right Skip button */}
      <button
        type="button"
        onClick={onEnter}
        className="absolute top-7 right-7 sm:top-10 sm:right-10 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] border transition-colors hover:border-[#e6c887] hover:text-[#f3ede0] cursor-pointer"
        style={{
          ...FONT_MONO,
          color: '#b8ae99',
          borderColor: 'rgba(201, 164, 92, 0.28)',
          backgroundColor: 'rgba(11, 15, 20, 0.65)',
        }}
      >
        Skip Intro
      </button>

      {/* Center Astrolabe Seal & Titles */}
      <div
        className="relative flex flex-col items-center text-center max-w-2xl w-full px-4"
        style={{
          opacity: settled && visible ? 1 : 0,
          transform: settled && visible ? 'translateY(0)' : 'translateY(14px)',
          transition: 'opacity 900ms cubic-bezier(0.22, 1, 0.36, 1), transform 900ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* Animated antique gold astrolabe seal */}
        <div className="relative w-36 h-36 sm:w-44 sm:h-44 mb-6 flex items-center justify-center">
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(34, 197, 139, 0.22) 0%, rgba(201, 164, 92, 0.08) 42%, transparent 72%)',
              animation: 'swPulseEmerald 4.6s ease-in-out infinite',
            }}
          />
          <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
            {/* Outer meridian tick ring */}
            <g style={{ transformOrigin: '100px 100px', animation: 'swAtlasSpinSlow 64s linear infinite' }}>
              <circle cx="100" cy="100" r="92" stroke="rgba(201,164,92,0.34)" strokeWidth="0.9" fill="none" />
              <circle cx="100" cy="100" r="85" stroke="rgba(201,164,92,0.52)" strokeWidth="0.7" strokeDasharray="3 5" fill="none" />
              {Array.from({ length: 36 }).map((_, i) => {
                const a = ((Math.PI * 2) / 36) * i;
                const major = i % 3 === 0;
                const r1 = major ? 81 : 86;
                const r2 = 92;
                return (
                  <line
                    key={i}
                    x1={100 + Math.cos(a) * r1}
                    y1={100 + Math.sin(a) * r1}
                    x2={100 + Math.cos(a) * r2}
                    y2={100 + Math.sin(a) * r2}
                    stroke={major ? '#e6c887' : 'rgba(201,164,92,0.45)'}
                    strokeWidth={major ? '1.3' : '0.7'}
                  />
                );
              })}
            </g>

            {/* Counter-rotating astrolabe inner ellipses */}
            <g style={{ transformOrigin: '100px 100px', animation: 'swAtlasSpinRev 38s linear infinite' }}>
              <circle cx="100" cy="100" r="68" stroke="rgba(34,197,139,0.38)" strokeWidth="0.9" fill="none" />
              <ellipse cx="100" cy="100" rx="68" ry="28" stroke="rgba(230,200,135,0.42)" strokeWidth="0.8" fill="none" />
              <ellipse cx="100" cy="100" rx="28" ry="68" stroke="rgba(230,200,135,0.28)" strokeWidth="0.8" fill="none" />
            </g>

            {/* Sovereign 8-point compass rose */}
            <g>
              <path
                d="M100 28L108 82L162 100L108 118L100 172L92 118L38 100L92 82L100 28Z"
                fill="rgba(201,164,92,0.12)"
                stroke="#e6c887"
                strokeWidth="1.05"
              />
              <path
                d="M100 54L106 86L138 100L106 114L100 146L94 114L62 100L94 86L100 54Z"
                fill="rgba(31,157,109,0.22)"
                stroke="#22c58b"
                strokeWidth="1"
              />
              {/* Incursion vertical scar glow */}
              <line x1="100" y1="62" x2="100" y2="138" stroke="#4ade9c" strokeWidth="1" strokeOpacity="0.7" />
              <circle cx="100" cy="100" r="10" fill="#0b0f14" stroke="#e6c887" strokeWidth="1.3" />
              <polygon points="100,92 106,100 100,108 94,100" fill="#22c58b" />
              <circle cx="100" cy="100" r="2.1" fill="#f3ede0" />
            </g>
          </svg>
        </div>

        {/* Cartographic plate caption */}
        <p
          className="text-[10px] sm:text-[11px] uppercase tracking-[0.34em] mb-3"
          style={{ ...FONT_MONO, color: '#38d399' }}
        >
          Incursion Ignition · Plate I · Battleworld
        </p>

        {/* Main display lockup */}
        <h1
          className="text-4xl sm:text-6xl font-semibold uppercase tracking-[0.26em] leading-none pl-[0.26em]"
          style={{
            ...FONT_DISPLAY,
            color: '#f3ede0',
            textShadow: '0 4px 28px rgba(0, 0, 0, 0.85), 0 0 40px rgba(201, 164, 92, 0.18)',
          }}
        >
          Secret Wars
        </h1>

        <CompassDivider className="w-64 sm:w-80 my-4" accentColor="#e6c887" />

        <p
          className="text-xl sm:text-2xl italic tracking-[0.06em] mb-3"
          style={{ ...FONT_EDITORIAL, color: '#e6c887' }}
        >
          God Emperor Doom&apos;s Royal Atlas
        </p>

        <p
          className="text-xs sm:text-sm max-w-lg leading-relaxed mb-8"
          style={{ ...FONT_UI, color: '#b8ae99' }}
        >
          A 3D map of Battleworld&apos;s 41 stitched domains, warring factions, and the lead-in from{' '}
          <span className="text-[#f3ede0] whitespace-nowrap">Avengers: Doomsday.</span>
        </p>

        {/* Primary Entry Button */}
        <button
          type="button"
          onClick={onEnter}
          className="group relative inline-flex items-center gap-3 px-8 py-3.5 border text-xs sm:text-[13px] font-medium uppercase tracking-[0.26em] transition-all duration-300 hover:scale-[1.015] cursor-pointer"
          style={{
            ...FONT_DISPLAY,
            color: '#f3ede0',
            borderColor: 'rgba(230, 200, 135, 0.68)',
            background:
              'linear-gradient(135deg, rgba(31, 157, 109, 0.34) 0%, rgba(14, 19, 26, 0.92) 55%, rgba(201, 164, 92, 0.22) 100%)',
            boxShadow:
              '0 12px 32px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(230, 200, 135, 0.34)',
          }}
        >
          <Compass className="w-4 h-4 text-[#e6c887]" strokeWidth={1.6} />
          <span>Enter the Atlas</span>
          <ArrowRight
            className="w-4 h-4 text-[#38d399] transition-transform duration-300 group-hover:translate-x-1"
            strokeWidth={1.8}
          />
        </button>

        <p
          className="mt-5 text-[10px] uppercase tracking-[0.22em]"
          style={{ ...FONT_MONO, color: '#9ca3af' }}
        >
          Full Comic Spoilers Unlocked · Press Enter or Esc
        </p>
      </div>
    </div>
  );
};
