import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  MapPin,
  Users,
  Shield,
  GitCompareArrows,
  ArrowUpRight,
  X,
} from 'lucide-react';
import type {
  AtlasAssets,
  CharacterRecord,
  DomainRecord,
  FactionRecord,
  McuBridgeEntry,
} from '../../types/atlas';
import { CornerFiligreeSet } from './RoyalCrests';
import {
  FONT_DISPLAY,
  FONT_MONO,
  FONT_UI,
  GLASS_MODAL_STYLE,
  formatMapIndex,
} from './hudStyles';

export interface SearchPaletteProps {
  open: boolean;
  domains: DomainRecord[];
  characters: CharacterRecord[];
  factions: FactionRecord[];
  mcuBridge: McuBridgeEntry[];
  assets: AtlasAssets;
  onClose: () => void;
  onSelectDomain: (id: string) => void;
  onSelectCharacter?: (id: string) => void;
  onOpenMcuBridge: () => void;
}

type SearchResultKind = 'domain' | 'character' | 'faction' | 'mcu';

interface SearchResult {
  key: string;
  kind: SearchResultKind;
  title: string;
  subtitle: string;
  badge: string;
  targetDomainId?: string;
  characterId?: string;
  accent: string;
  score: number;
  thumb?: string;
}

const SUGGESTED_QUERIES = [
  'Doomstadt',
  'Manhattan',
  'Robert Downey Jr',
  'Pedro Pascal',
  'The Shield',
  'Ultron',
];

export const SearchPalette: React.FC<SearchPaletteProps> = ({
  open,
  domains,
  characters,
  factions,
  mcuBridge,
  assets,
  onClose,
  onSelectDomain,
  onSelectCharacter,
  onOpenMcuBridge,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [brokenThumbs, setBrokenThumbs] = useState<Record<string, boolean>>({});
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      const t = window.setTimeout(() => inputRef.current?.focus(), 40);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  const domainMap = useMemo(
    () => new Map(domains.map((d) => [d.id, d])),
    [domains],
  );

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    const out: SearchResult[] = [];

    if (!q) {
      // Curated overview: flagship realms + key orbital landmarks
      for (const d of domains) {
        if (d.isFlagship || d.category === 'orbital') {
          out.push({
            key: `dom-${d.id}`,
            kind: 'domain',
            title: d.name,
            subtitle: `${d.baron} · ${d.subtitle}`,
            badge: formatMapIndex(d.mapNumber, d.category),
            targetDomainId: d.id,
            accent: d.colorHex || '#e6c887',
            score: d.id === 'doomstadt' ? 100 : d.id === 'manhattan' ? 95 : d.category === 'orbital' ? 88 : 80,
            thumb: assets.domainVignettes[d.id],
          });
        }
      }
      return out.sort((a, b) => b.score - a.score).slice(0, 12);
    }

    const matchScore = (...fields: (string | undefined)[]): number => {
      let best = 0;
      for (let i = 0; i < fields.length; i += 1) {
        const val = fields[i]?.toLowerCase();
        if (!val) continue;
        if (val === q) best = Math.max(best, 100 - i * 8);
        else if (val.startsWith(q)) best = Math.max(best, 82 - i * 8);
        else if (val.includes(q)) best = Math.max(best, 60 - i * 6);
      }
      return best;
    };

    for (const d of domains) {
      const score = matchScore(d.name, d.id, d.baron, d.subtitle, d.inspiredEvent, d.sourceReality, d.summary);
      if (score > 0) {
        out.push({
          key: `dom-${d.id}`,
          kind: 'domain',
          title: d.name,
          subtitle: `${d.baron} · ${d.sourceReality}`,
          badge: formatMapIndex(d.mapNumber, d.category),
          targetDomainId: d.id,
          accent: d.colorHex || '#e6c887',
          score: score + 4,
          thumb: assets.domainVignettes[d.id],
        });
      }
    }

    for (const c of characters) {
      const score = matchScore(c.alias, c.name, c.mcuActor, c.role, c.comicSummary, c.mcuBridgeNote);
      if (score > 0) {
        const home = domainMap.get(c.homeDomainId);
        out.push({
          key: `char-${c.id}`,
          kind: 'character',
          title: c.alias || c.name,
          subtitle: [c.mcuActor ? `MCU: ${c.mcuActor}` : c.role, home?.name].filter(Boolean).join(' · '),
          badge: 'CHARACTER',
          targetDomainId: c.homeDomainId,
          characterId: c.id,
          accent: '#38d399',
          score: score + (c.mcuActor?.toLowerCase().includes(q) ? 10 : 2),
          thumb: assets.characterPortraits?.[c.id],
        });
      }
    }

    for (const f of factions) {
      const score = matchScore(f.name, f.shortName, f.leader, f.summary);
      if (score > 0) {
        const hq = domainMap.get(f.headquartersId);
        out.push({
          key: `fac-${f.id}`,
          kind: 'faction',
          title: f.name,
          subtitle: `Leader: ${f.leader}${hq ? ` · HQ: ${hq.name}` : ''}`,
          badge: 'FACTION',
          targetDomainId: f.headquartersId,
          accent: f.colorHex || '#c9a45c',
          score,
          thumb: assets.crests[f.id],
        });
      }
    }

    for (const m of mcuBridge) {
      const score = matchScore(
        m.characterOrTeam,
        m.mcuActorOrGroup,
        m.comicCounterpart,
        m.doomsdayStatus,
        m.bridgeExplanation,
      );
      if (score > 0) {
        const dom = domainMap.get(m.comicDomainId);
        out.push({
          key: `mcu-${m.id}`,
          kind: 'mcu',
          title: m.characterOrTeam,
          subtitle: `${m.mcuActorOrGroup}${dom ? ` → ${dom.name}` : ''}`,
          badge: 'MCU BRIDGE',
          targetDomainId: m.comicDomainId,
          accent: '#5ef0b5',
          score: score + 1,
        });
      }
    }

    return out.sort((a, b) => b.score - a.score).slice(0, 24);
  }, [query, domains, characters, factions, mcuBridge, assets, domainMap]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open || !listRef.current) return;
    const node = listRef.current.querySelector<HTMLButtonElement>(`[data-idx="${activeIndex}"]`);
    node?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, open]);

  const handleActivate = (item: SearchResult | undefined) => {
    if (!item) return;
    if (item.kind === 'character' && item.characterId && onSelectCharacter) {
      onSelectCharacter(item.characterId);
      onClose();
      return;
    }
    if (item.targetDomainId) {
      onSelectDomain(item.targetDomainId);
      onClose();
      return;
    }
    onClose();
    onOpenMcuBridge();
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (results.length ? (prev - 1 + results.length) % results.length : 0));
      } else if (e.key === 'Enter' && results.length > 0) {
        e.preventDefault();
        handleActivate(results[activeIndex]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!open) return null;

  const renderIcon = (kind: SearchResultKind, color: string) => {
    if (kind === 'character') return <Users className="w-4 h-4 shrink-0" style={{ color }} />;
    if (kind === 'faction') return <Shield className="w-4 h-4 shrink-0" style={{ color }} />;
    if (kind === 'mcu') return <GitCompareArrows className="w-4 h-4 shrink-0" style={{ color }} />;
    return <MapPin className="w-4 h-4 shrink-0" style={{ color }} />;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Battleworld Atlas"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] sm:pt-[12vh] px-3 sm:px-6 bg-[rgba(5,7,10,0.72)] backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-atlas-fade-in relative w-full max-w-2xl border overflow-hidden"
        style={GLASS_MODAL_STYLE}
      >
        <CornerFiligreeSet size={16} color="rgba(201, 164, 92, 0.56)" />

        {/* Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[rgba(201,164,92,0.24)]">
          <Search className="w-4 h-4 text-[#e6c887] shrink-0" strokeWidth={1.9} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search domains, barons, characters, factions, or MCU actors..."
            className="flex-1 bg-transparent text-sm sm:text-[15px] text-[#f3ede0] placeholder:text-[#9ca3af] outline-none"
            style={FONT_UI}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="p-1 text-[#9ca3af] hover:text-[#f3ede0] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd
            className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] border text-[#b8ae99]"
            style={{ ...FONT_MONO, borderColor: 'rgba(201,164,92,0.28)' }}
          >
            ESC
          </kbd>
        </div>

        {/* Suggestions strip when empty */}
        {!query.trim() && (
          <div className="flex items-center flex-wrap gap-1.5 px-4 py-2 border-b border-[rgba(201,164,92,0.16)] bg-[rgba(7,10,14,0.52)]">
            <span className="text-[10px] uppercase tracking-[0.16em] text-[#b8ae99] mr-1" style={FONT_MONO}>
              Try:
            </span>
            {SUGGESTED_QUERIES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setQuery(s)}
                className="px-2 py-0.5 text-[11px] border border-[rgba(201,164,92,0.24)] text-[#efd394] hover:border-[#e6c887] hover:bg-[rgba(201,164,92,0.12)] transition-colors cursor-pointer"
                style={FONT_UI}
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Result List */}
        <div ref={listRef} className="atlas-scroll max-h-[52vh] overflow-y-auto divide-y divide-[rgba(201,164,92,0.1)]">
          {results.length === 0 ? (
            <div className="py-10 px-4 text-center">
              <p className="text-sm text-[#e6c887]" style={FONT_DISPLAY}>
                No Records Found
              </p>
              <p className="text-xs text-[#9ca3af] mt-1" style={FONT_UI}>
                Try a realm (Doomstadt, Egyptia), character (Maker), or actor (Pedro Pascal).
              </p>
            </div>
          ) : (
            results.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.key}
                  data-idx={idx}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => handleActivate(item)}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active
                      ? 'rgba(31, 157, 109, 0.16)'
                      : 'transparent',
                    boxShadow: active ? 'inset 2px 0 0 #38d399' : 'none',
                  }}
                >
                  {item.thumb && !brokenThumbs[item.key] ? (
                    <img
                      src={item.thumb}
                      alt=""
                      onError={() =>
                        setBrokenThumbs((prev) => ({ ...prev, [item.key]: true }))
                      }
                      className={`shrink-0 object-cover border border-[rgba(201,164,92,0.3)] ${
                        item.kind === 'faction'
                          ? 'w-10 h-10 rounded-full'
                          : item.kind === 'character'
                            ? 'w-8 h-10 object-top'
                            : 'w-10 h-7'
                      }`}
                    />
                  ) : (
                    <div
                      className="w-8 h-8 shrink-0 flex items-center justify-center border"
                      style={{
                        borderColor: `${item.accent}44`,
                        backgroundColor: 'rgba(11,15,20,0.8)',
                      }}
                    >
                      {renderIcon(item.kind, item.accent)}
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className="text-sm font-medium text-[#f3ede0] truncate"
                        style={item.kind === 'domain' ? FONT_DISPLAY : FONT_UI}
                      >
                        {item.title}
                      </span>
                      <span
                        className="text-[10px] px-1.5 py-0.5 border whitespace-nowrap shrink-0"
                        style={{
                          ...FONT_MONO,
                          color: item.accent,
                          borderColor: `${item.accent}44`,
                          backgroundColor: 'rgba(5,7,10,0.55)',
                        }}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <p className="text-xs text-[#b8ae99] truncate mt-0.5" style={FONT_UI}>
                      {item.subtitle}
                    </p>
                  </div>

                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 transition-opacity ${
                      active ? 'opacity-100 text-[#38d399]' : 'opacity-40 text-[#b8ae99]'
                    }`}
                  />
                </button>
              );
            })
          )}
        </div>

        {/* Footer Controls & MCU Bridge Shortcut */}
        <div className="flex items-center justify-between gap-2 px-4 py-2 border-t border-[rgba(201,164,92,0.2)] bg-[rgba(7,10,14,0.82)] text-[10px] text-[#9ca3af]" style={FONT_MONO}>
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Locate</span>
            <span className="hidden sm:inline">{results.length} shown</span>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenMcuBridge();
            }}
            className="inline-flex items-center gap-1 text-[#5ef0b5] hover:text-[#f3ede0] uppercase tracking-[0.14em] cursor-pointer"
          >
            <GitCompareArrows className="w-3 h-3" />
            Open MCU Bridge
          </button>
        </div>
      </div>
    </div>
  );
};
