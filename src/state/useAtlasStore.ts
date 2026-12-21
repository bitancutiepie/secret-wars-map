import { createContext, createElement, useCallback, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react';
import type { AtlasModalId, FactionId, TimelinePhaseId } from '../types/atlas';

const READ_STORAGE_KEY = 'secret-wars-royal-atlas-read-ids-v1';

function loadReadIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(READ_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

function saveReadIds(ids: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(READ_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota/privacy mode failures
  }
}

export interface AtlasState {
  selectedDomainId: string | null;
  selectedCharacterId: string | null;
  hoveredDomainId: string | null;
  timelinePhase: TimelinePhaseId;
  isPlayingTimeline: boolean;
  activeFactions: FactionId[];
  showArcs: boolean;
  showLabels: boolean;
  showRings: boolean;
  showShield: boolean;
  searchOpen: boolean;
  activeModal: AtlasModalId | null;
  audioEnabled: boolean;
  introComplete: boolean;
  flyToTarget: { domainId: string; nonce: number } | null;
  readIds: string[];
  cameraResetNonce: number;
}

type AtlasAction =
  | { type: 'SELECT_DOMAIN'; id: string | null }
  | { type: 'OPEN_CHARACTER'; id: string }
  | { type: 'CLOSE_CHARACTER' }
  | { type: 'HOVER_DOMAIN'; id: string | null }
  | { type: 'SET_PHASE'; phase: TimelinePhaseId }
  | { type: 'TOGGLE_PLAY_TIMELINE' }
  | { type: 'SET_PLAY_TIMELINE'; playing: boolean }
  | { type: 'TOGGLE_FACTION'; id: FactionId }
  | { type: 'CLEAR_FACTIONS' }
  | { type: 'TOGGLE_LAYER'; layer: 'arcs' | 'labels' | 'rings' | 'shield' }
  | { type: 'SET_SEARCH_OPEN'; open: boolean }
  | { type: 'SET_ACTIVE_MODAL'; modal: AtlasModalId | null }
  | { type: 'TOGGLE_AUDIO' }
  | { type: 'SET_AUDIO'; enabled: boolean }
  | { type: 'COMPLETE_INTRO' }
  | { type: 'FLY_TO'; domainId: string }
  | { type: 'TOGGLE_READ_ID'; id: string }
  | { type: 'RESET_CAMERA' };

function createInitialState(): AtlasState {
  return {
    selectedDomainId: null,
    selectedCharacterId: null,
    hoveredDomainId: null,
    timelinePhase: 'reign',
    isPlayingTimeline: false,
    activeFactions: [],
    showArcs: true,
    showLabels: true,
    showRings: true,
    showShield: true,
    searchOpen: false,
    activeModal: null,
    audioEnabled: false,
    introComplete: false,
    flyToTarget: null,
    readIds: loadReadIds(),
    cameraResetNonce: 0,
  };
}

function atlasReducer(state: AtlasState, action: AtlasAction): AtlasState {
  switch (action.type) {
    case 'SELECT_DOMAIN':
      return { ...state, selectedDomainId: action.id };
    case 'OPEN_CHARACTER':
      return { ...state, selectedCharacterId: action.id, searchOpen: false };
    case 'CLOSE_CHARACTER':
      return state.selectedCharacterId === null ? state : { ...state, selectedCharacterId: null };
    case 'HOVER_DOMAIN':
      if (state.hoveredDomainId === action.id) return state;
      return { ...state, hoveredDomainId: action.id };
    case 'SET_PHASE':
      return { ...state, timelinePhase: action.phase };
    case 'TOGGLE_PLAY_TIMELINE':
      return { ...state, isPlayingTimeline: !state.isPlayingTimeline };
    case 'SET_PLAY_TIMELINE':
      return { ...state, isPlayingTimeline: action.playing };
    case 'TOGGLE_FACTION': {
      const exists = state.activeFactions.includes(action.id);
      return {
        ...state,
        activeFactions: exists
          ? state.activeFactions.filter((id) => id !== action.id)
          : [...state.activeFactions, action.id],
      };
    }
    case 'CLEAR_FACTIONS':
      return state.activeFactions.length === 0 ? state : { ...state, activeFactions: [] };
    case 'TOGGLE_LAYER':
      switch (action.layer) {
        case 'arcs':
          return { ...state, showArcs: !state.showArcs };
        case 'labels':
          return { ...state, showLabels: !state.showLabels };
        case 'rings':
          return { ...state, showRings: !state.showRings };
        case 'shield':
          return { ...state, showShield: !state.showShield };
      }
      return state;
    case 'SET_SEARCH_OPEN':
      return { ...state, searchOpen: action.open };
    case 'SET_ACTIVE_MODAL':
      return { ...state, activeModal: action.modal };
    case 'TOGGLE_AUDIO':
      return { ...state, audioEnabled: !state.audioEnabled };
    case 'SET_AUDIO':
      return { ...state, audioEnabled: action.enabled };
    case 'COMPLETE_INTRO':
      return state.introComplete ? state : { ...state, introComplete: true };
    case 'FLY_TO':
      return {
        ...state,
        selectedDomainId: action.domainId,
        selectedCharacterId: null,
        searchOpen: false,
        activeModal: null,
        flyToTarget: {
          domainId: action.domainId,
          nonce: (state.flyToTarget?.nonce ?? 0) + 1,
        },
      };
    case 'TOGGLE_READ_ID': {
      const exists = state.readIds.includes(action.id);
      return {
        ...state,
        readIds: exists ? state.readIds.filter((id) => id !== action.id) : [...state.readIds, action.id],
      };
    }
    case 'RESET_CAMERA':
      return {
        ...state,
        cameraResetNonce: state.cameraResetNonce + 1,
        selectedDomainId: null,
        selectedCharacterId: null,
      };
  }
}

export interface AtlasStoreValue extends AtlasState {
  selectDomain: (id: string | null) => void;
  openCharacter: (id: string) => void;
  closeCharacter: () => void;
  hoverDomain: (id: string | null) => void;
  setTimelinePhase: (phase: TimelinePhaseId) => void;
  togglePlayTimeline: () => void;
  setPlayTimeline: (playing: boolean) => void;
  toggleFaction: (id: FactionId) => void;
  clearFactions: () => void;
  toggleLayer: (layer: 'arcs' | 'labels' | 'rings' | 'shield') => void;
  setSearchOpen: (open: boolean) => void;
  setActiveModal: (modal: AtlasModalId | null) => void;
  toggleAudio: () => void;
  setAudio: (enabled: boolean) => void;
  completeIntro: () => void;
  flyTo: (domainId: string) => void;
  toggleReadId: (id: string) => void;
  resetCamera: () => void;
}

const AtlasContext = createContext<AtlasStoreValue | null>(null);

export function AtlasProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(atlasReducer, undefined, createInitialState);

  useEffect(() => {
    saveReadIds(state.readIds);
  }, [state.readIds]);

  const selectDomain = useCallback((id: string | null) => dispatch({ type: 'SELECT_DOMAIN', id }), []);
  const openCharacter = useCallback((id: string) => dispatch({ type: 'OPEN_CHARACTER', id }), []);
  const closeCharacter = useCallback(() => dispatch({ type: 'CLOSE_CHARACTER' }), []);
  const hoverDomain = useCallback((id: string | null) => dispatch({ type: 'HOVER_DOMAIN', id }), []);
  const setTimelinePhase = useCallback((phase: TimelinePhaseId) => dispatch({ type: 'SET_PHASE', phase }), []);
  const togglePlayTimeline = useCallback(() => dispatch({ type: 'TOGGLE_PLAY_TIMELINE' }), []);
  const setPlayTimeline = useCallback((playing: boolean) => dispatch({ type: 'SET_PLAY_TIMELINE', playing }), []);
  const toggleFaction = useCallback((id: FactionId) => dispatch({ type: 'TOGGLE_FACTION', id }), []);
  const clearFactions = useCallback(() => dispatch({ type: 'CLEAR_FACTIONS' }), []);
  const toggleLayer = useCallback(
    (layer: 'arcs' | 'labels' | 'rings' | 'shield') => dispatch({ type: 'TOGGLE_LAYER', layer }),
    [],
  );
  const setSearchOpen = useCallback((open: boolean) => dispatch({ type: 'SET_SEARCH_OPEN', open }), []);
  const setActiveModal = useCallback((modal: AtlasModalId | null) => dispatch({ type: 'SET_ACTIVE_MODAL', modal }), []);
  const toggleAudio = useCallback(() => dispatch({ type: 'TOGGLE_AUDIO' }), []);
  const setAudio = useCallback((enabled: boolean) => dispatch({ type: 'SET_AUDIO', enabled }), []);
  const completeIntro = useCallback(() => dispatch({ type: 'COMPLETE_INTRO' }), []);
  const flyTo = useCallback((domainId: string) => dispatch({ type: 'FLY_TO', domainId }), []);
  const toggleReadId = useCallback((id: string) => dispatch({ type: 'TOGGLE_READ_ID', id }), []);
  const resetCamera = useCallback(() => dispatch({ type: 'RESET_CAMERA' }), []);

  const value = useMemo<AtlasStoreValue>(
    () => ({
      ...state,
      selectDomain,
      openCharacter,
      closeCharacter,
      hoverDomain,
      setTimelinePhase,
      togglePlayTimeline,
      setPlayTimeline,
      toggleFaction,
      clearFactions,
      toggleLayer,
      setSearchOpen,
      setActiveModal,
      toggleAudio,
      setAudio,
      completeIntro,
      flyTo,
      toggleReadId,
      resetCamera,
    }),
    [
      state,
      selectDomain,
      openCharacter,
      closeCharacter,
      hoverDomain,
      setTimelinePhase,
      togglePlayTimeline,
      setPlayTimeline,
      toggleFaction,
      clearFactions,
      toggleLayer,
      setSearchOpen,
      setActiveModal,
      toggleAudio,
      setAudio,
      completeIntro,
      flyTo,
      toggleReadId,
      resetCamera,
    ],
  );

  return createElement(AtlasContext.Provider, { value }, children);
}

export function useAtlasStore(): AtlasStoreValue {
  const ctx = useContext(AtlasContext);
  if (!ctx) {
    throw new Error('useAtlasStore must be used inside <AtlasProvider>');
  }
  return ctx;
}
