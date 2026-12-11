// parts.jsx
// Small pieces both widgets use.
//
//   has(node)                   true when a prop has content ('' / null / [] count as empty)
//   rich(node)                  string → processContent (math, links, bold); elements pass through
//   resolveLinks(links, media)  { watch, deeper, compute, related } → a flat list for <Links>
//   <Links links variant />     the ecosystem links: cards | list | stripes | pills | dark

import React from 'react';
import { processContent } from '@/app/utils/contentProcessor';
import { SITE_COLORS } from './widgetStyles';
import { FACT_COLORS } from '@/app/utils/factBlocks.mjs';
import { hostOf, shareUrl } from './mediaUtils';

export const has = (node) => {
  if (node === null || node === undefined || node === false) return false;
  if (typeof node === 'string') return node.trim().length > 0;
  if (Array.isArray(node)) return node.length > 0;
  return true;
};

export const rich = (node) => {
  if (!has(node)) return null;
  return typeof node === 'string' ? processContent(node) : node;
};

/* ───────────── ecosystem links ───────────── */

const SITES = [
  { key: 'watch', kicker: 'Watch', icon: '▶' },
  { key: 'deeper', kicker: 'Go deeper', icon: '◆' },
  { key: 'compute', kicker: 'Compute', icon: '■' },
];

const watchLabel = (m) => {
  if (!m) return 'Watch on YouTube';
  const d = m.duration ? `${m.duration} ` : '';
  return m.shape === 'tall' ? `Watch the ${d}Short` : `Watch the ${d}video`;
};

// links: { watch, deeper, compute, related }
//   watch / deeper / compute: { url, label, sub } or a url
//   related: [{ url, label, sub, icon, kicker }] more links (a fact, another lesson…), in the site blue
// options.watchDefault: when true and the media is a YouTube video, Watch links to it (default true)
export const resolveLinks = (links = {}, media = null, { watchDefault = true, watchText = null } = {}) => {
  const list = SITES
    .map((site) => {
      let item = links ? links[site.key] : null;
      if (typeof item === 'string') item = { url: item };
      if (!item && site.key === 'watch' && watchDefault && media && media.type === 'youtube') item = { url: shareUrl(media) };
      if (!item || !item.url) return null;
      const isYouTube = site.key === 'watch' && /youtu\.?be/i.test(item.url);
      const defaultLabel = site.key === 'watch'
        ? (watchText || watchLabel(media && media.type === 'youtube' ? media : null))
        : site.kicker;
      return {
        key: site.key,
        url: item.url,
        label: item.label || defaultLabel,
        sub: item.sub || (isYouTube ? 'YouTube · LearnMathClass' : hostOf(item.url)),
        kicker: site.kicker,
        icon: site.icon,
        color: SITE_COLORS[site.key],
      };
    })
    .filter(Boolean);

  const related = links && Array.isArray(links.related) ? links.related : [];
  related.forEach((r, i) => {
    if (!r || !r.url || !has(r.label)) return;
    list.push({
      key: `related-${i}`,
      url: r.url,
      label: r.label,
      sub: r.sub || hostOf(r.url),
      kicker: r.kicker || 'Related',
      icon: r.icon || '!',
      color: r.color || FACT_COLORS.main,
    });
  });
  return list;
};

export const Links = ({ links = [], variant = 'cards' }) => {
  if (!links.length) return null;
  return (
    <nav className={`fw-links fw-links--${variant}`} aria-label="More on this">
      {links.map((l) => {
        const ext = /^https?:\/\//i.test(l.url) ? { target: '_blank', rel: 'noopener' } : {};
        const style = { '--fw-site': l.color };
        if (variant === 'pills' || variant === 'dark') {
          return (
            <a key={l.key} href={l.url} style={style} {...ext}>
              <span className="fw-lk-ic">{l.icon}</span>
              {rich(l.label)}
            </a>
          );
        }
        if (variant === 'list') {
          return (
            <a key={l.key} href={l.url} style={style} {...ext}>
              <span className="fw-lk-ic">{l.icon}</span>
              <span>
                <span className="fw-lk-t">{rich(l.label)}</span>
                {l.sub && <span className="fw-lk-d">{l.sub}</span>}
              </span>
            </a>
          );
        }
        return (
          <a key={l.key} href={l.url} style={style} {...ext}>
            <span className="fw-lk-k">{variant === 'cards' ? `${l.icon} ${l.kicker}` : l.kicker}</span>
            <span className="fw-lk-t">{rich(l.label)}</span>
            {l.sub && <span className="fw-lk-d">{l.sub}</span>}
          </a>
        );
      })}
    </nav>
  );
};
