import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  X,
  Crown,
  MapPin,
  Users,
  BookOpen,
  Sparkles,
  ArrowUpRight,
  AlertTriangle,
  Shield,
  Globe2,
} from 'lucide-react';
import type {
  AtlasAssets,
  CharacterRecord,
  DomainRecord,
  FactionRecord,
  TimelinePhaseId,
} from '../../types/atlas';
import {
  CompassDivider,
  ConfidenceBadge,
  CornerFiligreeSet,
  DomainCrestEmblem,
} from './RoyalCrests';
import {
  CATEGORY_LABELS,
  FONT_DISPLAY,
  FONT_EDITORIAL,
  FONT_MONO,
  FONT_UI,
  GLASS_MODAL_STYLE,
  formatCoordinates,
  formatMapIndex,
} from './hudStyles';

export interface DomainDossierDrawerProps {
  domain: DomainRecord | null;
  allDomains: DomainRecord[];
  characters: CharacterRecord[];
  factions: FactionRecord[];
  assets: AtlasAssets;
  timelinePhase: TimelinePhaseId;
  onClose: () => void;
  onFlyTo: (domainId: string) => void;
  onSelectCharacter?: (id: string) => void;
}

const PHASE_META: Record<
  TimelinePhaseId,
  { label: string; shortLabel: string; color: string }
> = {
  incursion: { label: 'Final Incursion', shortLabel: 'I · Incursion', color: '#e8a849' },
  reign: { label: "God Emperor's Reign", shortLabel: 'II · Reign', color: '#38d399' },
  siege: { label: 'Siege of Doomstadt', shortLabel: 'III · Siege', color: '#e06666' },
};

const PHASE_ORDER: TimelinePhaseId[] = ['incursion', 'reign', 'siege'];

export const DomainDossierDrawer: React.FC<DomainDossierDrawerProps> = ({
  domain,
  allDomains,
  characters,
  factions,
  assets,
  timelinePhase,
  onClose,
  onFlyTo,
  onSelectCharacter,
}) => {
  const [selectedCharId, setSelectedCharId] = useState<string | null>(null);
  const [previewPhase, setPreviewPhase] = useState<TimelinePhaseId>(timelinePhase);
  const [vignetteFailed, setVignetteFailed] = useState(false);
  const [brokenChipImgs, setBrokenChipImgs] = useState<Record<string, boolean>>({});
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setSelectedCharId(null);
    setVignetteFailed(false);
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [domain?.id]);

  useEffect(() => {
    setPreviewPhase(timelinePhase);
  }, [timelinePhase, domain?.id]);

  const domainMap = useMemo(
    () => new Map(allDomains.map((d) => [d.id, d])),
    [allDomains],
  );

  const factionMap = useMemo(
    () => new Map(factions.map((f) => [f.id, f])),
    [factions],
  );

  const resolvedCharacters = useMemo(() => {
    if (!domain) return [];
    const seen = new Set<string>();
    const items: { label: string; record: CharacterRecord | null; key: string }[] = [];

    for (const ref of domain.keyCharacters) {
      const refLower = ref.toLowerCase();
      const match =
        characters.find(
          (c) =>
            c.id.toLowerCase() === refLower ||
            c.name.toLowerCase() === refLower ||
            c.alias.toLowerCase() === refLower,
        ) ?? null;

      if (match) {
        if (!seen.has(match.id)) {
          seen.add(match.id);
          items.push({ label: match.alias || match.name, record: match, key: match.id });
        }
      } else {
        items.push({ label: ref, record: null, key: `raw-${ref}` });
      }
    }

    // Also attach any character whose homeDomainId is this domain if not already listed
    for (const c of characters) {
      if (c.homeDomainId === domain.id && !seen.has(c.id)) {
        seen.add(c.id);
        items.push({ label: c.alias || c.name, record: c, key: c.id });
      }
    }
    return items;
  }, [domain, characters]);

  const activeCharRecord = useMemo(() => {
    if (!selectedCharId) return null;
    return characters.find((c) => c.id === selectedCharId) ?? null;
  }, [selectedCharId, characters]);

  if (!domain) return null;

  const vignetteSrc = assets.domainVignettes[domain.id];
  const domainCredit = assets.credits?.domains?.[domain.id];
  const showVignette = Boolean(vignetteSrc) && !vignetteFailed;
  const phaseInfo = PHASE_META[previewPhase];
  const activePhaseNote =
    domain.phaseNotes[previewPhase] ||
    domain.phaseNotes[timelinePhase] ||
    'No note recorded for this phase.';

  return (
    <aside
      aria-label={`Dossier for ${domain.name}`}
      className="animate-atlas-slide-right pointer-events-auto fixed right-3 top-[68px] bottom-[96px] sm:right-5 sm:top-[76px] sm:bottom-[98px] z-20 w-[calc(100vw-24px)] sm:w-[392px] md:w-[416px] flex flex-col border overflow-hidden"
      style={GLASS_MODAL_STYLE}
    >
      <CornerFiligreeSet size={16} color="rgba(201, 164, 92, 0.52)" />

      {/* Top Sticky Close & Index Header */}
      <div className="shrink-0 flex items-center justify-between gap-2 px-4 py-2.5 border-b border-[rgba(201,164,92,0.22)] bg-[rgba(7,10,14,0.86)]">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="text-[10px] uppercase tracking-[0.2em] text-[#e6c887] whitespace-nowrap"
            style={FONT_MONO}
          >
            {formatMapIndex(domain.mapNumber, domain.category)}
          </span>
          <span className="h-3 w-px bg-[rgba(201,164,92,0.3)]" aria-hidden="true" />
          <span
            className="text-[10px] uppercase tracking-[0.14em] text-[#b8ae99] truncate"
            style={FONT_MONO}
          >
            {CATEGORY_LABELS[domain.category]}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close domain dossier"
          title="Close dossier (Esc)"
          className="p-1.5 border border-[rgba(201,164,92,0.28)] text-[#d4cab5] hover:text-[#f3ede0] hover:border-[#e6c887] transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Scrollable Body */}
      <div ref={scrollRef} className="atlas-scroll flex-1 overflow-y-auto">
        {/* Hero Vignette or Procedural Heraldry Banner */}
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[rgba(201,164,92,0.25)] bg-[#070a0e]">
          {showVignette ? (
            <img
              src={vignetteSrc}
              alt={`${domain.name} illustration`}
              onError={() => setVignetteFailed(true)}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div
              className="relative w-full h-full flex items-center justify-center overflow-hidden"
              style={{
                background: `radial-gradient(circle at 50% 44%, ${domain.colorHex}33 0%, rgba(11,15,20,0.92) 60%, #05070a 100%)`,
              }}
            >
              {/* Subtle engraved radial grid */}
              <svg
                viewBox="0 0 320 180"
                className="absolute inset-0 w-full h-full opacity-25"
                aria-hidden="true"
              >
                <circle cx="160" cy="90" r="56" stroke="#c9a45c" strokeWidth="0.6" fill="none" strokeDasharray="3 4" />
                <circle cx="160" cy="90" r="82" stroke={domain.colorHex} strokeWidth="0.5" fill="none" />
                <line x1="0" y1="90" x2="320" y2="90" stroke="rgba(201,164,92,0.35)" strokeWidth="0.5" />
                <line x1="160" y1="0" x2="160" y2="180" stroke="rgba(201,164,92,0.35)" strokeWidth="0.5" />
              </svg>
              <DomainCrestEmblem
                id={domain.id}
                colorHex={domain.colorHex}
                category={domain.category}
                size={96}
              />
            </div>
          )}

          {/* Bottom gradient vignette for crisp text overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(5,7,10,0.12) 0%, rgba(5,7,10,0.22) 45%, rgba(10,13,18,0.96) 100%)',
            }}
          />

          {/* Flagship / Threat pill strip */}
          <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
            {domain.isFlagship && (
              <span
                className="px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] border"
                style={{
                  ...FONT_MONO,
                  color: '#efd394',
                  backgroundColor: 'rgba(10, 13, 18, 0.82)',
                  borderColor: 'rgba(201, 164, 92, 0.55)',
                }}
              >
                Flagship Realm
              </span>
            )}
            {domain.isSouthernThreat && (
              <span
                className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] border"
                style={{
                  ...FONT_MONO,
                  color: '#f59898',
                  backgroundColor: 'rgba(48, 14, 14, 0.85)',
                  borderColor: 'rgba(217, 83, 79, 0.6)',
                }}
              >
                <AlertTriangle className="w-3 h-3" />
                Beyond The Shield
              </span>
            )}
          </div>

          {showVignette && domainCredit && (
            <span
              className="absolute top-3 right-3 max-w-[160px] truncate px-1.5 py-0.5 text-[9.5px] border text-[#d4cab5]"
              title={`Art: ${domainCredit}`}
              style={{
                ...FONT_MONO,
                backgroundColor: 'rgba(7, 10, 14, 0.78)',
                borderColor: 'rgba(201, 164, 92, 0.28)',
              }}
            >
              {domainCredit}
            </span>
          )}

          {/* Domain Title & Coordinates */}
          <div className="absolute bottom-3 left-4 right-4">
            <div className="flex items-center gap-1.5 text-[10px] text-[#b8ae99] mb-1" style={FONT_MONO}>
              <MapPin className="w-3 h-3 text-[#e6c887] shrink-0" />
              <span>{formatCoordinates(domain.lat, domain.lon)}</span>
              {domain.sourceReality && (
                <>
                  <span>·</span>
                  <span className="truncate">{domain.sourceReality}</span>
                </>
              )}
            </div>
            <h2
              className="text-2xl font-semibold uppercase tracking-[0.08em] text-[#f3ede0] leading-tight"
              style={FONT_DISPLAY}
            >
              {domain.name}
            </h2>
            <p
              className="text-base italic text-[#e6c887] leading-snug mt-0.5"
              style={FONT_EDITORIAL}
            >
              {domain.subtitle}
            </p>
          </div>
        </div>

        <div className="p-4 space-y-4">
          {/* Metadata strip: Inspired Event + Baron Plaque */}
          <div className="grid grid-cols-1 gap-2">
            <div
              className="flex items-start gap-2.5 p-2.5 border"
              style={{
                borderColor: 'rgba(201, 164, 92, 0.28)',
                backgroundColor: 'rgba(18, 24, 32, 0.56)',
              }}
            >
              <Crown className="w-4 h-4 text-[#e6c887] shrink-0 mt-0.5" strokeWidth={1.8} />
              <div className="min-w-0">
                <span
                  className="block text-[10px] uppercase tracking-[0.18em] text-[#b8ae99]"
                  style={FONT_MONO}
                >
                  {domain.baronTitle || 'Sovereign Ruler'}
                </span>
                <p className="text-sm font-medium text-[#f3ede0]" style={FONT_UI}>
                  {domain.baron}
                </p>
              </div>
            </div>

            {domain.inspiredEvent && (
              <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 border border-[rgba(201,164,92,0.16)] bg-[rgba(7,10,14,0.52)]">
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#b8ae99]" style={FONT_MONO}>
                  Inspired By
                </span>
                <span className="text-xs text-[#efd394] text-right" style={FONT_UI}>
                  {domain.inspiredEvent}
                </span>
              </div>
            )}
          </div>

          {/* Summary Prose */}
          <p className="text-[13px] leading-relaxed text-[#e6dfd1]" style={FONT_UI}>
            {domain.summary}
          </p>

          {/* Active Timeline Phase Beat */}
          <div
            className="border p-3"
            style={{
              borderColor: `${phaseInfo.color}66`,
              backgroundColor: 'rgba(14, 19, 26, 0.72)',
              boxShadow: `inset 3px 0 0 ${phaseInfo.color}`,
            }}
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span
                className="text-[10px] uppercase tracking-[0.18em]"
                style={{ ...FONT_MONO, color: phaseInfo.color }}
              >
                {previewPhase === timelinePhase ? 'Active Phase Beat' : 'Phase Archive'}
              </span>
              <div className="flex items-center gap-1">
                {PHASE_ORDER.map((pid) => {
                  const isSel = pid === previewPhase;
                  const meta = PHASE_META[pid];
                  return (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => setPreviewPhase(pid)}
                      className="px-1.5 py-0.5 text-[10px] border transition-colors cursor-pointer"
                      style={{
                        ...FONT_MONO,
                        color: isSel ? '#f3ede0' : '#9ca3af',
                        borderColor: isSel ? `${meta.color}99` : 'rgba(201,164,92,0.18)',
                        backgroundColor: isSel ? `${meta.color}24` : 'transparent',
                      }}
                    >
                      {pid === 'incursion' ? 'I' : pid === 'reign' ? 'II' : 'III'}
                    </button>
                  );
                })}
              </div>
            </div>
            <p className="text-[11px] uppercase tracking-[0.12em] font-medium text-[#f3ede0] mb-1" style={FONT_DISPLAY}>
              {phaseInfo.label}
            </p>
            <p className="text-xs leading-relaxed text-[#d4cab5]" style={FONT_UI}>
              {activePhaseNote}
            </p>
          </div>

          {/* MCU Tie-In Note */}
          {domain.mcuTieSummary && (
            <div
              className="border p-3 space-y-2"
              style={{
                borderColor: 'rgba(56, 211, 153, 0.34)',
                backgroundColor: 'rgba(13, 28, 23, 0.42)',
              }}
            >
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span
                  className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#5ef0b5]"
                  style={FONT_MONO}
                >
                  <Globe2 className="w-3.5 h-3.5" />
                  MCU Connection
                </span>
                {domain.mcuConfidence && (
                  <ConfidenceBadge confidence={domain.mcuConfidence} compact />
                )}
              </div>
              <p className="text-xs leading-relaxed text-[#e6dfd1]" style={FONT_UI}>
                {domain.mcuTieSummary}
              </p>
            </div>
          )}

          {/* Key Characters with Expandable Mini-Dossier */}
          {resolvedCharacters.length > 0 && (
            <div>
              <CompassDivider label="Key Figures" className="mb-2.5" />
              <div className="flex flex-wrap gap-1.5">
                {resolvedCharacters.map(({ key, label, record }) => {
                  const isOpen = record && selectedCharId === record.id;
                  const portrait = record ? assets.characterPortraits?.[record.id] : undefined;
                  const showThumb = Boolean(portrait) && record && !brokenChipImgs[record.id];
                  return (
                    <button
                      key={key}
                      type="button"
                      disabled={!record}
                      onClick={() => {
                        if (!record) return;
                        if (onSelectCharacter) {
                          onSelectCharacter(record.id);
                        } else {
                          setSelectedCharId((prev) => (prev === record.id ? null : record.id));
                        }
                      }}
                      className={`inline-flex items-center gap-1.5 ${showThumb ? 'pl-1 pr-2.5 py-0.5' : 'px-2.5 py-1'} border text-xs transition-all ${
                        record
                          ? 'cursor-pointer hover:border-[#e6c887] hover:text-[#f3ede0]'
                          : 'opacity-80 cursor-default'
                      }`}
                      style={{
                        ...FONT_UI,
                        color: isOpen ? '#f3ede0' : '#d4cab5',
                        borderColor: isOpen
                          ? 'rgba(56, 211, 153, 0.62)'
                          : record
                            ? 'rgba(201, 164, 92, 0.3)'
                            : 'rgba(201, 164, 92, 0.14)',
                        backgroundColor: isOpen
                          ? 'rgba(31, 157, 109, 0.22)'
                          : 'rgba(18, 24, 32, 0.54)',
                      }}
                    >
                      {showThumb && record ? (
                        <img
                          src={portrait}
                          alt=""
                          onError={() =>
                            setBrokenChipImgs((prev) => ({ ...prev, [record.id]: true }))
                          }
                          className="w-5 h-5 rounded-full object-cover object-top border border-[rgba(201,164,92,0.45)] shrink-0"
                        />
                      ) : (
                        <Users className="w-3 h-3 text-[#e6c887] shrink-0" />
                      )}
                      <span>{label}</span>
                      {record?.mcuActor && (
                        <span className="text-[10px] text-[#5ef0b5]" style={FONT_MONO}>
                          MCU
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {activeCharRecord && (
                <div
                  className="mt-2.5 p-3 border relative"
                  style={{
                    borderColor: 'rgba(56, 211, 153, 0.42)',
                    backgroundColor: 'rgba(8, 12, 16, 0.9)',
                  }}
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div className="min-w-0">
                      <h4
                        className="text-sm font-semibold uppercase tracking-[0.08em] text-[#f3ede0]"
                        style={FONT_DISPLAY}
                      >
                        {activeCharRecord.alias || activeCharRecord.name}
                      </h4>
                      <p className="text-[11px] text-[#b8ae99]" style={FONT_UI}>
                        {activeCharRecord.name} · {activeCharRecord.role}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedCharId(null)}
                      aria-label="Close character card"
                      className="text-[#9ca3af] hover:text-[#f3ede0] p-0.5 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 mb-2">
                    <span
                      className="px-1.5 py-0.5 text-[10px] border text-[#efd394]"
                      style={{
                        ...FONT_MONO,
                        borderColor: 'rgba(201,164,92,0.34)',
                        backgroundColor: 'rgba(201,164,92,0.1)',
                      }}
                    >
                      {activeCharRecord.statusInSecretWars}
                    </span>
                    {activeCharRecord.mcuConfidence && (
                      <ConfidenceBadge confidence={activeCharRecord.mcuConfidence} compact />
                    )}
                  </div>

                  <p className="text-xs leading-relaxed text-[#d4cab5]" style={FONT_UI}>
                    {activeCharRecord.comicSummary}
                  </p>

                  {(activeCharRecord.mcuActor || activeCharRecord.mcuBridgeNote) && (
                    <div className="mt-2.5 pt-2 border-t border-[rgba(201,164,92,0.18)]">
                      {activeCharRecord.mcuActor && (
                        <p className="text-[11px] text-[#5ef0b5] mb-1" style={FONT_MONO}>
                          MCU: {activeCharRecord.mcuActor}
                        </p>
                      )}
                      {activeCharRecord.mcuBridgeNote && (
                        <p className="text-[11.5px] leading-relaxed text-[#e6dfd1]" style={FONT_UI}>
                          {activeCharRecord.mcuBridgeNote}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Factions Present */}
          {domain.factions.length > 0 && (
            <div>
              <CompassDivider label="Factions Present" className="mb-2" />
              <div className="flex flex-wrap gap-1.5">
                {domain.factions.map((fid) => {
                  const fac = factionMap.get(fid);
                  const color = fac?.colorHex ?? '#c9a45c';
                  return (
                    <span
                      key={fid}
                      className="inline-flex items-center gap-1.5 px-2 py-1 border text-[11px] text-[#f3ede0]"
                      style={{
                        ...FONT_UI,
                        borderColor: `${color}55`,
                        backgroundColor: `${color}18`,
                      }}
                    >
                      <Shield className="w-3 h-3 shrink-0" style={{ color }} />
                      <span>{fac?.shortName ?? fid}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {/* Adjacent Borders (Fly-To Chips) */}
          {domain.neighbors.length > 0 && (
            <div>
              <CompassDivider label="Adjacent Borders" className="mb-2" />
              <div className="flex flex-wrap gap-1.5">
                {domain.neighbors.map((nid) => {
                  const neighbor = domainMap.get(nid);
                  return (
                    <button
                      key={nid}
                      type="button"
                      onClick={() => onFlyTo(nid)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 border text-[11px] text-[#efd394] hover:text-[#f3ede0] hover:border-[#e6c887] hover:bg-[rgba(201,164,92,0.14)] transition-colors cursor-pointer"
                      style={{
                        ...FONT_UI,
                        borderColor: 'rgba(201, 164, 92, 0.3)',
                        backgroundColor: 'rgba(18, 24, 32, 0.56)',
                      }}
                    >
                      <span>{neighbor?.name ?? nid}</span>
                      <ArrowUpRight className="w-3 h-3 text-[#38d399]" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Key Comic Issues */}
          {domain.comicIssues.length > 0 && (
            <div>
              <CompassDivider label="Key Issues" className="mb-2" />
              <div className="flex flex-wrap gap-1.5">
                {domain.comicIssues.map((issue, i) => (
                  <span
                    key={`${issue}-${i}`}
                    className="inline-flex items-center gap-1 px-2 py-0.5 border text-[10.5px] text-[#d4cab5]"
                    style={{
                      ...FONT_MONO,
                      borderColor: 'rgba(201, 164, 92, 0.2)',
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

          {/* Atlas Footnote */}
          {domain.funFact && (
            <div
              className="p-3 border-l-2"
              style={{
                borderColor: '#c9a45c',
                backgroundColor: 'rgba(201, 164, 92, 0.07)',
              }}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <Sparkles className="w-3 h-3 text-[#e6c887]" />
                <span
                  className="text-[10px] uppercase tracking-[0.18em] text-[#e6c887]"
                  style={FONT_MONO}
                >
                  Atlas Footnote
                </span>
              </div>
              <p className="text-[13px] italic leading-relaxed text-[#e6dfd1]" style={FONT_EDITORIAL}>
                {domain.funFact}
              </p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
