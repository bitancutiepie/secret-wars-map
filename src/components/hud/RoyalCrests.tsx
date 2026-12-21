import React from 'react';
import { ShieldCheck, BookOpen, Sparkles } from 'lucide-react';
import type { DomainCategory, FactionId, TagConfidence } from '../../types/atlas';
import { CONFIDENCE_META, FONT_MONO } from './hudStyles';

export type CornerPosition = 'tl' | 'tr' | 'bl' | 'br';

export interface CornerFiligreeProps {
  position: CornerPosition;
  size?: number;
  color?: string;
  className?: string;
}

const CORNER_ROTATIONS: Record<CornerPosition, string> = {
  tl: 'rotate(0 12 12)',
  tr: 'rotate(90 12 12)',
  br: 'rotate(180 12 12)',
  bl: 'rotate(270 12 12)',
};

export const CornerFiligree: React.FC<CornerFiligreeProps> = ({
  position,
  size = 18,
  color = 'rgba(201, 164, 92, 0.55)',
  className = '',
}) => {
  const posClass =
    position === 'tl'
      ? 'top-0 left-0'
      : position === 'tr'
        ? 'top-0 right-0'
        : position === 'bl'
          ? 'bottom-0 left-0'
          : 'bottom-0 right-0';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute ${posClass} ${className}`}
    >
      <g transform={CORNER_ROTATIONS[position]}>
        <path d="M1 14V2.5C1 1.67 1.67 1 2.5 1H14" stroke={color} strokeWidth="1.15" />
        <path d="M4.5 9.5V4.5H9.5" stroke={color} strokeWidth="0.7" strokeOpacity="0.65" />
        <rect x="3.5" y="3.5" width="2" height="2" transform="rotate(45 4.5 4.5)" fill={color} />
      </g>
    </svg>
  );
};

export const CornerFiligreeSet: React.FC<{ size?: number; color?: string }> = ({
  size = 16,
  color,
}) => (
  <>
    <CornerFiligree position="tl" size={size} color={color} />
    <CornerFiligree position="tr" size={size} color={color} />
    <CornerFiligree position="bl" size={size} color={color} />
    <CornerFiligree position="br" size={size} color={color} />
  </>
);

export interface CompassDividerProps {
  className?: string;
  color?: string;
  accentColor?: string;
  label?: string;
}

export const CompassDivider: React.FC<CompassDividerProps> = ({
  className = '',
  color = 'rgba(201, 164, 92, 0.34)',
  accentColor = '#c9a45c',
  label,
}) => (
  <div className={`flex items-center gap-2.5 ${className}`} aria-hidden={!label}>
    <span className="h-px flex-1" style={{ background: `linear-gradient(90deg, transparent 0%, ${color} 100%)` }} />
    {label ? (
      <span
        className="text-[10px] uppercase tracking-[0.22em] whitespace-nowrap"
        style={{ ...FONT_MONO, color: '#b8ae99' }}
      >
        {label}
      </span>
    ) : (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
        <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" stroke={accentColor} strokeWidth="0.9" fill="rgba(201, 164, 92, 0.14)" />
        <circle cx="12" cy="12" r="2.2" fill={accentColor} />
        <circle cx="12" cy="12" r="6" stroke={color} strokeWidth="0.65" strokeDasharray="2 2" />
      </svg>
    )}
    <span className="h-px flex-1" style={{ background: `linear-gradient(270deg, transparent 0%, ${color} 100%)` }} />
  </div>
);

export interface DoomSealSvgProps {
  size?: number;
  className?: string;
}

export const DoomSealSvg: React.FC<DoomSealSvgProps> = ({ size = 34, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    aria-hidden="true"
    className={`shrink-0 ${className}`}
  >
    <circle cx="20" cy="20" r="18.2" stroke="#c9a45c" strokeWidth="1.2" fill="rgba(11, 15, 20, 0.9)" />
    <circle cx="20" cy="20" r="15" stroke="rgba(201, 164, 92, 0.42)" strokeWidth="0.65" strokeDasharray="2.2 2" />
    <path d="M20 4.5L22.2 8.2H17.8L20 4.5Z" fill="#e6c887" />
    <path d="M20 35.5L22.2 31.8H17.8L20 35.5Z" fill="#e6c887" />
    {/* Stylized sovereign iron crest / angled compass A-monogram */}
    <path
      d="M20 9.5L28.8 27.5H24.6L20 17.6L15.4 27.5H11.2L20 9.5Z"
      fill="rgba(201, 164, 92, 0.16)"
      stroke="#e6c887"
      strokeWidth="1.15"
      strokeLinejoin="round"
    />
    <path d="M13 22.8H27" stroke="#22c58b" strokeWidth="1.4" strokeLinecap="round" />
    <polygon points="20,18.2 22.6,22.8 20,27.4 17.4,22.8" fill="#1f9d6d" stroke="#e6c887" strokeWidth="0.7" />
    <circle cx="20" cy="22.8" r="1.2" fill="#f3ede0" />
  </svg>
);

export interface DomainCrestEmblemProps {
  id: string;
  colorHex: string;
  category?: DomainCategory;
  size?: number;
  className?: string;
}

function hashId(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export const DomainCrestEmblem: React.FC<DomainCrestEmblemProps> = ({
  id,
  colorHex,
  category = 'core',
  size = 64,
  className = '',
}) => {
  const seed = hashId(id);
  const spokeCount = category === 'capital' ? 12 : category === 'orbital' ? 8 : 6 + (seed % 3) * 2;
  const innerPoly = category === 'southern-danger' ? 3 : category === 'northern' ? 6 : 4 + (seed % 2) * 4;
  const rotation = (seed % 4) * 15;

  const polygonPoints = (sides: number, radius: number, rotDeg = 0): string => {
    const pts: string[] = [];
    for (let i = 0; i < sides; i += 1) {
      const angle = ((Math.PI * 2) / sides) * i - Math.PI / 2 + (rotDeg * Math.PI) / 180;
      pts.push(`${(50 + Math.cos(angle) * radius).toFixed(2)},${(50 + Math.sin(angle) * radius).toFixed(2)}`);
    }
    return pts.join(' ');
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="50" cy="50" r="46" stroke="rgba(201, 164, 92, 0.35)" strokeWidth="1" fill="rgba(7, 10, 14, 0.72)" />
      <circle cx="50" cy="50" r="40" stroke={colorHex} strokeOpacity="0.65" strokeWidth="1.2" strokeDasharray={category === 'southern-danger' ? '4 3' : undefined} />
      {Array.from({ length: spokeCount }).map((_, idx) => {
        const angle = ((Math.PI * 2) / spokeCount) * idx;
        const r1 = 30;
        const r2 = idx % 2 === 0 ? 44 : 36;
        return (
          <line
            key={idx}
            x1={50 + Math.cos(angle) * r1}
            y1={50 + Math.sin(angle) * r1}
            x2={50 + Math.cos(angle) * r2}
            y2={50 + Math.sin(angle) * r2}
            stroke={idx % 2 === 0 ? '#e6c887' : colorHex}
            strokeOpacity={idx % 2 === 0 ? 0.6 : 0.45}
            strokeWidth={idx % 2 === 0 ? 1.1 : 0.7}
          />
        );
      })}
      <polygon
        points={polygonPoints(innerPoly, 26, rotation)}
        fill={colorHex}
        fillOpacity="0.16"
        stroke="#e6c887"
        strokeOpacity="0.72"
        strokeWidth="1"
      />
      <polygon
        points={polygonPoints(4, 15, 0)}
        fill={colorHex}
        fillOpacity="0.34"
        stroke={colorHex}
        strokeWidth="1.2"
      />
      <circle cx="50" cy="50" r="4.5" fill="#f3ede0" fillOpacity="0.9" />
      <circle cx="50" cy="50" r="2" fill={colorHex} />
    </svg>
  );
};

export interface FactionCrestSvgProps {
  factionId: FactionId;
  color: string;
  size?: number;
  className?: string;
}

export const FactionCrestSvg: React.FC<FactionCrestSvgProps> = ({
  factionId,
  color,
  size = 18,
  className = '',
}) => {
  const renderGlyph = () => {
    switch (factionId) {
      case 'doom-court':
        return (
          <>
            <path d="M12 4.5L17.5 8V13.8C17.5 16.9 14.9 18.8 12 20C9.1 18.8 6.5 16.9 6.5 13.8V8L12 4.5Z" stroke={color} strokeWidth="1.25" fill={`${color}22`} />
            <path d="M9.5 11H14.5M10.5 14.5H13.5" stroke="#e6c887" strokeWidth="1.1" strokeLinecap="round" />
          </>
        );
      case 'thor-corps':
        return (
          <>
            <rect x="7" y="6.5" width="10" height="5.5" rx="0.8" stroke={color} strokeWidth="1.2" fill={`${color}24`} />
            <path d="M12 12V19M9.5 19H14.5" stroke="#e6c887" strokeWidth="1.2" strokeLinecap="round" />
          </>
        );
      case 'life-raft':
        return (
          <>
            <polygon points="12,4.5 18.5,12 12,19.5 5.5,12" stroke={color} strokeWidth="1.2" fill={`${color}20`} />
            <circle cx="12" cy="12" r="2.2" fill="#e6c887" />
          </>
        );
      case 'cabal':
        return (
          <>
            <path d="M6.5 17.5L17.5 6.5M6.5 6.5L17.5 17.5" stroke={color} strokeWidth="1.35" strokeLinecap="round" />
            <circle cx="12" cy="12" r="3" fill="#0b0e12" stroke="#e6c887" strokeWidth="1.1" />
          </>
        );
      case 'rebels':
        return (
          <>
            <path d="M12 4.5L14.5 10L20 12L14.5 14L12 19.5L9.5 14L4 12L9.5 10L12 4.5Z" stroke={color} strokeWidth="1.15" fill={`${color}28`} />
          </>
        );
      case 'avengers-legacy':
        return (
          <>
            <path d="M12 5L17.5 18.5H14.8L12 11.4L9.2 18.5H6.5L12 5Z" stroke={color} strokeWidth="1.15" fill={`${color}24`} strokeLinejoin="round" />
            <path d="M8.5 14.2H15.5" stroke="#e6c887" strokeWidth="1.1" strokeLinecap="round" />
          </>
        );
      case 'x-men':
        return (
          <>
            <circle cx="12" cy="12" r="6.8" stroke={color} strokeWidth="1.15" fill={`${color}18`} />
            <path d="M8 8L16 16M16 8L8 16" stroke="#e6c887" strokeWidth="1.2" strokeLinecap="round" />
          </>
        );
      case 'spider-totems':
        return (
          <>
            <polygon points="12,5 17,9 15.5,17 12,19 8.5,17 7,9" stroke={color} strokeWidth="1.15" fill={`${color}22`} />
            <path d="M12 5V19M7 9L17 17M17 9L7 17" stroke="#e6c887" strokeWidth="0.7" strokeOpacity="0.8" />
          </>
        );
      case 'cosmic':
        return (
          <>
            <circle cx="12" cy="12" r="2.6" fill={color} />
            <ellipse cx="12" cy="12" rx="8" ry="3.2" transform="rotate(-24 12 12)" stroke="#e6c887" strokeWidth="1" />
            <ellipse cx="12" cy="12" rx="8" ry="3.2" transform="rotate(24 12 12)" stroke={color} strokeWidth="1" strokeOpacity="0.85" />
          </>
        );
      case 'extinction':
      default:
        return (
          <>
            <polygon points="12,5 19,17.5 5,17.5" stroke={color} strokeWidth="1.2" fill={`${color}22`} strokeLinejoin="round" />
            <path d="M12 10V13.6" stroke="#e6c887" strokeWidth="1.2" strokeLinecap="round" />
            <circle cx="12" cy="15.7" r="0.8" fill="#e6c887" />
          </>
        );
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <circle cx="12" cy="12" r="11" fill="rgba(7, 10, 14, 0.85)" stroke="rgba(201, 164, 92, 0.28)" strokeWidth="0.8" />
      {renderGlyph()}
    </svg>
  );
};

export interface ConfidenceBadgeProps {
  confidence: TagConfidence;
  compact?: boolean;
  className?: string;
}

export const ConfidenceBadge: React.FC<ConfidenceBadgeProps> = ({
  confidence,
  compact = false,
  className = '',
}) => {
  const meta = CONFIDENCE_META[confidence];

  if (confidence === 'verified-mcu') {
    return (
      <span
        title={meta.description}
        className={`inline-flex items-center gap-1.5 px-2 py-0.5 border text-[10px] tracking-[0.12em] uppercase whitespace-nowrap ${className}`}
        style={{
          ...FONT_MONO,
          color: '#5ef0b5',
          backgroundColor: 'rgba(31, 157, 109, 0.16)',
          borderColor: 'rgba(56, 211, 153, 0.5)',
        }}
      >
        <ShieldCheck className="w-3 h-3 shrink-0" strokeWidth={2} />
        {compact ? 'MCU' : meta.shortLabel}
      </span>
    );
  }

  if (confidence === 'comic-canon') {
    return (
      <span
        title={meta.description}
        className={`inline-flex items-center gap-1.5 px-2 py-0.5 border text-[10px] tracking-[0.12em] uppercase whitespace-nowrap ${className}`}
        style={{
          ...FONT_MONO,
          color: '#efd394',
          backgroundColor: 'rgba(201, 164, 92, 0.13)',
          borderColor: 'rgba(201, 164, 92, 0.48)',
        }}
      >
        <BookOpen className="w-3 h-3 shrink-0" strokeWidth={1.85} />
        {compact ? 'CANON' : meta.shortLabel}
      </span>
    );
  }

  return (
    <span
      title={meta.description}
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 border border-dashed text-[10px] tracking-[0.12em] uppercase whitespace-nowrap ${className}`}
      style={{
        ...FONT_MONO,
        color: '#f5c776',
        backgroundColor: 'rgba(232, 168, 73, 0.11)',
        borderColor: 'rgba(232, 168, 73, 0.56)',
      }}
    >
      <Sparkles className="w-3 h-3 shrink-0" strokeWidth={1.85} />
      {compact ? 'THEORY' : meta.shortLabel}
    </span>
  );
};
