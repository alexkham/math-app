'use client';
import React from 'react';
import { processContent } from '@/app/utils/contentProcessor';
import { TOKENS } from '../site-search/searchConfig';
import { RouteIcon } from '../site-search/searchIcons';

/**
 * PathUi: small shared pieces of the learning paths UI. See PathUiDocs.md.
 *
 *   buttonStyle(variant, size)   inline style of a text button: 'primary' | 'ghost' | 'quiet', 'md' | 'sm'
 *   iconButtonStyle(accent)      inline style of a 34px square icon button
 *   linkButtonStyle()            inline style of a text-only button
 *   ProgressRing                 round progress indicator with a label in the middle
 *   MathText                     text from path data, with $…$ rendered
 *   Kicker                       small uppercase label with the route icon
 *   PATH_BUTTON_CSS              hover, focus and reduced-motion rules for the classes below
 *
 * Classes (put on the element next to the inline style):
 *   lmc-path-btn-primary, lmc-path-btn-ghost, lmc-path-btn-quiet, lmc-path-icon-btn, lmc-path-link, lmc-path-row,
 *   lmc-path-option
 */

export function buttonStyle(variant = 'primary', size = 'md') {
  const small = size === 'sm';
  const base = {
    height: small ? 34 : 40,
    padding: small ? '0 12px' : '0 16px',
    borderRadius: small ? 9 : 10,
    fontSize: small ? 13 : 14,
    fontWeight: 600,
    fontFamily: 'inherit',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    cursor: 'pointer',
    textDecoration: 'none',
    lineHeight: 1.2,
    boxSizing: 'border-box',
  };
  if (variant === 'ghost') return { ...base, background: TOKENS.white, color: TOKENS.brand, border: `1px solid ${TOKENS.brandLine}` };
  if (variant === 'quiet') return { ...base, background: TOKENS.white, color: TOKENS.slate, border: `1px solid ${TOKENS.line}` };
  return { ...base, background: TOKENS.brand, color: TOKENS.white, border: '1px solid transparent' };
}

export function iconButtonStyle(accent = false) {
  return {
    width: 34,
    height: 34,
    borderRadius: 9,
    border: `1px solid ${accent ? TOKENS.brand : TOKENS.line}`,
    background: TOKENS.white,
    color: accent ? TOKENS.brand : TOKENS.slate,
    display: 'grid',
    placeItems: 'center',
    padding: 0,
    flex: 'none',
    cursor: 'pointer',
  };
}

export function linkButtonStyle() {
  return {
    background: 'none',
    border: 0,
    padding: 0,
    color: TOKENS.brand,
    fontSize: 13,
    fontWeight: 600,
    fontFamily: 'inherit',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 5,
    cursor: 'pointer',
    textDecoration: 'none',
  };
}

export const PATH_BUTTON_CSS = `
.lmc-path-btn-primary:hover { background: ${TOKENS.brandHover} !important; }
.lmc-path-btn-ghost:hover { background: ${TOKENS.brandTint} !important; }
.lmc-path-btn-quiet:hover { color: ${TOKENS.ink} !important; border-color: ${TOKENS.dim} !important; }
.lmc-path-icon-btn:hover { color: ${TOKENS.brand} !important; border-color: ${TOKENS.brandLine} !important; }
.lmc-path-link:hover { text-decoration: underline !important; }
.lmc-path-row:hover { background: ${TOKENS.surface} !important; }
.lmc-path-option:hover:not(:disabled) { border-color: ${TOKENS.brand} !important; }
.lmc-path-option:focus-visible { outline: 2px solid ${TOKENS.brand} !important; outline-offset: 2px; }
.lmc-path-btn-primary:focus-visible, .lmc-path-btn-ghost:focus-visible, .lmc-path-btn-quiet:focus-visible,
.lmc-path-icon-btn:focus-visible, .lmc-path-link:focus-visible, .lmc-path-row:focus-visible, .lmc-path-focus:focus-visible {
  outline: 2px solid ${TOKENS.brand} !important; outline-offset: 2px;
}
.lmc-path-btn-primary:disabled, .lmc-path-btn-quiet:disabled { opacity: 0.4; cursor: default !important; }
`;

export function ProgressRing({ size = 48, fraction = 0, strokeWidth = 4, label = '', labelSize = 12 }) {
  const safe = Math.max(0, Math.min(1, Number(fraction) || 0));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;
  return (
    <span style={{ position: 'relative', width: size, height: size, display: 'block', flex: 'none' }}>
      <svg width={size} height={size} aria-hidden="true" focusable="false" style={{ display: 'block' }}>
        <circle cx={center} cy={center} r={radius} fill="none" stroke={TOKENS.highlight} strokeWidth={strokeWidth} />
        <circle cx={center} cy={center} r={radius} fill="none" stroke={TOKENS.brand} strokeWidth={strokeWidth}
          strokeLinecap="round" strokeDasharray={`${circumference * safe} ${circumference}`}
          transform={`rotate(-90 ${center} ${center})`} />
      </svg>
      {label ? (
        <span style={{
          position: 'absolute', inset: 0, display: 'grid', placeItems: 'center',
          fontSize: labelSize, fontWeight: 800, color: TOKENS.brand, lineHeight: 1,
        }}>{label}</span>
      ) : null}
    </span>
  );
}

export function MathText({ text = '' }) {
  if (!text) return null;
  if (String(text).indexOf('$') === -1) return <>{text}</>;
  return <>{processContent(text)}</>;
}

export function Kicker({ children, gray = false, icon = true, style = {} }) {
  return (
    <div style={{
      fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase',
      color: gray ? TOKENS.muted : TOKENS.brand, display: 'flex', alignItems: 'center', gap: 6, ...style,
    }}>
      {icon ? <RouteIcon size={12} /> : null}
      {children}
    </div>
  );
}
