import React from 'react';
import {
  Search,
  GitCompareArrows,
  Users,
  BookMarked,
  ScrollText,
  Volume2,
  VolumeX,
  RotateCcw,
  HelpCircle,
} from 'lucide-react';
import { DoomSealSvg } from './RoyalCrests';
import {
  FONT_DISPLAY,
  FONT_EDITORIAL,
  FONT_MONO,
  FONT_UI,
  GLASS_PANEL_STYLE,
  HUD_COLORS,
} from './hudStyles';

export type AtlasModalType =
  | 'mcu-bridge'
  | 'characters'
  | 'reading-order'
  | 'origin-1984'
  | 'legend';

export interface TopNavBarProps {
  onOpenSearch: () => void;
  onOpenModal: (m: AtlasModalType) => void;
  activeModal: string | null;
  audioEnabled: boolean;
  onToggleAudio: () => void;
  onResetCamera: () => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({
  onOpenSearch,
  onOpenModal,
  activeModal,
  audioEnabled,
  onToggleAudio,
  onResetCamera,
}) => {
  const navBtnClass = (isActive: boolean) =>
    `inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 border text-[11px] font-medium tracking-[0.04em] transition-all cursor-pointer whitespace-nowrap ${
      isActive
        ? 'text-[#f3ede0]'
        : 'text-[#d4cab5] hover:text-[#f3ede0] hover:border-[rgba(230,200,135,0.48)]'
    }`;

  const navBtnStyle = (isActive: boolean): React.CSSProperties => ({
    ...FONT_UI,
    borderColor: isActive ? HUD_COLORS.emeraldBorder : 'rgba(201, 164, 92, 0.2)',
    backgroundColor: isActive ? 'rgba(31, 157, 109, 0.22)' : 'rgba(11, 15, 20, 0.55)',
  });

  return (
    <header className="pointer-events-none fixed top-0 left-0 right-0 z-30 flex items-start justify-between gap-2 px-3 pt-3 sm:px-5 sm:pt-4">
      {/* Left Sovereign Brand Lockup */}
      <button
        type="button"
        onClick={onResetCamera}
        title="Return to Battleworld overview"
        className="pointer-events-auto group flex items-center gap-2.5 border px-2.5 py-1.5 sm:px-3.5 sm:py-2 transition-colors hover:border-[rgba(230,200,135,0.46)] cursor-pointer shrink-0"
        style={GLASS_PANEL_STYLE}
      >
        <DoomSealSvg size={30} className="sm:w-[34px] sm:h-[34px] transition-transform duration-300 group-hover:scale-105" />
        <div className="flex flex-col text-left leading-none">
          <span
            className="text-[12px] sm:text-[14px] font-semibold uppercase tracking-[0.2em] text-[#f3ede0]"
            style={FONT_DISPLAY}
          >
            Secret Wars
          </span>
          <span
            className="hidden sm:block text-[12px] italic tracking-[0.06em] mt-0.5"
            style={{ ...FONT_EDITORIAL, color: '#e6c887' }}
          >
            Royal Atlas of Battleworld
          </span>
        </div>
      </button>

      {/* Right Navigation Strip */}
      <nav
        aria-label="Royal Atlas tools"
        className="atlas-scroll pointer-events-auto flex items-center gap-1 sm:gap-1.5 border p-1 sm:p-1.5 max-w-[calc(100vw-170px)] sm:max-w-none overflow-x-auto"
        style={GLASS_PANEL_STYLE}
      >
        <button
          type="button"
          onClick={onOpenSearch}
          title="Search domains, characters, actors (⌘K / Ctrl+K)"
          className={navBtnClass(false)}
          style={{
            ...FONT_UI,
            borderColor: 'rgba(201, 164, 92, 0.28)',
            backgroundColor: 'rgba(18, 24, 32, 0.72)',
          }}
        >
          <Search className="w-3.5 h-3.5 text-[#e6c887] shrink-0" strokeWidth={1.85} />
          <span className="hidden md:inline">Search</span>
          <kbd
            className="hidden lg:inline-flex items-center px-1 py-0.5 text-[10px] border leading-none"
            style={{
              ...FONT_MONO,
              color: '#b8ae99',
              borderColor: 'rgba(201, 164, 92, 0.25)',
              backgroundColor: 'rgba(5, 7, 10, 0.55)',
            }}
          >
            ⌘K
          </kbd>
        </button>

        <span className="hidden sm:block h-4 w-px bg-[rgba(201,164,92,0.22)] mx-0.5" aria-hidden="true" />

        <button
          type="button"
          onClick={() => onOpenModal('mcu-bridge')}
          title="Avengers: Doomsday to Secret Wars MCU Bridge"
          aria-pressed={activeModal === 'mcu-bridge'}
          className={navBtnClass(activeModal === 'mcu-bridge')}
          style={navBtnStyle(activeModal === 'mcu-bridge')}
        >
          <GitCompareArrows className="w-3.5 h-3.5 text-[#38d399] shrink-0" strokeWidth={1.8} />
          <span className="hidden sm:inline">MCU Bridge</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenModal('characters')}
          title="Battleworld Characters Directory (62 figures)"
          aria-pressed={activeModal === 'characters'}
          className={navBtnClass(activeModal === 'characters')}
          style={navBtnStyle(activeModal === 'characters')}
        >
          <Users className="w-3.5 h-3.5 text-[#e6c887] shrink-0" strokeWidth={1.8} />
          <span className="hidden md:inline">Characters</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenModal('reading-order')}
          title="Hickman Secret Wars Reading Order"
          aria-pressed={activeModal === 'reading-order'}
          className={navBtnClass(activeModal === 'reading-order')}
          style={navBtnStyle(activeModal === 'reading-order')}
        >
          <BookMarked className="w-3.5 h-3.5 text-[#e6c887] shrink-0" strokeWidth={1.8} />
          <span className="hidden lg:inline">Reading Order</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenModal('origin-1984')}
          title="1984 Secret Wars Origin Codex"
          aria-pressed={activeModal === 'origin-1984'}
          className={navBtnClass(activeModal === 'origin-1984')}
          style={navBtnStyle(activeModal === 'origin-1984')}
        >
          <ScrollText className="w-3.5 h-3.5 text-[#e6c887] shrink-0" strokeWidth={1.8} />
          <span className="hidden xl:inline">1984 Origin</span>
        </button>

        <span className="hidden sm:block h-4 w-px bg-[rgba(201,164,92,0.22)] mx-0.5" aria-hidden="true" />

        <button
          type="button"
          onClick={onToggleAudio}
          title={audioEnabled ? 'Mute soundscape' : 'Enable ambient soundscape (muted by default)'}
          aria-pressed={audioEnabled}
          aria-label={audioEnabled ? 'Mute ambient audio' : 'Unmute ambient audio'}
          className={navBtnClass(audioEnabled)}
          style={{
            ...FONT_UI,
            borderColor: audioEnabled ? HUD_COLORS.emeraldBorder : 'rgba(201, 164, 92, 0.2)',
            backgroundColor: audioEnabled ? 'rgba(31, 157, 109, 0.2)' : 'rgba(11, 15, 20, 0.55)',
          }}
        >
          {audioEnabled ? (
            <Volume2 className="w-3.5 h-3.5 text-[#38d399] shrink-0" strokeWidth={1.85} />
          ) : (
            <VolumeX className="w-3.5 h-3.5 text-[#9ca3af] shrink-0" strokeWidth={1.85} />
          )}
          <span className="hidden xl:inline text-[10px] uppercase tracking-[0.12em]" style={FONT_MONO}>
            {audioEnabled ? 'Audio On' : 'Muted'}
          </span>
        </button>

        <button
          type="button"
          onClick={onResetCamera}
          title="Reset globe camera view"
          aria-label="Reset camera view"
          className={navBtnClass(false)}
          style={navBtnStyle(false)}
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#b8ae99] shrink-0" strokeWidth={1.8} />
          <span className="hidden xl:inline">Reset</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenModal('legend')}
          title="Atlas legend & controls"
          aria-label="Open atlas legend"
          aria-pressed={activeModal === 'legend'}
          className={navBtnClass(activeModal === 'legend')}
          style={navBtnStyle(activeModal === 'legend')}
        >
          <HelpCircle className="w-3.5 h-3.5 text-[#b8ae99] shrink-0" strokeWidth={1.8} />
          <span className="hidden lg:inline">Legend</span>
        </button>
      </nav>
    </header>
  );
};
