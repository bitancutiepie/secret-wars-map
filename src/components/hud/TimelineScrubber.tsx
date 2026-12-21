import React, { useState } from 'react';
import { Play, Pause, ChevronUp, ChevronDown } from 'lucide-react';
import type { TimelinePhaseId, TimelinePhaseRecord } from '../../types/atlas';
import { CornerFiligreeSet } from './RoyalCrests';
import { FONT_DISPLAY, FONT_MONO, FONT_UI, GLASS_PANEL_STYLE } from './hudStyles';

export interface TimelineScrubberProps {
  phases: TimelinePhaseRecord[];
  activePhase: TimelinePhaseId;
  isPlaying: boolean;
  onSelectPhase: (id: TimelinePhaseId) => void;
  onTogglePlay: () => void;
}

const ROMAN_NUMERALS: Record<number, string> = { 1: 'I', 2: 'II', 3: 'III' };

export const TimelineScrubber: React.FC<TimelineScrubberProps> = ({
  phases,
  activePhase,
  isPlaying,
  onSelectPhase,
  onTogglePlay,
}) => {
  const [eventsOpen, setEventsOpen] = useState(false);

  const ordered = [...phases].sort((a, b) => a.order - b.order);
  const current = ordered.find((p) => p.id === activePhase) ?? ordered[0];
  const activeIndex = Math.max(
    0,
    ordered.findIndex((p) => p.id === activePhase),
  );

  if (!current) return null;

  const progressPct = ordered.length > 1 ? (activeIndex / (ordered.length - 1)) * 100 : 100;

  return (
    <div className="pointer-events-none fixed bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-20 w-[calc(100vw-24px)] max-w-[660px] flex flex-col items-center">
      {/* Expandable Key Events Popover */}
      {eventsOpen && (
        <div
          className="pointer-events-auto relative w-full mb-2 border px-4 py-3"
          style={{
            ...GLASS_PANEL_STYLE,
            borderColor: `${current.accentHex}66`,
          }}
        >
          <CornerFiligreeSet size={12} color={`${current.accentHex}88`} />
          <div className="flex items-start justify-between gap-3 mb-2">
            <div>
              <span
                className="text-[10px] uppercase tracking-[0.2em]"
                style={{ ...FONT_MONO, color: current.accentHex }}
              >
                Era {ROMAN_NUMERALS[current.order] ?? current.order} Chronicle
              </span>
              <h3
                className="text-sm font-semibold tracking-[0.12em] uppercase text-[#f3ede0]"
                style={FONT_DISPLAY}
              >
                {current.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setEventsOpen(false)}
              className="text-[10px] uppercase tracking-[0.16em] text-[#b8ae99] hover:text-[#f3ede0] px-1.5 py-0.5 cursor-pointer"
              style={FONT_MONO}
            >
              Hide
            </button>
          </div>
          <p className="text-xs leading-relaxed text-[#d4cab5] mb-2.5" style={FONT_UI}>
            {current.summary}
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {current.keyEvents.map((ev, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-[11px] leading-snug text-[#f3ede0] border-l pl-2 py-0.5"
                style={{ ...FONT_UI, borderColor: `${current.accentHex}70` }}
              >
                <span className="shrink-0 text-[10px] mt-0.5" style={{ ...FONT_MONO, color: current.accentHex }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>{ev}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Main Scrubber Dock */}
      <div
        className="pointer-events-auto relative w-full border px-2.5 py-2 sm:px-4 sm:py-2.5"
        style={GLASS_PANEL_STYLE}
      >
        <CornerFiligreeSet size={11} color="rgba(201, 164, 92, 0.36)" />

        <div className="flex items-center gap-2 sm:gap-3.5">
          {/* Play / Pause Button */}
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause timeline cycle' : 'Auto-advance timeline phases'}
            title={isPlaying ? 'Pause chronicle playback' : 'Auto-cycle story phases'}
            className="shrink-0 flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 border transition-colors cursor-pointer"
            style={{
              borderColor: isPlaying ? `${current.accentHex}99` : 'rgba(201, 164, 92, 0.35)',
              backgroundColor: isPlaying ? `${current.accentHex}24` : 'rgba(18, 24, 32, 0.72)',
              color: isPlaying ? current.accentHex : '#e6c887',
            }}
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5" strokeWidth={2} />
            ) : (
              <Play className="w-3.5 h-3.5 ml-0.5" strokeWidth={2} />
            )}
          </button>

          {/* Track + 3 Phase Nodes */}
          <div className="flex-1 min-w-0">
            <div className="relative flex items-center justify-between gap-1 mb-1">
              {/* Background hairline track */}
              <div
                className="pointer-events-none absolute left-3 right-3 sm:left-4 sm:right-4 top-1/2 -translate-y-1/2 h-[1px]"
                style={{ backgroundColor: 'rgba(201, 164, 92, 0.28)' }}
                aria-hidden="true"
              />
              {/* Active progress track */}
              <div
                className="pointer-events-none absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 h-[2px] transition-all duration-500 ease-out"
                style={{
                  width: `calc((100% - 1.5rem) * ${progressPct / 100})`,
                  background: `linear-gradient(90deg, #c9a45c 0%, ${current.accentHex} 100%)`,
                  boxShadow: `0 0 10px ${current.accentHex}66`,
                }}
                aria-hidden="true"
              />

              {ordered.map((phase) => {
                const isActive = phase.id === activePhase;
                return (
                  <button
                    key={phase.id}
                    type="button"
                    onClick={() => onSelectPhase(phase.id)}
                    aria-pressed={isActive}
                    className="relative z-10 flex items-center gap-1 sm:gap-1.5 px-1 sm:px-1.5 py-0.5 transition-colors cursor-pointer group shrink-0"
                    style={{ backgroundColor: 'rgba(11, 15, 20, 0.9)' }}
                  >
                    <span
                      className="block w-2 h-2 sm:w-2.5 sm:h-2.5 rotate-45 border transition-all duration-300 shrink-0"
                      style={{
                        borderColor: isActive ? phase.accentHex : 'rgba(201, 164, 92, 0.45)',
                        backgroundColor: isActive ? phase.accentHex : '#0b0f14',
                        boxShadow: isActive ? `0 0 10px ${phase.accentHex}aa` : 'none',
                      }}
                    />
                    <span
                      className={`text-[9.5px] sm:text-[11px] uppercase tracking-[0.06em] sm:tracking-[0.1em] whitespace-nowrap transition-colors ${
                        isActive ? 'text-[#f3ede0] font-semibold' : 'text-[#b8ae99] group-hover:text-[#f3ede0]'
                      }`}
                      style={FONT_DISPLAY}
                    >
                      <span className="hidden sm:inline">{phase.title}</span>
                      <span className="sm:hidden">{phase.id}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active phase 1-line subtitle */}
            <div className="flex items-center justify-between gap-2 px-0.5 sm:px-1 min-w-0">
              <p
                className="text-[10.5px] sm:text-[11px] truncate"
                style={{ ...FONT_UI, color: '#b8ae99' }}
              >
                <span style={{ ...FONT_MONO, color: current.accentHex }} className="mr-1.5 text-[10px]">
                  ACT {ROMAN_NUMERALS[current.order] ?? current.order}
                </span>
                {current.subtitle}
              </p>
            </div>
          </div>

          {/* Expandable Key Events Toggle */}
          <button
            type="button"
            onClick={() => setEventsOpen((prev) => !prev)}
            aria-expanded={eventsOpen}
            aria-label={eventsOpen ? 'Hide key chronicle events' : 'Show key chronicle events'}
            title="Show key chronicle events"
            className="shrink-0 whitespace-nowrap inline-flex items-center justify-center gap-1 min-w-[30px] h-7 sm:h-8 px-1.5 sm:px-2.5 border text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer"
            style={{
              ...FONT_MONO,
              color: eventsOpen ? '#f3ede0' : '#e6c887',
              borderColor: eventsOpen ? `${current.accentHex}88` : 'rgba(201, 164, 92, 0.28)',
              backgroundColor: eventsOpen ? `${current.accentHex}22` : 'rgba(18, 24, 32, 0.65)',
            }}
          >
            <span className="hidden sm:inline">Events</span>
            {eventsOpen ? <ChevronDown className="w-3.5 h-3.5 shrink-0" /> : <ChevronUp className="w-3.5 h-3.5 shrink-0" />}
          </button>
        </div>
      </div>
    </div>
  );
};
