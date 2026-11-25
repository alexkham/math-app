import React from 'react';

/**
 * Inline stroke icons for the site search UI. All use currentColor.
 * Props: size (px, default 18), style, className.
 */

function box(size, style) {
  return { width: size, height: size, flexShrink: 0, display: 'block', ...style };
}

export function SparkIcon({ size = 18, style = {}, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className} style={box(size, style)}>
      <path fill="currentColor" d="M12 2l2.2 6.6L21 11l-6.8 2.4L12 20l-2.2-6.6L3 11l6.8-2.4z" />
    </svg>
  );
}

export function SearchIcon({ size = 18, style = {}, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className} style={box(size, style)}
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </svg>
  );
}

export function CloseIcon({ size = 18, style = {}, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className} style={box(size, style)}
      fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function ArrowIcon({ size = 18, style = {}, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className} style={box(size, style)}
      fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ToolIcon({ size = 18, style = {}, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className} style={box(size, style)}
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12" />
      <circle cx="16" cy="6" r="2" />
      <circle cx="10" cy="12" r="2" />
      <circle cx="18" cy="18" r="2" />
    </svg>
  );
}

export function DefinitionIcon({ size = 18, style = {}, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className} style={box(size, style)}
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z" />
      <path d="M4 21V5" />
      <path d="M9 8h6" />
    </svg>
  );
}

export function SectionIcon({ size = 18, style = {}, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className} style={box(size, style)}
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M9 4L7 20M17 4l-2 16M4 9h16M3 15h16" />
    </svg>
  );
}

export function PageIcon({ size = 18, style = {}, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className} style={box(size, style)}
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 3H6v18h12V7z" />
      <path d="M14 3v4h4" />
    </svg>
  );
}

/* Ask AI mode (2026-10-05) */

export function SendIcon({ size = 18, style = {}, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className} style={box(size, style)}
      fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  );
}

export function StopIcon({ size = 18, style = {}, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className} style={box(size, style)}>
      <rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor" />
    </svg>
  );
}

export function PlusIcon({ size = 18, style = {}, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className} style={box(size, style)}
      fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function CopyIcon({ size = 18, style = {}, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className} style={box(size, style)}
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V6a2 2 0 012-2h9" />
    </svg>
  );
}

export function ThumbUpIcon({ size = 18, style = {}, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className} style={box(size, style)}
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 11v9H4v-9zM7 11l4-8a2 2 0 012 2v4h6a2 2 0 012 2.3l-1.3 7A2 2 0 0117.7 20H7" />
    </svg>
  );
}

export function ThumbDownIcon({ size = 18, style = {}, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className} style={box(size, style)}
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 13V4h3v9zM17 13l-4 8a2 2 0 01-2-2v-4H5a2 2 0 01-2-2.3l1.3-7A2 2 0 016.3 4H17" />
    </svg>
  );
}

export const KIND_ICONS = {
  tool: ToolIcon,
  definition: DefinitionIcon,
  section: SectionIcon,
  page: PageIcon,
};

/** Icon for a result kind; falls back to the page icon for unknown kinds. */
export function KindIcon({ kind = 'page', size = 18, style = {}, className = '' }) {
  const Icon = KIND_ICONS[kind] || PageIcon;
  return <Icon size={size} style={style} className={className} />;
}

// ---------- learning paths ----------

function strokeIcon(children, size, style, className, strokeWidth = 2) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className} style={box(size, style)}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

/** Two dots joined by an S-curve: the learning path mark. */
export function RouteIcon({ size = 18, style = {}, className = '' }) {
  return strokeIcon(<><circle cx="6" cy="19" r="2.2" /><circle cx="18" cy="5" r="2.2" /><path d="M8.2 19H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h6.8" /></>, size, style, className);
}

/** Turn-back arrow: back to your place on the path. */
export function ReturnIcon({ size = 18, style = {}, className = '' }) {
  return strokeIcon(<><path d="M9 14 4 9l5-5" /><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" /></>, size, style, className);
}

export function CheckIcon({ size = 18, style = {}, className = '' }) {
  return strokeIcon(<path d="m5 12.5 4.2 4.2L19 7" />, size, style, className, 3);
}

const CHEVRON_PATHS = { left: 'm15 18-6-6 6-6', right: 'm9 18 6-6-6-6', up: 'm18 15-6-6-6 6', down: 'm6 9 6 6 6-6' };

/** direction: 'left' | 'right' | 'up' | 'down' */
export function ChevronIcon({ direction = 'right', size = 18, style = {}, className = '' }) {
  return strokeIcon(<path d={CHEVRON_PATHS[direction] || CHEVRON_PATHS.right} />, size, style, className);
}

/** Double chevron. direction 'right' = collapse the guide, 'left' = expand it. */
export function DoubleChevronIcon({ direction = 'right', size = 18, style = {}, className = '' }) {
  const d = direction === 'left' ? 'M11 6l-6 6 6 6M19 6l-6 6 6 6' : 'M13 6l6 6-6 6M5 6l6 6-6 6';
  return strokeIcon(<path d={d} />, size, style, className);
}

export function EyeIcon({ size = 18, style = {}, className = '' }) {
  return strokeIcon(<><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>, size, style, className);
}

export function CompassIcon({ size = 18, style = {}, className = '' }) {
  return strokeIcon(<><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5z" /></>, size, style, className);
}

export function HistoryIcon({ size = 18, style = {}, className = '' }) {
  return strokeIcon(<><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l3 2" /></>, size, style, className);
}
