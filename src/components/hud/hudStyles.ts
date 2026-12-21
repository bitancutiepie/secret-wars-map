import type { CSSProperties } from 'react';
import type { DomainCategory, FactionId, TagConfidence } from '../../types/atlas';

export const HUD_COLORS = {
  obsidian: '#05070a',
  panel: 'rgba(11, 15, 20, 0.86)',
  panelElevated: 'rgba(14, 19, 26, 0.94)',
  panelDeep: 'rgba(7, 10, 14, 0.92)',
  gold: '#c9a45c',
  goldBright: '#e6c887',
  goldBorder: 'rgba(201, 164, 92, 0.28)',
  goldBorderStrong: 'rgba(230, 200, 135, 0.52)',
  emerald: '#22c58b',
  emeraldDeep: '#1f9d6d',
  emeraldBright: '#4ade9c',
  emeraldBorder: 'rgba(34, 197, 139, 0.42)',
  crimson: '#d9534f',
  amber: '#e8a849',
  ivory: '#f3ede0',
  bronzeMuted: '#bfb49d',
  slateMuted: '#aeb6c2',
} as const;

export const FONT_DISPLAY: CSSProperties = {
  fontFamily: "'Cinzel', 'Cormorant Garamond', Georgia, serif",
};

export const FONT_EDITORIAL: CSSProperties = {
  fontFamily: "'Cormorant Garamond', Georgia, serif",
};

export const FONT_UI: CSSProperties = {
  fontFamily: "'Source Sans 3', system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
};

export const FONT_MONO: CSSProperties = {
  fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
};

export const GLASS_PANEL_STYLE: CSSProperties = {
  backgroundColor: HUD_COLORS.panel,
  borderColor: HUD_COLORS.goldBorder,
  boxShadow:
    '0 18px 48px -12px rgba(0, 0, 0, 0.78), inset 0 1px 0 rgba(230, 200, 135, 0.14)',
  backdropFilter: 'blur(14px)',
  WebkitBackdropFilter: 'blur(14px)',
};

export const GLASS_MODAL_STYLE: CSSProperties = {
  backgroundColor: 'rgba(10, 13, 18, 0.95)',
  borderColor: 'rgba(201, 164, 92, 0.36)',
  boxShadow:
    '0 28px 80px -16px rgba(0, 0, 0, 0.92), 0 0 0 1px rgba(201, 164, 92, 0.12), inset 0 1px 0 rgba(230, 200, 135, 0.18)',
  backdropFilter: 'blur(20px)',
  WebkitBackdropFilter: 'blur(20px)',
};

export const CATEGORY_LABELS: Record<DomainCategory, string> = {
  capital: 'Sovereign Seat',
  core: 'Core Realm',
  northern: 'Northern March',
  eastern: 'Eastern Dominion',
  western: 'Western Frontier',
  'southern-danger': 'Southern Deadzone',
  fringe: 'Outer Fringe',
  orbital: 'Orbital Landmark',
};

export const CONFIDENCE_META: Record<
  TagConfidence,
  { label: string; shortLabel: string; description: string }
> = {
  'verified-mcu': {
    label: 'Verified MCU',
    shortLabel: 'VERIFIED MCU',
    description: 'Confirmed publicly in official Marvel Studios announcements or December 2026 Avengers: Doomsday release coverage.',
  },
  'comic-canon': {
    label: 'Comic Canon',
    shortLabel: 'COMIC CANON',
    description: 'Directly grounded in published Marvel Comics 2015 Secret Wars continuity (or 1984 origin lore).',
  },
  theory: {
    label: 'Theory / Speculation',
    shortLabel: 'SECRET WARS THEORY',
    description: 'Informed editorial extrapolation connecting Doomsday setup to potential MCU Secret Wars adaptations. Not confirmed canon.',
  },
};

export const FACTION_FALLBACK_COLORS: Record<FactionId, string> = {
  'doom-court': '#22c58b',
  'thor-corps': '#e6c887',
  'life-raft': '#5fa8d3',
  cabal: '#d9534f',
  rebels: '#e88b49',
  'avengers-legacy': '#c9a45c',
  'x-men': '#d4b44a',
  'spider-totems': '#cc5a71',
  cosmic: '#7ab8c9',
  extinction: '#a3b18a',
};

export function formatMapIndex(mapNumber: number, category: DomainCategory): string {
  if (category === 'orbital' || mapNumber <= 0) {
    return 'ORBITAL LANDMARK';
  }
  return `DOMAIN ${String(mapNumber).padStart(2, '0')}`;
}

export function formatCoordinates(lat: number, lon: number): string {
  const latStr = `${Math.abs(lat).toFixed(1)}°${lat >= 0 ? 'N' : 'S'}`;
  const lonStr = `${Math.abs(lon).toFixed(1)}°${lon >= 0 ? 'E' : 'W'}`;
  return `${latStr} · ${lonStr}`;
}
