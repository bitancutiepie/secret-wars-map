import React, { useEffect, useMemo, useRef, useState } from 'react';
import { X, Users, Search, Crosshair, Globe2 } from 'lucide-react';
import type {
  AtlasAssets,
  CharacterRecord,
  DomainRecord,
  FactionId,
  FactionRecord,
  TimelinePhaseId,
} from '../../types/atlas';
import { CornerFiligreeSet } from './RoyalCrests';
import {
  FACTION_FALLBACK_COLORS,
  FONT_DISPLAY,
  FONT_EDITORIAL,
  FONT_MONO,
  FONT_UI,
  GLASS_MODAL_STYLE,
} from './hudStyles';

export interface CharactersDirectoryModalProps {
  open: boolean;
  characters: CharacterRecord[];
  domains: DomainRecord[];
  factions: FactionRecord[];
  assets: AtlasAssets;
  onClose: () => void;
  onSelectCharacter: (id: string) => void;
  onFlyTo: (domainId: string) => void;
}

type PhaseFilter = 'all' | TimelinePhaseId;

const PHASE_FILTERS: { id: PhaseFilter; label: string; color: string }[] = [
  { id: 'all', label: 'All Phases', color: '#e6c887' },
  { id: 'incursion', label: 'Incursion', color: '#e8a849' },
  { id: 'reign', label: 'Reign', color: '#38d399' },
  { id: 'siege', label: 'Siege', color: '#e06666' },
];

const PHASE_DOT_COLORS: Record<TimelinePhaseId, string> = {
  incursion: '#e8a849',
  reign: '#38d399',
  siege: '#e06666',
};

function getMonogram(alias: string, name: string): string {
  const src = (alias || name).replace(/\([^)]*\)/g, '').trim();
  const words = src.split(/\s+/).filter(Boolean);
  if (words.length >= 2) return `${words[0][0]}${words[1][0]}`.toUpperCase();
  return src.slice(0, 2).toUpperCase() || 'SW';
}

export const CharactersDirectoryModal: React.FC<CharactersDirectoryModalProps> = ({
  open,
  characters,
  domains,
  factions,
  assets,
  onClose,
  onSelectCharacter,
  onFlyTo,
}) => {
  const [query, setQuery] = useState('');
  const [factionFilter, setFactionFilter] = useState<'all' | FactionId>('all');
  const [phaseFilter, setPhaseFilter] = useState<PhaseFilter>('all');
  const [mcuOnly, setMcuOnly] = useState(false);
  const [brokenImgs, setBrokenImgs] = useState<Record<string, boolean>>({});
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [factionFilter, phaseFilter, mcuOnly, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const domainMap = useMemo(
    () => new Map(domains.map((d) => [d.id, d])),
    [domains],
  );
  const factionMap = useMemo(
    () => new Map(factions.map((f) => [f.id, f])),
    [factions],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return characters.filter((c) => {
      if (factionFilter !== 'all' && !c.factions.includes(factionFilter)) return false;
      if (phaseFilter !== 'all' && !c.appearsInPhases.includes(phaseFilter)) return false;
      if (mcuOnly && !c.mcuActor && !c.mcuBridgeNote) return false;
      if (q) {
        const homeName = domainMap.get(c.homeDomainId)?.name ?? '';
        const powers = (c.powers ?? []).join(' ');
        const hay = `${c.alias} ${c.name} ${c.role} ${c.mcuActor ?? ''} ${homeName} ${powers} ${c.sourceReality ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [characters, factionFilter, phaseFilter, mcuOnly, query, domainMap]);

  if (!open) return null;

  const hasCredits = Boolean(
    assets.credits?.characters && Object.keys(assets.credits.characters).length > 0,
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Battleworld Characters Directory"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[rgba(5,7,10,0.78)] backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-atlas-fade-in relative flex flex-col w-full max-w-6xl h-[88vh] max-h-[880px] border overflow-hidden"
        style={GLASS_MODAL_STYLE}
      >
        <CornerFiligreeSet size={18} color="rgba(201, 164, 92, 0.56)" />

        {/* Modal Header */}
        <div className="shrink-0 flex items-start justify-between gap-4 px-5 py-4 border-b border-[rgba(201,164,92,0.24)] bg-[rgba(7,10,14,0.88)]">
          <div>
            <div
              className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#e6c887] mb-1"
              style={FONT_MONO}
            >
              <Users className="w-3.5 h-3.5 text-[#38d399]" />
              <span>
                Dramatis Personae · {filtered.length} / {characters.length} Figures
              </span>
            </div>
            <h2
              className="text-xl sm:text-2xl font-semibold uppercase tracking-[0.1em] text-[#f3ede0]"
              style={FONT_DISPLAY}
            >
              Characters of Battleworld
            </h2>
            <p className="text-sm sm:text-base italic text-[#e6c887]" style={FONT_EDITORIAL}>
              Barons, rebels, Life Raft survivors, and key players from the 2015 Secret Wars.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close characters directory"
            className="p-2 border border-[rgba(201,164,92,0.3)] text-[#d4cab5] hover:text-[#f3ede0] hover:border-[#e6c887] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Filter Bar */}
        <div className="shrink-0 px-5 py-3 border-b border-[rgba(201,164,92,0.2)] space-y-2.5 bg-[rgba(10,13,18,0.84)]">
          <div className="flex flex-wrap items-center gap-2">
            {/* Search Input */}
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <Search className="w-3.5 h-3.5 text-[#b8ae99] absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search hero, baron, power, realm, or MCU actor..."
                className="w-full pl-8 pr-2.5 py-1.5 border border-[rgba(201,164,92,0.26)] bg-[rgba(7,10,14,0.8)] text-xs text-[#f3ede0] placeholder:text-[#9ca3af] outline-none focus:border-[#e6c887]"
                style={FONT_UI}
              />
            </div>

            {/* Phase Filter Tabs */}
            <div className="flex items-center gap-1 overflow-x-auto">
              {PHASE_FILTERS.map((pf) => {
                const active = phaseFilter === pf.id;
                return (
                  <button
                    key={pf.id}
                    type="button"
                    onClick={() => setPhaseFilter(pf.id)}
                    aria-pressed={active}
                    className="px-2.5 py-1 border text-[10.5px] uppercase tracking-[0.12em] whitespace-nowrap transition-colors cursor-pointer"
                    style={{
                      ...FONT_MONO,
                      color: active ? '#f3ede0' : '#b8ae99',
                      borderColor: active ? `${pf.color}88` : 'rgba(201,164,92,0.2)',
                      backgroundColor: active ? `${pf.color}22` : 'rgba(18,24,32,0.48)',
                    }}
                  >
                    {pf.label}
                  </button>
                );
              })}
            </div>

            {/* MCU Mapped Toggle */}
            <button
              type="button"
              onClick={() => setMcuOnly((prev) => !prev)}
              aria-pressed={mcuOnly}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 border text-[10.5px] uppercase tracking-[0.12em] whitespace-nowrap transition-colors cursor-pointer"
              style={{
                ...FONT_MONO,
                color: mcuOnly ? '#5ef0b5' : '#b8ae99',
                borderColor: mcuOnly ? 'rgba(56,211,153,0.6)' : 'rgba(201,164,92,0.22)',
                backgroundColor: mcuOnly ? 'rgba(31,157,109,0.22)' : 'rgba(18,24,32,0.48)',
              }}
            >
              <Globe2 className="w-3.5 h-3.5" />
              MCU-Mapped
            </button>
          </div>

          {/* Faction Chip Row */}
          <div className="atlas-scroll flex items-center gap-1.5 overflow-x-auto pb-0.5">
            <button
              type="button"
              onClick={() => setFactionFilter('all')}
              aria-pressed={factionFilter === 'all'}
              className="px-2.5 py-1 border text-[11px] whitespace-nowrap transition-colors cursor-pointer"
              style={{
                ...FONT_UI,
                color: factionFilter === 'all' ? '#f3ede0' : '#b8ae99',
                borderColor:
                  factionFilter === 'all'
                    ? 'rgba(230,200,135,0.6)'
                    : 'rgba(201,164,92,0.2)',
                backgroundColor:
                  factionFilter === 'all'
                    ? 'rgba(201,164,92,0.18)'
                    : 'rgba(18,24,32,0.42)',
              }}
            >
              All Factions
            </button>
            {factions.map((fac) => {
              const active = factionFilter === fac.id;
              const col = fac.colorHex || FACTION_FALLBACK_COLORS[fac.id] || '#c9a45c';
              return (
                <button
                  key={fac.id}
                  type="button"
                  onClick={() => setFactionFilter(fac.id)}
                  aria-pressed={active}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 border text-[11px] whitespace-nowrap transition-colors cursor-pointer"
                  style={{
                    ...FONT_UI,
                    color: active ? '#f3ede0' : '#d4cab5',
                    borderColor: active ? `${col}aa` : 'rgba(201,164,92,0.18)',
                    backgroundColor: active ? `${col}24` : 'rgba(18,24,32,0.42)',
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rotate-45 shrink-0"
                    style={{ backgroundColor: col }}
                  />
                  {fac.shortName}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portrait Grid */}
        <div ref={scrollRef} className="atlas-scroll flex-1 overflow-y-auto p-4 sm:p-5">
          {filtered.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-sm uppercase tracking-[0.16em] text-[#e6c887]" style={FONT_DISPLAY}>
                No Matching Figures
              </p>
              <p className="text-xs text-[#9ca3af] mt-1" style={FONT_UI}>
                Clear a faction, phase, or search filter to browse all {characters.length} characters.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {filtered.map((char) => {
                const fac = factionMap.get(char.factions[0]);
                const accent =
                  fac?.colorHex ||
                  (char.factions[0] ? FACTION_FALLBACK_COLORS[char.factions[0]] : '#c9a45c');
                const home = domainMap.get(char.homeDomainId);
                const portrait = assets.characterPortraits?.[char.id];
                const showImg = Boolean(portrait) && !brokenImgs[char.id];
                const hasMcu = Boolean(char.mcuActor || char.mcuBridgeNote);

                return (
                  <div
                    key={char.id}
                    className="group relative flex flex-col border overflow-hidden transition-all hover:border-[rgba(230,200,135,0.62)]"
                    style={{
                      borderColor: 'rgba(201, 164, 92, 0.24)',
                      backgroundColor: 'rgba(13, 18, 24, 0.8)',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectCharacter(char.id)}
                      className="flex flex-col flex-1 text-left cursor-pointer"
                    >
                      {/* Portrait */}
                      <div className="relative aspect-[5/6] w-full overflow-hidden bg-[#070a0e]">
                        {showImg ? (
                          <img
                            src={portrait}
                            alt={char.alias || char.name}
                            loading="lazy"
                            onError={() =>
                              setBrokenImgs((prev) => ({ ...prev, [char.id]: true }))
                            }
                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div
                            className="w-full h-full flex flex-col items-center justify-center p-2"
                            style={{
                              background: `radial-gradient(circle at 50% 35%, ${accent}38 0%, rgba(10,14,19,0.96) 76%)`,
                            }}
                          >
                            <span
                              className="text-3xl font-semibold tracking-[0.1em] text-[#f3ede0]"
                              style={FONT_DISPLAY}
                            >
                              {getMonogram(char.alias, char.name)}
                            </span>
                            <span
                              className="text-[9px] uppercase tracking-[0.2em] text-[#b8ae99] mt-1"
                              style={FONT_MONO}
                            >
                              Dossier
                            </span>
                          </div>
                        )}

                        <div
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-14"
                          style={{
                            background:
                              'linear-gradient(180deg, transparent 0%, rgba(11,15,20,0.95) 100%)',
                          }}
                        />

                        {/* MCU Tag */}
                        {hasMcu && (
                          <span
                            className="absolute top-2 left-2 px-1.5 py-0.5 text-[9.5px] uppercase tracking-[0.12em] border"
                            style={{
                              ...FONT_MONO,
                              color: '#5ef0b5',
                              backgroundColor: 'rgba(10, 22, 18, 0.88)',
                              borderColor: 'rgba(56, 211, 153, 0.52)',
                            }}
                          >
                            MCU
                          </span>
                        )}

                        {/* Phase Dots */}
                        <div className="absolute bottom-2 right-2 flex items-center gap-1">
                          {(['incursion', 'reign', 'siege'] as TimelinePhaseId[]).map((pid) => (
                            <span
                              key={pid}
                              title={`${pid} phase`}
                              className="w-1.5 h-1.5 rotate-45"
                              style={{
                                backgroundColor: char.appearsInPhases.includes(pid)
                                  ? PHASE_DOT_COLORS[pid]
                                  : 'rgba(201,164,92,0.18)',
                              }}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Card Metadata */}
                      <div className="flex-1 p-2.5 space-y-0.5">
                        <h3
                          className="text-[12.5px] font-semibold uppercase tracking-[0.05em] text-[#f3ede0] leading-tight line-clamp-1 group-hover:text-[#e6c887] transition-colors"
                          style={FONT_DISPLAY}
                        >
                          {char.alias || char.name}
                        </h3>
                        <p className="text-[11px] text-[#b8ae99] truncate" style={FONT_UI}>
                          {char.name !== char.alias ? char.name : char.role}
                        </p>
                        <p className="text-[10.5px] text-[#9ca3af] truncate pt-0.5" style={FONT_MONO}>
                          {home?.name ?? char.homeDomainId}
                        </p>
                      </div>
                    </button>

                    {/* Quick Locate Corner Button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onFlyTo(char.homeDomainId);
                        onClose();
                      }}
                      title={`Locate ${home?.name ?? char.homeDomainId} on globe`}
                      aria-label={`Locate ${char.alias || char.name}'s realm`}
                      className="absolute top-2 right-2 p-1 border border-[rgba(201,164,92,0.34)] bg-[rgba(7,10,14,0.82)] text-[#e6c887] opacity-80 hover:opacity-100 hover:border-[#38d399] hover:text-[#5ef0b5] transition-all cursor-pointer"
                    >
                      <Crosshair className="w-3 h-3" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          className="shrink-0 flex items-center justify-between gap-3 px-5 py-2 border-t border-[rgba(201,164,92,0.18)] bg-[rgba(7,10,14,0.86)] text-[10px] text-[#9ca3af]"
          style={FONT_MONO}
        >
          <span>Select a card to open its dossier · Esc to close</span>
          {hasCredits && <span className="hidden sm:inline">Portraits from Marvel Database Fandom</span>}
        </div>
      </div>
    </div>
  );
};
