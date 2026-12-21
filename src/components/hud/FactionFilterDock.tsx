import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  SlidersHorizontal,
  GitBranch,
  Tag,
  Orbit,
  Shield,
  Crosshair,
  type LucideIcon,
} from 'lucide-react';
import type { AtlasAssets, FactionId, FactionRecord } from '../../types/atlas';
import { CompassDivider, CornerFiligreeSet, FactionCrestSvg } from './RoyalCrests';
import {
  FACTION_FALLBACK_COLORS,
  FONT_DISPLAY,
  FONT_MONO,
  FONT_UI,
  GLASS_PANEL_STYLE,
  HUD_COLORS,
} from './hudStyles';

export type GlobeLayerKey = 'arcs' | 'labels' | 'rings' | 'shield';

export interface FactionFilterDockProps {
  factions: FactionRecord[];
  assets: AtlasAssets;
  activeFactions: FactionId[];
  showArcs: boolean;
  showLabels: boolean;
  showRings: boolean;
  showShield: boolean;
  onToggleFaction: (id: FactionId) => void;
  onClearFactions: () => void;
  onToggleLayer: (layer: GlobeLayerKey) => void;
  onFlyTo: (domainId: string) => void;
}

const QUICK_JUMPS = [
  { id: 'doomstadt', label: 'Doomstadt', tag: 'Seat' },
  { id: 'manhattan', label: 'Manhattan', tag: '616/1610' },
  { id: 'the-shield', label: 'The Shield', tag: 'Wall' },
] as const;

export const FactionFilterDock: React.FC<FactionFilterDockProps> = ({
  factions,
  activeFactions,
  showArcs,
  showLabels,
  showRings,
  showShield,
  onToggleFaction,
  onClearFactions,
  onToggleLayer,
  onFlyTo,
}) => {
  const [collapsed, setCollapsed] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 1024;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 1023px)');
    const handle = (e: MediaQueryListEvent) => {
      if (e.matches) setCollapsed(true);
    };
    mq.addEventListener('change', handle);
    return () => mq.removeEventListener('change', handle);
  }, []);

  const allActive = activeFactions.length === 0;

  if (collapsed) {
    return (
      <div className="pointer-events-none fixed left-3 top-[68px] sm:left-5 sm:top-[76px] z-20 flex flex-col gap-2">
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          aria-expanded={false}
          title="Expand faction filters & globe layers"
          className="pointer-events-auto relative flex items-center gap-2 border px-3 py-2 text-[11px] uppercase tracking-[0.16em] text-[#f3ede0] transition-colors hover:border-[rgba(230,200,135,0.52)] cursor-pointer"
          style={GLASS_PANEL_STYLE}
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#e6c887]" strokeWidth={1.8} />
          <span style={FONT_DISPLAY}>Atlas Controls</span>
          {!allActive && (
            <span
              className="px-1.5 py-0.5 text-[10px] leading-none border"
              style={{
                ...FONT_MONO,
                color: '#5ef0b5',
                borderColor: HUD_COLORS.emeraldBorder,
                backgroundColor: 'rgba(31, 157, 109, 0.22)',
              }}
            >
              {activeFactions.length}
            </span>
          )}
        </button>
      </div>
    );
  }

  const layers: { key: GlobeLayerKey; label: string; enabled: boolean; Icon: LucideIcon }[] = [
    { key: 'arcs', label: 'Arcs', enabled: showArcs, Icon: GitBranch },
    { key: 'labels', label: 'Labels', enabled: showLabels, Icon: Tag },
    { key: 'rings', label: 'Rings', enabled: showRings, Icon: Orbit },
    { key: 'shield', label: 'The Shield', enabled: showShield, Icon: Shield },
  ];

  return (
    <aside
      aria-label="Factions and Globe Layers"
      className="atlas-scroll pointer-events-auto fixed left-3 top-[68px] sm:left-5 sm:top-[76px] z-20 w-[236px] sm:w-[248px] max-h-[calc(100vh-180px)] sm:max-h-[calc(100vh-188px)] overflow-y-auto border"
      style={GLASS_PANEL_STYLE}
    >
      <CornerFiligreeSet size={13} color="rgba(201, 164, 92, 0.44)" />

      {/* Header */}
      <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-[rgba(201,164,92,0.2)]">
        <div className="flex items-center gap-2 min-w-0">
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#e6c887] shrink-0" strokeWidth={1.8} />
          <h2
            className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f3ede0] truncate"
            style={FONT_DISPLAY}
          >
            Powers &amp; Layers
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setCollapsed(true)}
          aria-label="Collapse faction filter dock"
          title="Collapse panel"
          className="p-0.5 text-[#b8ae99] hover:text-[#f3ede0] border border-transparent hover:border-[rgba(201,164,92,0.3)] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="p-2.5 space-y-2">
        {/* Faction Filter Section */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span
              className="text-[10px] uppercase tracking-[0.2em] text-[#b8ae99]"
              style={FONT_MONO}
            >
              Factions ({factions.length})
            </span>
            <button
              type="button"
              onClick={onClearFactions}
              disabled={allActive}
              className={`px-1.5 py-0.5 text-[10px] uppercase tracking-[0.12em] border transition-colors ${
                allActive
                  ? 'text-[#5ef0b5] border-[rgba(56,211,153,0.45)] bg-[rgba(31,157,109,0.18)]'
                  : 'text-[#e6c887] border-[rgba(201,164,92,0.34)] hover:border-[#e6c887] cursor-pointer'
              }`}
              style={FONT_MONO}
            >
              {allActive ? 'All Shown' : 'Clear All'}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-0.5">
            {factions.map((faction) => {
              const active = activeFactions.includes(faction.id);
              const color = faction.colorHex || FACTION_FALLBACK_COLORS[faction.id] || '#c9a45c';

              return (
                <button
                  key={faction.id}
                  type="button"
                  onClick={() => onToggleFaction(faction.id)}
                  aria-pressed={active}
                  title={`${faction.name} · Led by ${faction.leader}`}
                  className="group flex items-center gap-2 px-2 py-1 border text-left transition-all active:scale-[0.99] cursor-pointer"
                  style={{
                    borderColor: active ? `${color}aa` : 'rgba(201, 164, 92, 0.16)',
                    backgroundColor: active
                      ? `${color}22`
                      : allActive
                        ? 'rgba(18, 24, 32, 0.44)'
                        : 'rgba(11, 15, 20, 0.34)',
                  }}
                >
                  <FactionCrestSvg factionId={faction.id} color={color} size={18} />

                  <span
                    className={`flex-1 min-w-0 truncate text-[11px] leading-tight transition-colors ${
                      active
                        ? 'text-[#f3ede0] font-medium'
                        : 'text-[#d4cab5] group-hover:text-[#f3ede0]'
                    }`}
                    style={FONT_UI}
                  >
                    {faction.shortName}
                  </span>

                  <span
                    className="text-[10px] tabular-nums px-1 py-[1px] border leading-none shrink-0"
                    style={{
                      ...FONT_MONO,
                      color: active ? '#f3ede0' : '#aeb6c2',
                      borderColor: active ? `${color}77` : 'rgba(201,164,92,0.16)',
                      backgroundColor: 'rgba(5, 7, 10, 0.5)',
                    }}
                    title={`${faction.arcs.length} chronicle routes`}
                  >
                    {faction.arcs.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <CompassDivider color="rgba(201,164,92,0.24)" className="py-0.5" />

        {/* Globe Layer Toggles */}
        <div>
          <span
            className="block text-[10px] uppercase tracking-[0.2em] text-[#b8ae99] mb-1.5"
            style={FONT_MONO}
          >
            Globe Layers
          </span>
          <div className="grid grid-cols-2 gap-1">
            {layers.map(({ key, label, enabled, Icon }) => (
              <button
                key={key}
                type="button"
                onClick={() => onToggleLayer(key)}
                aria-pressed={enabled}
                className="flex items-center gap-1.5 px-2 py-1 border text-[11px] transition-all cursor-pointer"
                style={{
                  ...FONT_UI,
                  color: enabled ? '#f3ede0' : '#9ca3af',
                  borderColor: enabled
                    ? 'rgba(56, 211, 153, 0.48)'
                    : 'rgba(201, 164, 92, 0.16)',
                  backgroundColor: enabled
                    ? 'rgba(31, 157, 109, 0.18)'
                    : 'rgba(11, 15, 20, 0.45)',
                }}
              >
                <Icon
                  className={`w-3.5 h-3.5 shrink-0 ${enabled ? 'text-[#38d399]' : 'text-[#8a8f98]'}`}
                  strokeWidth={1.8}
                />
                <span className="truncate">{label}</span>
              </button>
            ))}
          </div>
        </div>

        <CompassDivider color="rgba(201,164,92,0.24)" className="py-0.5" />

        {/* Quick Landmark Jump Strip */}
        <div>
          <span
            className="block text-[10px] uppercase tracking-[0.2em] text-[#b8ae99] mb-1.5"
            style={FONT_MONO}
          >
            Quick Jump
          </span>
          <div className="grid grid-cols-1 gap-1">
            {QUICK_JUMPS.map((jump) => (
              <button
                key={jump.id}
                type="button"
                onClick={() => onFlyTo(jump.id)}
                className="flex items-center justify-between gap-2 px-2 py-1 border text-[11px] text-[#f3ede0] transition-colors hover:border-[rgba(230,200,135,0.52)] hover:bg-[rgba(201,164,92,0.12)] cursor-pointer"
                style={{
                  ...FONT_UI,
                  borderColor: 'rgba(201, 164, 92, 0.24)',
                  backgroundColor: 'rgba(18, 24, 32, 0.5)',
                }}
              >
                <span className="flex items-center gap-1.5 min-w-0 truncate">
                  <Crosshair className="w-3 h-3 text-[#e6c887] shrink-0" strokeWidth={1.8} />
                  <span className="truncate">{jump.label}</span>
                </span>
                <span
                  className="text-[10px] text-[#b8ae99] shrink-0"
                  style={FONT_MONO}
                >
                  {jump.tag}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};
