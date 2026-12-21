import React, { useEffect, useMemo, useRef, useState } from 'react';
import { X, Crosshair, GitCompareArrows, Search, ExternalLink, UserRound } from 'lucide-react';
import type {
  CharacterRecord,
  DomainRecord,
  McuBridgeEntry,
  TagConfidence,
} from '../../types/atlas';
import { CompassDivider, ConfidenceBadge, CornerFiligreeSet } from './RoyalCrests';
import {
  CONFIDENCE_META,
  FONT_DISPLAY,
  FONT_EDITORIAL,
  FONT_MONO,
  FONT_UI,
  GLASS_MODAL_STYLE,
} from './hudStyles';

export interface McuBridgeDrawerProps {
  open: boolean;
  entries: McuBridgeEntry[];
  domains: DomainRecord[];
  characters?: CharacterRecord[];
  onClose: () => void;
  onFlyTo: (domainId: string) => void;
  onSelectCharacter?: (id: string) => void;
}

type GroupFilter = 'all' | McuBridgeEntry['group'];
type ConfFilter = 'all' | TagConfidence;

const GROUP_TABS: { id: GroupFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'doom', label: 'Doom' },
  { id: 'fantastic-four', label: 'Fantastic Four' },
  { id: 'avengers', label: 'Avengers' },
  { id: 'new-avengers', label: 'New Avengers' },
  { id: 'x-men', label: 'X-Men' },
  { id: 'cosmic-mystic', label: 'Cosmic & Mystic' },
];

const CONF_FILTERS: { id: ConfFilter; label: string }[] = [
  { id: 'all', label: 'All Tags' },
  { id: 'verified-mcu', label: 'Verified MCU' },
  { id: 'comic-canon', label: 'Comic Canon' },
  { id: 'theory', label: 'Theory' },
];

export const McuBridgeDrawer: React.FC<McuBridgeDrawerProps> = ({
  open,
  entries,
  domains,
  characters,
  onClose,
  onFlyTo,
  onSelectCharacter,
}) => {
  const [groupFilter, setGroupFilter] = useState<GroupFilter>('all');
  const [confFilter, setConfFilter] = useState<ConfFilter>('all');
  const [search, setSearch] = useState('');
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [groupFilter, confFilter, open]);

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

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return entries.filter((entry) => {
      if (groupFilter !== 'all' && entry.group !== groupFilter) return false;
      if (confFilter !== 'all' && entry.confidence !== confFilter) return false;
      if (q) {
        const hay = `${entry.characterOrTeam} ${entry.mcuActorOrGroup} ${entry.doomsdayStatus} ${entry.comicCounterpart} ${entry.bridgeExplanation} ${entry.secretWarsWatchlist}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [entries, groupFilter, confFilter, search]);

  const counts = useMemo(() => {
    const res = { 'verified-mcu': 0, 'comic-canon': 0, theory: 0 };
    for (const e of entries) {
      res[e.confidence] = (res[e.confidence] ?? 0) + 1;
    }
    return res;
  }, [entries]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Avengers Doomsday to Secret Wars MCU Bridge"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[rgba(5,7,10,0.78)] backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-atlas-fade-in relative flex flex-col w-full max-w-5xl h-[88vh] max-h-[860px] border overflow-hidden"
        style={GLASS_MODAL_STYLE}
      >
        <CornerFiligreeSet size={18} color="rgba(201, 164, 92, 0.56)" />

        {/* Modal Header */}
        <div className="shrink-0 flex items-start justify-between gap-4 px-5 py-4 border-b border-[rgba(201,164,92,0.24)] bg-[rgba(7,10,14,0.88)]">
          <div>
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#5ef0b5] mb-1" style={FONT_MONO}>
              <GitCompareArrows className="w-3.5 h-3.5" />
              <span>Post-Doomsday Briefing · {entries.length} Dossiers</span>
            </div>
            <h2
              className="text-xl sm:text-2xl font-semibold uppercase tracking-[0.1em] text-[#f3ede0]"
              style={FONT_DISPLAY}
            >
              MCU to Secret Wars Bridge
            </h2>
            <p className="text-sm sm:text-base italic text-[#e6c887]" style={FONT_EDITORIAL}>
              How Avengers: Doomsday (Dec 2026) lines up with Jonathan Hickman&apos;s 2015 Battleworld comics.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close MCU Bridge"
            className="p-2 border border-[rgba(201,164,92,0.3)] text-[#d4cab5] hover:text-[#f3ede0] hover:border-[#e6c887] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Honesty Legend Banner */}
        <div className="shrink-0 grid grid-cols-1 md:grid-cols-3 gap-2 px-5 py-2.5 border-b border-[rgba(201,164,92,0.18)] bg-[rgba(14,19,26,0.75)]">
          {(['verified-mcu', 'comic-canon', 'theory'] as TagConfidence[]).map((tag) => (
            <div key={tag} className="flex items-start gap-2">
              <ConfidenceBadge confidence={tag} compact className="mt-0.5 shrink-0" />
              <p className="text-[11px] leading-snug text-[#d4cab5]" style={FONT_UI}>
                <span className="text-[#f3ede0] font-medium">{counts[tag]}</span> · {CONFIDENCE_META[tag].description}
              </p>
            </div>
          ))}
        </div>

        {/* Filter Controls */}
        <div className="shrink-0 px-5 py-3 border-b border-[rgba(201,164,92,0.2)] space-y-2.5 bg-[rgba(10,13,18,0.82)]">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {GROUP_TABS.map((tab) => {
              const active = groupFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setGroupFilter(tab.id)}
                  aria-pressed={active}
                  className="px-2.5 py-1 border text-[11px] whitespace-nowrap transition-colors cursor-pointer"
                  style={{
                    ...FONT_UI,
                    color: active ? '#f3ede0' : '#b8ae99',
                    borderColor: active ? 'rgba(56,211,153,0.58)' : 'rgba(201,164,92,0.22)',
                    backgroundColor: active ? 'rgba(31,157,109,0.22)' : 'rgba(18,24,32,0.48)',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              {CONF_FILTERS.map((cf) => {
                const active = confFilter === cf.id;
                return (
                  <button
                    key={cf.id}
                    type="button"
                    onClick={() => setConfFilter(cf.id)}
                    aria-pressed={active}
                    className="px-2 py-0.5 border text-[10px] uppercase tracking-[0.12em] transition-colors cursor-pointer"
                    style={{
                      ...FONT_MONO,
                      color: active ? '#efd394' : '#b8ae99',
                      borderColor: active ? 'rgba(230,200,135,0.58)' : 'rgba(201,164,92,0.18)',
                      backgroundColor: active ? 'rgba(201,164,92,0.16)' : 'transparent',
                    }}
                  >
                    {cf.label}
                  </button>
                );
              })}
            </div>

            <div className="relative flex-1 min-w-[190px] max-w-xs">
              <Search className="w-3.5 h-3.5 text-[#b8ae99] absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter actors or arcs..."
                className="w-full pl-8 pr-2.5 py-1 border border-[rgba(201,164,92,0.24)] bg-[rgba(7,10,14,0.75)] text-xs text-[#f3ede0] placeholder:text-[#9ca3af] outline-none focus:border-[#e6c887]"
                style={FONT_UI}
              />
            </div>
          </div>
        </div>

        {/* Comparison Cards */}
        <div ref={scrollRef} className="atlas-scroll flex-1 overflow-y-auto p-5 space-y-4">
          {filtered.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm uppercase tracking-[0.16em] text-[#e6c887]" style={FONT_DISPLAY}>
                No Matching Dossiers
              </p>
              <p className="text-xs text-[#9ca3af] mt-1" style={FONT_UI}>
                Clear a filter or search term to see all {entries.length} entries.
              </p>
            </div>
          ) : (
            filtered.map((entry) => {
              const targetDomain = domainMap.get(entry.comicDomainId);
              const matchedChar =
                characters && onSelectCharacter
                  ? characters.find((c) => {
                      const entryId = entry.id.toLowerCase();
                      const idLow = c.id.toLowerCase();
                      if (idLow === entryId) return true;
                      const actorLow = entry.mcuActorOrGroup.toLowerCase();
                      const cActor = c.mcuActor?.split('(')[0].trim().toLowerCase();
                      if (cActor && cActor.length >= 6 && actorLow.includes(cActor)) {
                        return true;
                      }
                      const titleBase = entry.characterOrTeam.split('(')[0].split('/')[0].trim().toLowerCase();
                      const cNameBase = c.name.split('(')[0].trim().toLowerCase();
                      const cAliasBase = c.alias.split('(')[0].trim().toLowerCase();
                      return (
                        titleBase === cNameBase ||
                        titleBase === cAliasBase
                      );
                    })
                  : undefined;

              return (
                <article
                  key={entry.id}
                  className="border p-4 transition-colors hover:border-[rgba(201,164,92,0.44)]"
                  style={{
                    borderColor: 'rgba(201, 164, 92, 0.26)',
                    backgroundColor: 'rgba(14, 19, 26, 0.72)',
                  }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3
                          className="text-base sm:text-lg font-semibold uppercase tracking-[0.06em] text-[#f3ede0]"
                          style={FONT_DISPLAY}
                        >
                          {entry.characterOrTeam}
                        </h3>
                        <ConfidenceBadge confidence={entry.confidence} />
                      </div>
                      <p className="text-xs text-[#b8ae99] mt-0.5" style={FONT_MONO}>
                        {entry.mcuActorOrGroup}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                      {matchedChar && onSelectCharacter && (
                        <button
                          type="button"
                          onClick={() => onSelectCharacter(matchedChar.id)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border text-[11px] uppercase tracking-[0.12em] text-[#efd394] hover:text-[#f3ede0] hover:border-[#e6c887] hover:bg-[rgba(201,164,92,0.16)] transition-colors cursor-pointer"
                          style={{
                            ...FONT_MONO,
                            borderColor: 'rgba(201, 164, 92, 0.42)',
                            backgroundColor: 'rgba(201, 164, 92, 0.1)',
                          }}
                        >
                          <UserRound className="w-3.5 h-3.5 text-[#e6c887]" />
                          <span>Profile</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          onFlyTo(entry.comicDomainId);
                          onClose();
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 border text-[11px] uppercase tracking-[0.12em] text-[#f3ede0] hover:border-[#38d399] hover:bg-[rgba(31,157,109,0.22)] transition-colors cursor-pointer"
                        style={{
                          ...FONT_MONO,
                          borderColor: 'rgba(56, 211, 153, 0.44)',
                          backgroundColor: 'rgba(31, 157, 109, 0.14)',
                        }}
                      >
                        <Crosshair className="w-3.5 h-3.5 text-[#38d399]" />
                        <span>Locate: {targetDomain?.name ?? entry.comicDomainId}</span>
                      </button>
                    </div>
                  </div>

                  {/* Side-by-side comparison */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                    <div className="border-l-2 border-[#38d399] bg-[rgba(7,10,14,0.58)] p-3">
                      <span
                        className="block text-[10px] uppercase tracking-[0.18em] text-[#5ef0b5] mb-1"
                        style={FONT_MONO}
                      >
                        MCU Doomsday Status
                      </span>
                      <p className="text-xs sm:text-[13px] leading-relaxed text-[#e6dfd1]" style={FONT_UI}>
                        {entry.doomsdayStatus}
                      </p>
                    </div>

                    <div className="border-l-2 border-[#c9a45c] bg-[rgba(7,10,14,0.58)] p-3">
                      <span
                        className="block text-[10px] uppercase tracking-[0.18em] text-[#efd394] mb-1"
                        style={FONT_MONO}
                      >
                        2015 Secret Wars Comic Role
                      </span>
                      <p className="text-xs sm:text-[13px] leading-relaxed text-[#e6dfd1]" style={FONT_UI}>
                        {entry.comicCounterpart}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-[13px] leading-relaxed text-[#d4cab5] mb-2.5" style={FONT_UI}>
                    {entry.bridgeExplanation}
                  </p>

                  <CompassDivider className="my-2" color="rgba(201,164,92,0.18)" />

                  <div className="flex flex-wrap items-start justify-between gap-2 text-xs">
                    <p className="text-[#efd394] flex-1 min-w-[220px]" style={FONT_UI}>
                      <span className="uppercase tracking-[0.14em] text-[10px] text-[#e6c887] mr-2" style={FONT_MONO}>
                        Watchlist:
                      </span>
                      {entry.secretWarsWatchlist}
                    </p>

                    {entry.sources && entry.sources.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        {entry.sources.map((src, i) => {
                          const isUrl = /^https?:\/\//i.test(src);
                          return isUrl ? (
                            <a
                              key={i}
                              href={src}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 px-1.5 py-0.5 border border-[rgba(201,164,92,0.22)] text-[10px] text-[#b8ae99] hover:text-[#f3ede0] hover:border-[#e6c887]"
                              style={FONT_MONO}
                            >
                              Source {i + 1}
                              <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          ) : (
                            <span
                              key={i}
                              className="px-1.5 py-0.5 border border-[rgba(201,164,92,0.2)] text-[10px] text-[#b8ae99]"
                              style={FONT_MONO}
                            >
                              {src}
                            </span>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
