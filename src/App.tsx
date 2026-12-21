import { useCallback, useEffect, useMemo, useRef } from 'react';
import { soundscape } from './audio/soundscape';
import { BattleworldGlobe } from './components/globe/BattleworldGlobe';
import {
  CharacterProfileDrawer,
  CharactersDirectoryModal,
  DomainDossierDrawer,
  FactionFilterDock,
  IntroOverlay,
  McuBridgeDrawer,
  ReadingOrderDrawer,
  SearchPalette,
  TimelineScrubber,
  TopNavBar,
} from './components/hud';
import { ATLAS_ASSETS } from './data/assets';
import { CHARACTERS } from './data/characters';
import { DOMAINS, ORBITAL_LANDMARKS } from './data/domains';
import { FACTIONS } from './data/factions';
import { MCU_BRIDGE } from './data/mcuBridge';
import { ORIGIN_1984 } from './data/origin1984';
import { READING_ORDER } from './data/readingOrder';
import { TIMELINE_PHASES } from './data/timeline';
import { useAtlasStore } from './state/useAtlasStore';
import type { AtlasModalId, TimelinePhaseId } from './types/atlas';

const PHASE_SEQUENCE: TimelinePhaseId[] = ['incursion', 'reign', 'siege'];

export function App() {
  const {
    selectedDomainId,
    selectedCharacterId,
    hoveredDomainId,
    timelinePhase,
    isPlayingTimeline,
    activeFactions,
    showArcs,
    showLabels,
    showRings,
    showShield,
    searchOpen,
    activeModal,
    audioEnabled,
    introComplete,
    flyToTarget,
    readIds,
    cameraResetNonce,
    selectDomain,
    openCharacter,
    closeCharacter,
    hoverDomain,
    setTimelinePhase,
    togglePlayTimeline,
    toggleFaction,
    clearFactions,
    toggleLayer,
    setSearchOpen,
    setActiveModal,
    toggleAudio,
    completeIntro,
    flyTo,
    toggleReadId,
    resetCamera,
  } = useAtlasStore();

  const lastHoverSoundId = useRef<string | null>(null);

  const allDomains = useMemo(() => [...DOMAINS, ...ORBITAL_LANDMARKS], []);
  const selectedDomain = useMemo(
    () => (selectedDomainId ? allDomains.find((d) => d.id === selectedDomainId) ?? null : null),
    [allDomains, selectedDomainId],
  );
  const selectedCharacter = useMemo(
    () => (selectedCharacterId ? CHARACTERS.find((c) => c.id === selectedCharacterId) ?? null : null),
    [selectedCharacterId],
  );

  // Sync procedural royal ambience with muted-by-default toggle
  useEffect(() => {
    soundscape.setEnabled(audioEnabled);
  }, [audioEnabled]);

  useEffect(() => {
    return () => {
      soundscape.dispose();
    };
  }, []);

  // Auto-advance timeline scrubber while playing
  useEffect(() => {
    if (!isPlayingTimeline) return;
    const timer = window.setInterval(() => {
      const nextIdx = (PHASE_SEQUENCE.indexOf(timelinePhase) + 1) % PHASE_SEQUENCE.length;
      const nextPhase = PHASE_SEQUENCE[nextIdx];
      setTimelinePhase(nextPhase);
      soundscape.playPhaseShift(nextPhase);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPlayingTimeline, timelinePhase, setTimelinePhase]);

  // Global keyboard navigation (Cmd/Ctrl+K for search, Escape to dismiss top overlay)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (!introComplete) return;
        setSearchOpen(!searchOpen);
        return;
      }

      if (event.key === 'Escape') {
        if (searchOpen) {
          setSearchOpen(false);
        } else if (selectedCharacterId) {
          closeCharacter();
        } else if (activeModal) {
          setActiveModal(null);
        } else if (selectedDomainId) {
          selectDomain(null);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    introComplete,
    searchOpen,
    selectedCharacterId,
    activeModal,
    selectedDomainId,
    setSearchOpen,
    closeCharacter,
    setActiveModal,
    selectDomain,
  ]);

  const handleSelectDomain = useCallback(
    (id: string | null) => {
      selectDomain(id);
      if (id) {
        soundscape.playSelectChime();
      }
    },
    [selectDomain],
  );

  const handleHoverDomain = useCallback(
    (id: string | null) => {
      hoverDomain(id);
      if (id && id !== lastHoverSoundId.current) {
        soundscape.playHoverChime();
      }
      lastHoverSoundId.current = id;
    },
    [hoverDomain],
  );

  const handleFlyTo = useCallback(
    (domainId: string) => {
      flyTo(domainId);
      soundscape.playSelectChime();
    },
    [flyTo],
  );

  const handleOpenCharacter = useCallback(
    (characterId: string) => {
      openCharacter(characterId);
      soundscape.playSelectChime();
    },
    [openCharacter],
  );

  const handleSelectPhase = useCallback(
    (phase: TimelinePhaseId) => {
      if (phase === timelinePhase) return;
      setTimelinePhase(phase);
      soundscape.playPhaseShift(phase);
    },
    [timelinePhase, setTimelinePhase],
  );

  const handleOpenModal = useCallback(
    (modal: AtlasModalId) => {
      setSearchOpen(false);
      setActiveModal(activeModal === modal ? null : modal);
      soundscape.playSelectChime();
    },
    [activeModal, setActiveModal, setSearchOpen],
  );

  const handleEnterAtlas = useCallback(() => {
    completeIntro();
    soundscape.playPhaseShift('reign');
  }, [completeIntro]);

  const secondaryModalMode =
    activeModal === 'reading-order' || activeModal === 'origin-1984' || activeModal === 'legend'
      ? activeModal
      : null;

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-obsidian text-ivory">
      {/* 3D WebGL Battleworld Globe Viewport */}
      <main className="relative z-0 isolate h-full w-full" aria-label="Interactive Battleworld 3D Atlas">
        <BattleworldGlobe
          domains={DOMAINS}
          orbitalLandmarks={ORBITAL_LANDMARKS}
          factions={FACTIONS}
          assets={ATLAS_ASSETS}
          selectedDomainId={selectedDomainId}
          hoveredDomainId={hoveredDomainId}
          timelinePhase={timelinePhase}
          activeFactions={activeFactions}
          showArcs={showArcs}
          showLabels={showLabels}
          showRings={showRings}
          showShield={showShield}
          flyToTarget={flyToTarget}
          cameraResetNonce={cameraResetNonce}
          introComplete={introComplete}
          onSelectDomain={handleSelectDomain}
          onHoverDomain={handleHoverDomain}
        />

        {/* Subtle museum vignette framing the cosmic astrolabe */}
        <div className="atlas-vignette pointer-events-none absolute inset-0 z-10" aria-hidden="true" />
      </main>

      {/* Primary HUD Chrome */}
      {introComplete && (
        <>
          <TopNavBar
            onOpenSearch={() => setSearchOpen(true)}
            onOpenModal={handleOpenModal}
            activeModal={activeModal}
            audioEnabled={audioEnabled}
            onToggleAudio={toggleAudio}
            onResetCamera={() => {
              resetCamera();
              soundscape.playPhaseShift(timelinePhase);
            }}
          />

          <FactionFilterDock
            factions={FACTIONS}
            assets={ATLAS_ASSETS}
            activeFactions={activeFactions}
            showArcs={showArcs}
            showLabels={showLabels}
            showRings={showRings}
            showShield={showShield}
            onToggleFaction={toggleFaction}
            onClearFactions={clearFactions}
            onToggleLayer={toggleLayer}
            onFlyTo={handleFlyTo}
          />

          <TimelineScrubber
            phases={TIMELINE_PHASES}
            activePhase={timelinePhase}
            isPlaying={isPlayingTimeline}
            onSelectPhase={handleSelectPhase}
            onTogglePlay={togglePlayTimeline}
          />

          <DomainDossierDrawer
            domain={selectedDomain}
            allDomains={allDomains}
            characters={CHARACTERS}
            factions={FACTIONS}
            assets={ATLAS_ASSETS}
            timelinePhase={timelinePhase}
            onClose={() => selectDomain(null)}
            onFlyTo={handleFlyTo}
            onSelectCharacter={handleOpenCharacter}
          />

          <SearchPalette
            open={searchOpen}
            domains={allDomains}
            characters={CHARACTERS}
            factions={FACTIONS}
            mcuBridge={MCU_BRIDGE}
            assets={ATLAS_ASSETS}
            onClose={() => setSearchOpen(false)}
            onSelectDomain={handleFlyTo}
            onSelectCharacter={handleOpenCharacter}
            onOpenMcuBridge={() => {
              setSearchOpen(false);
              setActiveModal('mcu-bridge');
            }}
          />

          <McuBridgeDrawer
            open={activeModal === 'mcu-bridge'}
            entries={MCU_BRIDGE}
            domains={allDomains}
            characters={CHARACTERS}
            onClose={() => setActiveModal(null)}
            onFlyTo={handleFlyTo}
            onSelectCharacter={handleOpenCharacter}
          />

          <CharactersDirectoryModal
            open={activeModal === 'characters'}
            characters={CHARACTERS}
            domains={allDomains}
            factions={FACTIONS}
            assets={ATLAS_ASSETS}
            onClose={() => setActiveModal(null)}
            onSelectCharacter={handleOpenCharacter}
            onFlyTo={handleFlyTo}
          />

          <CharacterProfileDrawer
            character={selectedCharacter}
            allCharacters={CHARACTERS}
            domains={allDomains}
            factions={FACTIONS}
            assets={ATLAS_ASSETS}
            timelinePhase={timelinePhase}
            onClose={closeCharacter}
            onSelectCharacter={handleOpenCharacter}
            onFlyTo={handleFlyTo}
          />

          <ReadingOrderDrawer
            mode={secondaryModalMode}
            items={READING_ORDER}
            readIds={readIds}
            origin1984={ORIGIN_1984}
            domains={allDomains}
            onClose={() => setActiveModal(null)}
            onToggleRead={toggleReadId}
            onFlyTo={handleFlyTo}
          />
        </>
      )}

      {/* Brief Skippable Incursion Ignition Intro */}
      <IntroOverlay visible={!introComplete} onEnter={handleEnterAtlas} />
    </div>
  );
}
