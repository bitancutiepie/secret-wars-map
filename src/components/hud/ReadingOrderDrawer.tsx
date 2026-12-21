import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  X,
  BookMarked,
  ScrollText,
  HelpCircle,
  Check,
  Crosshair,
  MousePointerClick,
  Move,
  ZoomIn,
  Search,
  Shield,
} from 'lucide-react';
import type { DomainRecord, Origin1984Data, ReadingOrderItem } from '../../types/atlas';
import { CompassDivider, ConfidenceBadge, CornerFiligreeSet } from './RoyalCrests';
import {
  FONT_DISPLAY,
  FONT_MONO,
  FONT_UI,
  GLASS_MODAL_STYLE,
} from './hudStyles';

export type CodexMode = 'reading-order' | 'origin-1984' | 'legend';

export interface ReadingOrderDrawerProps {
  mode: CodexMode | null;
  items: ReadingOrderItem[];
  readIds: string[];
  origin1984: Origin1984Data;
  domains: DomainRecord[];
  onClose: () => void;
  onToggleRead: (id: string) => void;
  onFlyTo: (domainId: string) => void;
}

type TierFilter = 'all' | ReadingOrderItem['tier'];

const TIER_TABS: { id: TierFilter; label: string }[] = [
  { id: 'all', label: 'All Tiers' },
  { id: 'essential', label: 'Essential' },
  { id: 'prelude', label: 'Prelude' },
  { id: 'flagship-tie-in', label: 'Flagship Tie-Ins' },
  { id: 'deep-cut', label: 'Deep Cuts' },
];

const TIER_LABELS: Record<ReadingOrderItem['tier'], string> = {
  essential: 'Essential Core',
  prelude: 'Prelude',
  'flagship-tie-in': 'Flagship Tie-In',
  'deep-cut': 'Deep Cut',
};

const TIER_COLORS: Record<ReadingOrderItem['tier'], string> = {
  essential: '#38d399',
  prelude: '#e6c887',
  'flagship-tie-in': '#7ab8c9',
  'deep-cut': '#b8ae99',
};

export const ReadingOrderDrawer: React.FC<ReadingOrderDrawerProps> = ({
  mode,
  items,
  readIds,
  origin1984,
  domains,
  onClose,
  onToggleRead,
  onFlyTo,
}) => {
  const [activeTab, setActiveTab] = useState<CodexMode>('reading-order');
  const [tierFilter, setTierFilter] = useState<TierFilter>('all');
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (mode) setActiveTab(mode);
  }, [mode]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [activeTab, tierFilter, mode]);

  useEffect(() => {
    if (!mode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, onClose]);

  const domainMap = useMemo(
    () => new Map(domains.map((d) => [d.id, d])),
    [domains],
  );

  const readSet = useMemo(() => new Set(readIds), [readIds]);

  const filteredItems = useMemo(() => {
    if (tierFilter === 'all') return items;
    return items.filter((it) => it.tier === tierFilter);
  }, [items, tierFilter]);

  if (!mode) return null;

  const readCount = items.filter((it) => readSet.has(it.id)).length;
  const pct = items.length > 0 ? Math.round((readCount / items.length) * 100) : 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Royal Atlas Codex"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[rgba(5,7,10,0.78)] backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-atlas-fade-in relative flex flex-col w-full max-w-4xl h-[86vh] max-h-[820px] border overflow-hidden"
        style={GLASS_MODAL_STYLE}
      >
        <CornerFiligreeSet size={18} color="rgba(201, 164, 92, 0.56)" />

        {/* Header + Codex Tabs */}
        <div className="shrink-0 px-5 pt-4 pb-3 border-b border-[rgba(201,164,92,0.24)] bg-[rgba(7,10,14,0.88)]">
          <div className="flex items-start justify-between gap-4 mb-3">
            <div>
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#e6c887]" style={FONT_MONO}>
                Royal Atlas Archive
              </span>
              <h2
                className="text-xl sm:text-2xl font-semibold uppercase tracking-[0.1em] text-[#f3ede0]"
                style={FONT_DISPLAY}
              >
                {activeTab === 'reading-order'
                  ? 'Reading Order Checklist'
                  : activeTab === 'origin-1984'
                    ? '1984 Origin Codex'
                    : 'Atlas Legend & Controls'}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close codex"
              className="p-2 border border-[rgba(201,164,92,0.3)] text-[#d4cab5] hover:text-[#f3ede0] hover:border-[#e6c887] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto">
            {(
              [
                { id: 'reading-order', label: 'Reading Order', Icon: BookMarked },
                { id: 'origin-1984', label: '1984 Origin', Icon: ScrollText },
                { id: 'legend', label: 'Legend & Controls', Icon: HelpCircle },
              ] as const
            ).map(({ id, label, Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  aria-pressed={active}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border text-[11px] uppercase tracking-[0.12em] whitespace-nowrap transition-colors cursor-pointer"
                  style={{
                    ...FONT_DISPLAY,
                    color: active ? '#f3ede0' : '#b8ae99',
                    borderColor: active ? 'rgba(56,211,153,0.58)' : 'rgba(201,164,92,0.22)',
                    backgroundColor: active ? 'rgba(31,157,109,0.22)' : 'rgba(18,24,32,0.5)',
                  }}
                >
                  <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#38d399]' : 'text-[#e6c887]'}`} />
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Body */}
        <div ref={scrollRef} className="atlas-scroll flex-1 overflow-y-auto p-5">
          {activeTab === 'reading-order' && (
            <div className="space-y-4">
              {/* Progress Bar */}
              <div className="border border-[rgba(201,164,92,0.26)] bg-[rgba(14,19,26,0.72)] p-3.5">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#e6c887]" style={FONT_MONO}>
                    Chronicle Progress
                  </span>
                  <span className="text-xs text-[#f3ede0] tabular-nums" style={FONT_MONO}>
                    {readCount} / {items.length} read ({pct}%)
                  </span>
                </div>
                <div className="h-2 w-full bg-[rgba(5,7,10,0.8)] border border-[rgba(201,164,92,0.22)] overflow-hidden">
                  <div
                    className="h-full transition-all duration-500"
                    style={{
                      width: `${pct}%`,
                      background: 'linear-gradient(90deg, #c9a45c 0%, #22c58b 100%)',
                    }}
                  />
                </div>
                <p className="text-[11px] text-[#b8ae99] mt-2" style={FONT_UI}>
                  Checklist progress saves automatically in your browser.
                </p>
              </div>

              {/* Tier Filter Tabs */}
              <div className="flex flex-wrap items-center gap-1.5">
                {TIER_TABS.map((tab) => {
                  const active = tierFilter === tab.id;
                  const count =
                    tab.id === 'all'
                      ? items.length
                      : items.filter((it) => it.tier === tab.id).length;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setTierFilter(tab.id)}
                      aria-pressed={active}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 border text-[11px] transition-colors cursor-pointer"
                      style={{
                        ...FONT_UI,
                        color: active ? '#f3ede0' : '#b8ae99',
                        borderColor: active ? 'rgba(230,200,135,0.58)' : 'rgba(201,164,92,0.2)',
                        backgroundColor: active ? 'rgba(201,164,92,0.16)' : 'rgba(18,24,32,0.45)',
                      }}
                    >
                      <span>{tab.label}</span>
                      <span className="text-[10px] text-[#b8ae99] tabular-nums" style={FONT_MONO}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Reading Order Items */}
              <div className="space-y-2.5">
                {filteredItems.map((item) => {
                  const done = readSet.has(item.id);
                  const tierColor = TIER_COLORS[item.tier];
                  return (
                    <div
                      key={item.id}
                      className="flex items-start gap-3 p-3.5 border transition-colors"
                      style={{
                        borderColor: done
                          ? 'rgba(56, 211, 153, 0.42)'
                          : 'rgba(201, 164, 92, 0.22)',
                        backgroundColor: done
                          ? 'rgba(14, 28, 23, 0.42)'
                          : 'rgba(14, 19, 26, 0.68)',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => onToggleRead(item.id)}
                        role="checkbox"
                        aria-checked={done}
                        aria-label={`Mark ${item.title} as ${done ? 'unread' : 'read'}`}
                        className="mt-0.5 shrink-0 w-5 h-5 border flex items-center justify-center transition-colors cursor-pointer"
                        style={{
                          borderColor: done ? '#38d399' : 'rgba(201,164,92,0.48)',
                          backgroundColor: done ? '#1f9d6d' : 'rgba(5,7,10,0.65)',
                        }}
                      >
                        {done && <Check className="w-3.5 h-3.5 text-[#f3ede0]" strokeWidth={2.6} />}
                      </button>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h3
                            className={`text-sm sm:text-[15px] font-semibold tracking-[0.04em] ${
                              done ? 'text-[#d4cab5] line-through decoration-[#38d399]/60' : 'text-[#f3ede0]'
                            }`}
                            style={FONT_DISPLAY}
                          >
                            {item.title}
                          </h3>
                          <span
                            className="px-1.5 py-0.5 text-[10px] uppercase tracking-[0.12em] border"
                            style={{
                              ...FONT_MONO,
                              color: tierColor,
                              borderColor: `${tierColor}55`,
                              backgroundColor: `${tierColor}14`,
                            }}
                          >
                            {TIER_LABELS[item.tier]}
                          </span>
                          <span
                            className="text-[10.5px] text-[#efd394]"
                            style={FONT_MONO}
                          >
                            {item.issues}
                          </span>
                        </div>

                        <p className="text-[11px] text-[#b8ae99] mb-1.5" style={FONT_MONO}>
                          {item.creator}
                        </p>

                        <p className="text-xs sm:text-[13px] leading-relaxed text-[#e6dfd1] mb-2" style={FONT_UI}>
                          {item.whyRead}
                        </p>

                        {item.relatedDomainIds.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {item.relatedDomainIds.map((did) => {
                              const dom = domainMap.get(did);
                              return (
                                <button
                                  key={did}
                                  type="button"
                                  onClick={() => {
                                    onFlyTo(did);
                                    onClose();
                                  }}
                                  className="inline-flex items-center gap-1 px-2 py-0.5 border border-[rgba(201,164,92,0.28)] text-[10.5px] text-[#efd394] hover:border-[#38d399] hover:text-[#f3ede0] hover:bg-[rgba(31,157,109,0.16)] transition-colors cursor-pointer"
                                  style={FONT_UI}
                                >
                                  <Crosshair className="w-2.5 h-2.5 text-[#38d399]" />
                                  {dom?.name ?? did}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'origin-1984' && (
            <div className="space-y-5">
              {/* Hero Plaque */}
              <div
                className="relative border p-5"
                style={{
                  borderColor: 'rgba(201, 164, 92, 0.36)',
                  background:
                    'linear-gradient(135deg, rgba(28, 22, 14, 0.72) 0%, rgba(12, 16, 22, 0.92) 60%, rgba(14, 28, 23, 0.6) 100%)',
                }}
              >
                <CornerFiligreeSet size={14} color="rgba(230,200,135,0.48)" />
                <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#efd394] mb-1.5" style={FONT_MONO}>
                  <span>{origin1984.year}</span>
                  <span>·</span>
                  <span>{origin1984.creators}</span>
                </div>
                <h3
                  className="text-xl sm:text-2xl font-semibold uppercase tracking-[0.08em] text-[#f3ede0] mb-2"
                  style={FONT_DISPLAY}
                >
                  {origin1984.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#e6dfd1]" style={FONT_UI}>
                  {origin1984.summary}
                </p>
              </div>

              {/* Comparison Table */}
              <div>
                <CompassDivider label="1984 Beyonder Era vs 2015 God Emperor Era" className="mb-3" />
                <div className="overflow-x-auto border border-[rgba(201,164,92,0.28)]">
                  <table className="w-full border-collapse text-left min-w-[540px]">
                    <thead>
                      <tr className="bg-[rgba(7,10,14,0.92)] border-b border-[rgba(201,164,92,0.28)]">
                        <th className="px-3.5 py-2.5 text-[10px] uppercase tracking-[0.18em] text-[#b8ae99] w-[22%]" style={FONT_MONO}>
                          Aspect
                        </th>
                        <th className="px-3.5 py-2.5 text-[10px] uppercase tracking-[0.18em] text-[#efd394] w-[39%]" style={FONT_MONO}>
                          1984 Original
                        </th>
                        <th className="px-3.5 py-2.5 text-[10px] uppercase tracking-[0.18em] text-[#5ef0b5] w-[39%]" style={FONT_MONO}>
                          2015 Hickman Event
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[rgba(201,164,92,0.16)]">
                      {origin1984.keyDifferences.map((row, idx) => (
                        <tr
                          key={idx}
                          className="align-top odd:bg-[rgba(14,19,26,0.58)] even:bg-[rgba(10,13,18,0.68)]"
                        >
                          <td className="px-3.5 py-3 text-xs font-semibold text-[#f3ede0]" style={FONT_DISPLAY}>
                            {row.topic}
                          </td>
                          <td className="px-3.5 py-3 text-xs sm:text-[13px] leading-relaxed text-[#e6dfd1]" style={FONT_UI}>
                            {row.era1984}
                          </td>
                          <td className="px-3.5 py-3 text-xs sm:text-[13px] leading-relaxed text-[#e6dfd1]" style={FONT_UI}>
                            {row.era2015}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Iconic Moments */}
              <div>
                <CompassDivider label="Iconic 1984 Moments" className="mb-3" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {origin1984.iconicMoments.map((moment, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3 border border-[rgba(201,164,92,0.22)] bg-[rgba(14,19,26,0.68)]"
                    >
                      <span
                        className="text-xs font-semibold text-[#e6c887] shrink-0 mt-0.5 tabular-nums"
                        style={FONT_MONO}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <p className="text-xs sm:text-[13px] leading-relaxed text-[#e6dfd1]" style={FONT_UI}>
                        {moment}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* MCU Relevance */}
              <div className="border-l-2 border-[#38d399] bg-[rgba(14,28,23,0.44)] p-4">
                <span className="block text-[10px] uppercase tracking-[0.2em] text-[#5ef0b5] mb-1" style={FONT_MONO}>
                  Why 1984 Still Matters for the MCU
                </span>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#f3ede0]" style={FONT_UI}>
                  {origin1984.mcuRelevance}
                </p>
              </div>
            </div>
          )}

          {activeTab === 'legend' && (
            <div className="space-y-5">
              {/* Camera & Navigation Controls */}
              <div>
                <CompassDivider label="Navigation & Camera Controls" className="mb-3" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    { Icon: Move, title: 'Orbit Globe', desc: 'Click and drag (or single-finger swipe) to rotate Battleworld.' },
                    { Icon: ZoomIn, title: 'Zoom & Inspect', desc: 'Scroll wheel or pinch to zoom closer into stitched domain seams.' },
                    { Icon: MousePointerClick, title: 'Select Domain / Landmark', desc: 'Click any region, The Shield, Knowhere moon, or The Sun to open its dossier.' },
                    { Icon: Search, title: 'Command Search (⌘K / Ctrl+K)', desc: 'Jump to any realm, character, faction, or MCU actor.' },
                  ].map(({ Icon, title, desc }, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 p-3 border border-[rgba(201,164,92,0.22)] bg-[rgba(14,19,26,0.68)]"
                    >
                      <Icon className="w-4 h-4 text-[#e6c887] shrink-0 mt-0.5" strokeWidth={1.8} />
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#f3ede0]" style={FONT_DISPLAY}>
                          {title}
                        </h4>
                        <p className="text-xs text-[#d4cab5] leading-relaxed mt-0.5" style={FONT_UI}>
                          {desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Arc & Border Key */}
              <div>
                <CompassDivider label="Arc Routes & Borders" className="mb-3" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    { color: '#38d399', label: 'Patrol Arc', desc: 'Thor Corps patrols and Doomstadt order routes.' },
                    { color: '#e6c887', label: 'Alliance Arc', desc: 'Life Raft survivors, resistance links, and cross-domain pacts.' },
                    { color: '#e06666', label: 'Invasion Arc', desc: 'Siege advances, Cabal strikes, and assaults pushing north.' },
                    { color: '#e8a849', label: 'Dimensional Rift', desc: 'Incursion fractures and reality-seam tears across worlds.' },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 p-3 border border-[rgba(201,164,92,0.2)] bg-[rgba(14,19,26,0.62)]"
                    >
                      <span
                        className="w-8 h-1 shrink-0"
                        style={{ backgroundColor: item.color, boxShadow: `0 0 8px ${item.color}88` }}
                      />
                      <div>
                        <span className="block text-xs font-medium text-[#f3ede0]" style={FONT_UI}>
                          {item.label}
                        </span>
                        <span className="text-[11px] text-[#b8ae99]" style={FONT_UI}>
                          {item.desc}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* The Shield */}
              <div className="flex items-start gap-3 p-4 border border-[rgba(217,83,79,0.4)] bg-[rgba(38,14,14,0.34)]">
                <Shield className="w-5 h-5 text-[#f59898] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold uppercase tracking-[0.08em] text-[#f3ede0]" style={FONT_DISPLAY}>
                    The Southern Shield (-32° Latitude)
                  </h4>
                  <p className="text-xs sm:text-[13px] text-[#e6dfd1] leading-relaxed mt-1" style={FONT_UI}>
                    A living wall built from Ben Grimm (The Thing) that separates Doom&apos;s northern realms from the
                    three quarantined threats in the south: The Deadlands (Marvel Zombies), Perfection (Ultron), and
                    New Xandar (the Annihilation Wave). Switch the timeline to{' '}
                    <span className="text-[#f59898] font-medium">Siege of Doomstadt</span> to see it breached.
                  </p>
                </div>
              </div>

              {/* Honesty Tags & Sourcing */}
              <div>
                <CompassDivider label="Canon Honesty Tags & Sourcing" className="mb-3" />
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <ConfidenceBadge confidence="verified-mcu" />
                    <span className="text-xs text-[#d4cab5]" style={FONT_UI}>
                      Verified from official Marvel Studios and December 2026 Avengers: Doomsday release coverage.
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <ConfidenceBadge confidence="comic-canon" />
                    <span className="text-xs text-[#d4cab5]" style={FONT_UI}>
                      From the published 2015 Hickman Secret Wars and 1984 original comics.
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <ConfidenceBadge confidence="theory" />
                    <span className="text-xs text-[#d4cab5]" style={FONT_UI}>
                      Speculation on how future MCU Secret Wars movies might adapt this. Not confirmed plot.
                    </span>
                  </div>
                </div>
                <p className="text-[11px] text-[#9ca3af] mt-3 leading-relaxed" style={FONT_UI}>
                  Fan-made reference atlas for exploring Battleworld lore. Ambient audio uses the Web Audio API locally
                  (muted by default).
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
