import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  X,
  Crown,
  MapPin,
  Shield,
  BookOpen,
  Sparkles,
  Swords,
  Handshake,
  Globe2,
  ArrowUpRight,
  Zap,
} from 'lucide-react';
import type {
  AtlasAssets,
  CharacterRecord,
  DomainRecord,
  FactionRecord,
  TimelinePhaseId,
} from '../../types/atlas';
import { CompassDivider, ConfidenceBadge, CornerFiligreeSet } from './RoyalCrests';
import {
  FACTION_FALLBACK_COLORS,
  FONT_DISPLAY,
  FONT_EDITORIAL,
  FONT_MONO,
  FONT_UI,
  GLASS_MODAL_STYLE,
} from './hudStyles';

export interface CharacterProfileDrawerProps {
  character: CharacterRecord | null;
  allCharacters: CharacterRecord[];
  domains: DomainRecord[];
  factions: FactionRecord[];
  assets: AtlasAssets;
  timelinePhase: TimelinePhaseId;
  onClose: () => void;
  onSelectCharacter: (id: string) => void;
  onFlyTo: (domainId: string) => void;
}

const PHASE_META: Record<
  TimelinePhaseId,
  { label: string; short: string; color: string }
> = {
  incursion: { label: 'Final Incursion', short: 'I · Incursion', color: '#e8a849' },
  reign: { label: "God Emperor's Reign", short: 'II · Reign', color: '#38d399' },
  siege: { label: 'Siege of Doomstadt', short: 'III · Siege', color: '#e06666' },
};

const PHASE_ORDER: TimelinePhaseId[] = ['incursion', 'reign', 'siege'];

function getMonogram(alias: string, name: string): string {
  const src = (alias || name).replace(/\([^)]*\)/g, '').trim();
  const words = src.split(/\s+/).filter(Boolean);
  if (words.length >= 2) return `${words[0][0]}${words[1][0]}`.toUpperCase();
  return src.slice(0, 2).toUpperCase() || 'SW';
}

export const CharacterProfileDrawer: React.FC<CharacterProfileDrawerProps> = ({
  character,
  allCharacters,
  domains,
  factions,
  assets,
  timelinePhase,
  onClose,
  onSelectCharacter,
  onFlyTo,
}) => {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [brokenChipImgs, setBrokenChipImgs] = useState<Record<string, boolean>>({});
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setPortraitFailed(false);
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [character?.id]);

  useEffect(() => {
    if (!character) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [character, onClose]);

  const charMap = useMemo(
    () => new Map(allCharacters.map((c) => [c.id, c])),
    [allCharacters],
  );
  const domainMap = useMemo(
    () => new Map(domains.map((d) => [d.id, d])),
    [domains],
  );
  const factionMap = useMemo(
    () => new Map(factions.map((f) => [f.id, f])),
    [factions],
  );

  if (!character) return null;

  const primaryFaction = factionMap.get(character.factions[0]);
  const accent =
    primaryFaction?.colorHex ||
    (character.factions[0] ? FACTION_FALLBACK_COLORS[character.factions[0]] : '#c9a45c');
  const portraitSrc = assets.characterPortraits?.[character.id];
  const showPortrait = Boolean(portraitSrc) && !portraitFailed;
  const credit = assets.credits?.characters?.[character.id];

  const homeDomain = domainMap.get(character.homeDomainId);
  const otherDomains = (character.otherDomainIds ?? [])
    .filter((id) => id !== character.homeDomainId)
    .map((id) => ({ id, record: domainMap.get(id) }));

  const renderCharChip = (cid: string, variant: 'ally' | 'rival') => {
    const rec = charMap.get(cid);
    const chipColor = variant === 'ally' ? '#38d399' : '#e06666';
    const thumb = assets.characterPortraits?.[cid];
    const showThumb = Boolean(thumb) && !brokenChipImgs[cid];
    const label = rec?.alias || rec?.name || cid;

    return (
      <button
        key={`${variant}-${cid}`}
        type="button"
        disabled={!rec}
        onClick={() => rec && onSelectCharacter(rec.id)}
        className={`inline-flex items-center gap-1.5 pl-1.5 pr-2.5 py-1 border text-[11.5px] transition-colors ${
          rec
            ? 'cursor-pointer hover:text-[#f3ede0]'
            : 'opacity-75 cursor-default'
        }`}
        style={{
          ...FONT_UI,
          color: '#e6dfd1',
          borderColor: `${chipColor}4a`,
          backgroundColor: variant === 'ally' ? 'rgba(13, 28, 23, 0.56)' : 'rgba(42, 16, 16, 0.5)',
        }}
      >
        {showThumb ? (
          <img
            src={thumb}
            alt=""
            onError={() => setBrokenChipImgs((prev) => ({ ...prev, [cid]: true }))}
            className="w-5 h-5 rounded-full object-cover object-top border shrink-0"
            style={{ borderColor: `${chipColor}77` }}
          />
        ) : (
          <span
            className="w-5 h-5 rounded-full border flex items-center justify-center text-[9px] font-semibold shrink-0"
            style={{
              ...FONT_DISPLAY,
              color: chipColor,
              borderColor: `${chipColor}66`,
              backgroundColor: 'rgba(5, 7, 10, 0.78)',
            }}
          >
            {getMonogram(rec?.alias || cid, rec?.name || cid)}
          </span>
        )}
        <span className="truncate max-w-[150px]">{label}</span>
      </button>
    );
  };

  return (
    <aside
      role="dialog"
      aria-label={`Character dossier for ${character.alias || character.name}`}
      className="animate-atlas-slide-right pointer-events-auto fixed right-3 top-[68px] bottom-[96px] sm:right-5 sm:top-[76px] sm:bottom-[98px] z-[60] w-[calc(100vw-24px)] sm:w-[416px] md:w-[440px] flex flex-col border overflow-hidden"
      style={GLASS_MODAL_STYLE}
    >
      <CornerFiligreeSet size={16} color="rgba(201, 164, 92, 0.56)" />

      {/* Header Bar */}
      <div className="shrink-0 flex items-center justify-between gap-2 px-4 py-2.5 border-b border-[rgba(201,164,92,0.24)] bg-[rgba(7,10,14,0.92)]">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="text-[10px] uppercase tracking-[0.2em] text-[#e6c887] whitespace-nowrap"
            style={FONT_MONO}
          >
            Character Dossier
          </span>
          {character.sourceReality && (
            <>
              <span className="h-3 w-px bg-[rgba(201,164,92,0.3)]" aria-hidden="true" />
              <span
                className="text-[10px] uppercase tracking-[0.12em] text-[#b8ae99] truncate"
                style={FONT_MONO}
              >
                {character.sourceReality}
              </span>
            </>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close character profile"
          title="Close profile (Esc)"
          className="p-1.5 border border-[rgba(201,164,92,0.28)] text-[#d4cab5] hover:text-[#f3ede0] hover:border-[#e6c887] transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Scrollable Body */}
      <div ref={scrollRef} className="atlas-scroll flex-1 overflow-y-auto p-4 space-y-4">
        {/* Hero Portrait + Identity */}
        <div className="flex items-start gap-3.5">
          <div
            className="relative w-[108px] sm:w-[122px] aspect-[5/6] shrink-0 overflow-hidden border bg-[#070a0e]"
            style={{
              borderColor: `${accent}77`,
              boxShadow: `0 10px 28px rgba(0,0,0,0.65), inset 0 0 24px ${accent}22`,
            }}
          >
            {showPortrait ? (
              <img
                src={portraitSrc}
                alt={character.alias || character.name}
                onError={() => setPortraitFailed(true)}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div
                className="w-full h-full flex flex-col items-center justify-center p-2 text-center"
                style={{
                  background: `radial-gradient(circle at 50% 35%, ${accent}38 0%, rgba(10,14,19,0.95) 75%)`,
                }}
              >
                <span
                  className="text-3xl font-semibold tracking-[0.1em] text-[#f3ede0]"
                  style={FONT_DISPLAY}
                >
                  {getMonogram(character.alias, character.name)}
                </span>
                <span
                  className="text-[9px] uppercase tracking-[0.2em] text-[#b8ae99] mt-1"
                  style={FONT_MONO}
                >
                  Archive Plate
                </span>
              </div>
            )}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-10"
              style={{
                background: 'linear-gradient(180deg, transparent 0%, rgba(5,7,10,0.8) 100%)',
              }}
            />
          </div>

          <div className="flex-1 min-w-0">
            <h2
              className="text-xl sm:text-[22px] font-semibold uppercase tracking-[0.06em] text-[#f3ede0] leading-tight"
              style={FONT_DISPLAY}
            >
              {character.alias || character.name}
            </h2>
            {character.name && character.name !== character.alias && (
              <p className="text-sm italic text-[#e6c887] leading-snug mt-0.5" style={FONT_EDITORIAL}>
                {character.name}
              </p>
            )}

            <div className="flex items-start gap-1.5 mt-2">
              <Crown className="w-3.5 h-3.5 text-[#e6c887] shrink-0 mt-0.5" strokeWidth={1.8} />
              <p className="text-xs leading-snug text-[#d4cab5]" style={FONT_UI}>
                {character.role}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
              <span
                className="px-2 py-0.5 border text-[10px] text-[#efd394]"
                style={{
                  ...FONT_MONO,
                  borderColor: 'rgba(201, 164, 92, 0.36)',
                  backgroundColor: 'rgba(201, 164, 92, 0.12)',
                }}
              >
                {character.statusInSecretWars}
              </span>
              {character.mcuConfidence && (
                <ConfidenceBadge confidence={character.mcuConfidence} compact />
              )}
            </div>

            {credit && (
              <p className="text-[10px] text-[#9ca3af] mt-2 leading-tight" style={FONT_MONO}>
                Art: {credit}
              </p>
            )}
          </div>
        </div>

        {/* Powers & Abilities */}
        {character.powers && character.powers.length > 0 && (
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <Zap className="w-3 h-3 text-[#38d399]" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#b8ae99]" style={FONT_MONO}>
                Powers &amp; Attributes
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {character.powers.map((pow, idx) => (
                <span
                  key={`${pow}-${idx}`}
                  className="px-2 py-0.5 border text-[11px] text-[#e6dfd1]"
                  style={{
                    ...FONT_UI,
                    borderColor: 'rgba(56, 211, 153, 0.34)',
                    backgroundColor: 'rgba(31, 157, 109, 0.14)',
                  }}
                >
                  {pow}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Biography & Secret Wars Summary */}
        <div className="space-y-2">
          <p className="text-[13px] leading-relaxed text-[#e6dfd1]" style={FONT_UI}>
            {character.bio || character.comicSummary}
          </p>
          {character.bio && character.comicSummary && character.bio !== character.comicSummary && (
            <div
              className="border-l-2 pl-3 py-1"
              style={{ borderColor: '#c9a45c', backgroundColor: 'rgba(201,164,92,0.06)' }}
            >
              <span
                className="block text-[10px] uppercase tracking-[0.18em] text-[#e6c887] mb-0.5"
                style={FONT_MONO}
              >
                Secret Wars Role
              </span>
              <p className="text-xs leading-relaxed text-[#d4cab5]" style={FONT_UI}>
                {character.comicSummary}
              </p>
            </div>
          )}
        </div>

        {/* Phase Arcs (I / II / III) */}
        <div>
          <CompassDivider label="Chronicle Phase Arcs" className="mb-2.5" />
          <div className="space-y-2">
            {PHASE_ORDER.map((pid) => {
              const present = character.appearsInPhases.includes(pid);
              const arcText = character.phaseArcs?.[pid];
              if (!present && !arcText) return null;
              const meta = PHASE_META[pid];
              const isActive = pid === timelinePhase;

              return (
                <div
                  key={pid}
                  className="p-2.5 border"
                  style={{
                    borderColor: isActive ? `${meta.color}77` : 'rgba(201,164,92,0.18)',
                    backgroundColor: isActive ? 'rgba(14,19,26,0.82)' : 'rgba(10,13,18,0.52)',
                    boxShadow: isActive ? `inset 2px 0 0 ${meta.color}` : 'none',
                  }}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span
                      className="text-[10px] uppercase tracking-[0.16em]"
                      style={{ ...FONT_MONO, color: meta.color }}
                    >
                      {meta.short}
                    </span>
                    {isActive && (
                      <span
                        className="text-[9.5px] uppercase tracking-[0.14em] px-1.5 py-[1px] border"
                        style={{
                          ...FONT_MONO,
                          color: '#f3ede0',
                          borderColor: `${meta.color}66`,
                          backgroundColor: `${meta.color}22`,
                        }}
                      >
                        Active Era
                      </span>
                    )}
                  </div>
                  <p className="text-xs leading-relaxed text-[#d4cab5]" style={FONT_UI}>
                    {arcText || `Active during ${meta.label}.`}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* MCU / Doomsday Bridge */}
        {(character.mcuActor || character.mcuBridgeNote) && (
          <div
            className="border p-3 space-y-1.5"
            style={{
              borderColor: 'rgba(56, 211, 153, 0.36)',
              backgroundColor: 'rgba(13, 28, 23, 0.44)',
            }}
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span
                className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#5ef0b5]"
                style={FONT_MONO}
              >
                <Globe2 className="w-3.5 h-3.5" />
                MCU / Doomsday Bridge
              </span>
              {character.mcuConfidence && (
                <ConfidenceBadge confidence={character.mcuConfidence} compact />
              )}
            </div>
            {character.mcuActor && (
              <p className="text-xs font-medium text-[#f3ede0]" style={FONT_MONO}>
                {character.mcuActor}
              </p>
            )}
            {character.mcuBridgeNote && (
              <p className="text-xs leading-relaxed text-[#e6dfd1]" style={FONT_UI}>
                {character.mcuBridgeNote}
              </p>
            )}
          </div>
        )}

        {/* Allies & Rivals */}
        {((character.allies && character.allies.length > 0) ||
          (character.rivals && character.rivals.length > 0)) && (
          <div className="space-y-3">
            {character.allies && character.allies.length > 0 && (
              <div>
                <div className="flex items-center gap-1.5 mb-2">
                  <Handshake className="w-3.5 h-3.5 text-[#38d399]" />
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#b8ae99]" style={FONT_MONO}>
                    Allies
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {character.allies.map((cid) => renderCharChip(cid, 'ally'))}
                </div>
              </div>
            )}

            {character.rivals && character.rivals.length > 0 && (
              <div>
                <div className="flex items-center gap-1.5 mb-2">
                  <Swords className="w-3.5 h-3.5 text-[#e06666]" />
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#b8ae99]" style={FONT_MONO}>
                    Rivals
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {character.rivals.map((cid) => renderCharChip(cid, 'rival'))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Domains (Fly-To Chips) */}
        <div>
          <CompassDivider label="Battleworld Realms" className="mb-2" />
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => onFlyTo(character.homeDomainId)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 border text-xs text-[#f3ede0] hover:border-[#38d399] hover:bg-[rgba(31,157,109,0.2)] transition-colors cursor-pointer"
              style={{
                ...FONT_UI,
                borderColor: 'rgba(230, 200, 135, 0.48)',
                backgroundColor: 'rgba(201, 164, 92, 0.14)',
              }}
            >
              <MapPin className="w-3 h-3 text-[#e6c887]" />
              <span>{homeDomain?.name ?? character.homeDomainId}</span>
              <span className="text-[9.5px] uppercase text-[#efd394]" style={FONT_MONO}>
                Home
              </span>
              <ArrowUpRight className="w-3 h-3 text-[#38d399]" />
            </button>

            {otherDomains.map(({ id, record }) => (
              <button
                key={id}
                type="button"
                onClick={() => onFlyTo(id)}
                className="inline-flex items-center gap-1 px-2.5 py-1 border text-xs text-[#d4cab5] hover:text-[#f3ede0] hover:border-[#e6c887] hover:bg-[rgba(201,164,92,0.12)] transition-colors cursor-pointer"
                style={{
                  ...FONT_UI,
                  borderColor: 'rgba(201, 164, 92, 0.26)',
                  backgroundColor: 'rgba(18, 24, 32, 0.56)',
                }}
              >
                <span>{record?.name ?? id}</span>
                <ArrowUpRight className="w-3 h-3 text-[#38d399]" />
              </button>
            ))}
          </div>
        </div>

        {/* Factions */}
        {character.factions.length > 0 && (
          <div>
            <CompassDivider label="Factions" className="mb-2" />
            <div className="flex flex-wrap gap-1.5">
              {character.factions.map((fid) => {
                const fac = factionMap.get(fid);
                const c = fac?.colorHex ?? FACTION_FALLBACK_COLORS[fid] ?? '#c9a45c';
                return (
                  <span
                    key={fid}
                    className="inline-flex items-center gap-1.5 px-2 py-1 border text-[11px] text-[#f3ede0]"
                    style={{
                      ...FONT_UI,
                      borderColor: `${c}55`,
                      backgroundColor: `${c}18`,
                    }}
                  >
                    <Shield className="w-3 h-3 shrink-0" style={{ color: c }} />
                    {fac?.shortName ?? fid}
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {/* Key Comic Issues */}
        {character.keyIssues && character.keyIssues.length > 0 && (
          <div>
            <CompassDivider label="Key Issues" className="mb-2" />
            <div className="flex flex-wrap gap-1.5">
              {character.keyIssues.map((issue, idx) => (
                <span
                  key={`${issue}-${idx}`}
                  className="inline-flex items-center gap-1 px-2 py-0.5 border text-[10.5px] text-[#d4cab5]"
                  style={{
                    ...FONT_MONO,
                    borderColor: 'rgba(201, 164, 92, 0.22)',
                    backgroundColor: 'rgba(7, 10, 14, 0.65)',
                  }}
                >
                  <BookOpen className="w-2.5 h-2.5 text-[#c9a45c]" />
                  {issue}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Footer Honesty Note */}
        <div className="flex items-center gap-1.5 pt-1 text-[10px] text-[#9ca3af]" style={FONT_MONO}>
          <Sparkles className="w-3 h-3 text-[#c9a45c] shrink-0" />
          <span>Full Secret Wars (2015) comic spoilers unlocked</span>
        </div>
      </div>
    </aside>
  );
};
