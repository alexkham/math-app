'use client';
// FactsHub.jsx
// Body of a section facts page (e.g. /linear-algebra/facts). One list, one look:
// facts written in the data file and facts placed on lesson pages are the same items.
//   data        the section facts file: { groups, categories, bridges, facts }
//   videoOnCards  how a fact's video shows on its card: 'button' (default) or 'thumbnail'.
//                 A fact can override it with videoDisplay.
//   components  components a fact may show: { Name: Component }
//               (fact.picture.component, fact.visual.component)
//
// Layout: a filter bar (search, topic chips with counts, random fact) and all cards
// in two columns. Every card is in the HTML; search and chips only hide cards.
// Topics are the groups of the data file. A group a fact uses but the file does not
// list gets a label made from its id. A fact's group is the group of its category.
// /<section>/facts#<fact id> opens that fact: filters are cleared, the card is marked.

import React, { useEffect, useMemo, useState } from 'react';
import { FACT_COLORS } from '@/app/utils/factBlocks.mjs';
import FactCard from './FactCard';
import { YOUTUBE_CHANNEL_URL } from '@/app/utils/siteLinks';
import { settleOn } from '@/app/components/page-components/learning-widgets/shared/useAnchorSettle';

const C = FACT_COLORS;

const humanise = (slug) => {
  const w = String(slug || '').replace(/-lessons$/, '').replace(/-/g, ' ');
  return w.charAt(0).toUpperCase() + w.slice(1);
};

const chipStyle = (on) => ({
  fontSize: '14px',
  fontFamily: 'Arial, sans-serif',
  padding: '5px 13px',
  borderRadius: '999px',
  cursor: 'pointer',
  border: `1px solid ${on ? C.main : C.soft}`,
  background: on ? C.main : '#ffffff',
  color: on ? '#ffffff' : C.title,
});

// Listed groups/categories first, then the ones only facts mention, in fact order.
const buildStructure = (data) => {
  const groups = [...(data.groups || [])];
  const categories = (data.categories || []).map((c) => ({ ...c }));
  const groupIds = new Set(groups.map((g) => g.id));
  const catById = Object.fromEntries(categories.map((c) => [c.id, c]));

  data.facts.forEach((f) => {
    const gid = f.group || (catById[f.category] && catById[f.category].group) || String(f.category || 'other').split('/')[0];
    if (!groupIds.has(gid)) {
      groups.push({ id: gid, label: humanise(gid) });
      groupIds.add(gid);
    }
    if (!catById[f.category]) {
      const cat = { id: f.category, group: gid, label: null, derived: true };
      categories.push(cat);
      catById[f.category] = cat;
    }
  });

  // A derived category is a lesson page: 'matrix/types' → 'Types'; the group's own page → no label.
  categories.forEach((c) => {
    if (!c.derived) return;
    const segs = String(c.id).split('/');
    c.label = segs.length > 1 ? humanise(segs[segs.length - 1]) : null;
  });

  // Order inside each group: the group's own page first, then pages A–Z.
  const gIndex = Object.fromEntries(groups.map((g, i) => [g.id, i]));
  categories.sort((a, b) => {
    const ga = gIndex[a.group] ?? 999;
    const gb = gIndex[b.group] ?? 999;
    if (ga !== gb) return ga - gb;
    if (a.id === a.group) return -1;
    if (b.id === b.group) return 1;
    return String(a.id).localeCompare(String(b.id));
  });

  // Facts in page order: group by group, lesson page by lesson page.
  const groupById = Object.fromEntries(groups.map((g) => [g.id, g]));
  const items = [];
  categories.forEach((cat) => {
    const group = groupById[cat.group] || { id: cat.group, label: humanise(cat.group) };
    data.facts.forEach((f) => {
      if (f.category !== cat.id) return;
      const sub = cat.label && cat.label !== group.label ? cat.label : null;
      items.push({ fact: f, topic: { id: group.id, label: group.label, sub } });
    });
  });

  const counts = {};
  items.forEach((it) => { counts[it.topic.id] = (counts[it.topic.id] || 0) + 1; });
  const topics = groups.filter((g) => counts[g.id]).map((g) => ({ id: g.id, label: g.label, count: counts[g.id] }));

  return { items, topics };
};

const plain = (s) => String(s || '').replace(/[$\\{}]/g, ' ').toLowerCase();

const FactsHub = ({ data, components = {}, videoOnCards = 'button' }) => {
  const [topic, setTopic] = useState('all');
  const [bridge, setBridge] = useState('all');
  const [query, setQuery] = useState('');
  const [hit, setHit] = useState('');

  const { items, topics } = useMemo(() => buildStructure(data), [data]);
  const factById = useMemo(() => Object.fromEntries(data.facts.map((f) => [f.id, f])), [data]);
  const bridgesMap = data.bridges || {};
  const usedBridges = Object.keys(bridgesMap).filter((b) => data.facts.some((f) => (f.bridges || []).includes(b)));

  // similar: a fact id on this page → { label, url: '#id' }; { label, url } stays as is.
  const withLinks = (f) => ({
    ...f,
    similar: (f.similar || [])
      .map((s) => {
        if (typeof s !== 'string') return s;
        const t = factById[s];
        return t ? { label: t.name, url: `#${t.id}` } : null;
      })
      .filter(Boolean),
  });

  const searchText = useMemo(
    () => Object.fromEntries(items.map(({ fact: f, topic: t }) => [f.id, plain([f.name, f.surprise, f.explanation, f.example, t.label, t.sub].join(' '))])),
    [items],
  );

  const q = query.trim().toLowerCase();
  const visible = ({ fact: f, topic: t }) =>
    (topic === 'all' || t.id === topic) &&
    (bridge === 'all' || (f.bridges || []).includes(bridge)) &&
    (!q || searchText[f.id].includes(q));
  const shownCount = items.filter(visible).length;

  const openFact = (id) => {
    if (!factById[id]) return;
    setTopic('all');
    setBridge('all');
    setQuery('');
    setHit(id);
    if (typeof window !== 'undefined') window.history.replaceState(null, '', `#${id}`);
  };

  const pickTopic = (id) => {
    setTopic(id);
    setHit('');
  };

  // Scroll to the opened fact after the filters are cleared.
  useEffect(() => {
    if (!hit) return;
    // Re-align while pictures and math above the card settle; stops when the reader scrolls.
    const bar = document.querySelector('.facts-hub-bar');
    const sticky = bar && window.getComputedStyle(bar).position === 'sticky';
    return settleOn(hit, 80 + (sticky ? bar.getBoundingClientRect().height : 0));
  }, [hit]);

  // /<section>/facts#<id> opens that fact.
  useEffect(() => {
    const fromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (id && factById[id]) openFact(id);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [factById]);

  const randomFact = () => {
    const pool = data.facts.filter((f) => f.id !== hit);
    if (pool.length) openFact(pool[Math.floor(Math.random() * pool.length)].id);
  };

  // The channel line shows only when at least one fact on this page has a video.
  const hasVideos = data.facts.some((f) => f.media);

  return (
    <div>
      {hasVideos && (
        <p style={{ display: 'flex', alignItems: 'center', gap: '9px', flexWrap: 'wrap', margin: '0 0 14px', fontSize: '14px', fontFamily: 'Arial, sans-serif', color: '#374151' }}>
          <span aria-hidden="true" style={{ flex: 'none', width: '24px', height: '17px', borderRadius: '5px', background: '#e62117', display: 'grid', placeItems: 'center' }}>
            <span style={{ width: 0, height: 0, borderLeft: '7px solid #ffffff', borderTop: '4.5px solid transparent', borderBottom: '4.5px solid transparent', marginLeft: '2px' }} />
          </span>
          Some facts have a short video.
          <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noopener noreferrer" style={{ color: C.link, fontWeight: 700, textDecoration: 'none' }}>See all videos on YouTube &rarr;</a>
        </p>
      )}
      <style>{`
        .facts-hub-grid { column-count: 2; column-gap: 22px; }
        .facts-hub-item { break-inside: avoid; }
        .facts-hub-bar { position: sticky; top: 64px; }
        @media (max-width: 900px) {
          .facts-hub-grid { column-count: 1; }
          .facts-hub-bar { position: static; }
        }
        .facts-hub-search:focus { outline: 2px solid ${C.main}; outline-offset: 1px; }
      `}</style>

      <div className="facts-hub-bar" style={{ zIndex: 5, background: '#ffffff', borderBottom: `1px solid ${C.soft}`, padding: '12px 0 10px', marginBottom: '22px' }}>
        <div style={{ display: 'flex', gap: '14px', alignItems: 'center', flexWrap: 'wrap' }}>
          <input
            className="facts-hub-search"
            type="search"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setHit(''); }}
            placeholder="Search facts"
            aria-label="Search facts"
            style={{ flex: '0 1 300px', fontSize: '15px', padding: '9px 12px', border: `1px solid ${C.main}`, borderRadius: '6px', color: C.title }}
          />
          <span style={{ fontSize: '14px', fontFamily: 'Arial, sans-serif', color: '#4b5563' }}>
            {shownCount === items.length ? `${items.length} facts` : `${shownCount} of ${items.length} facts`}
          </span>
          <button
            type="button"
            onClick={randomFact}
            style={{ marginLeft: 'auto', fontSize: '14px', fontWeight: 700, fontFamily: 'Arial, sans-serif', color: C.link, background: C.bg, border: `1px solid ${C.soft}`, borderRadius: '6px', padding: '8px 14px', cursor: 'pointer' }}
          >
            Show a random fact
          </button>
        </div>

        {topics.length > 1 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '10px' }}>
            <button type="button" style={chipStyle(topic === 'all')} onClick={() => pickTopic('all')}>
              All <span style={{ fontSize: '12.5px', opacity: 0.75, marginLeft: '4px' }}>{items.length}</span>
            </button>
            {topics.map((t) => (
              <button key={t.id} type="button" style={chipStyle(topic === t.id)} onClick={() => pickTopic(t.id)}>
                {t.label} <span style={{ fontSize: '12.5px', opacity: 0.75, marginLeft: '4px' }}>{t.count}</span>
              </button>
            ))}
          </div>
        )}

        {usedBridges.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
            <button type="button" style={chipStyle(bridge === 'all')} onClick={() => setBridge('all')}>All links</button>
            {usedBridges.map((b) => (
              <button key={b} type="button" style={chipStyle(bridge === b)} onClick={() => setBridge(b)}>
                {bridgesMap[b]}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="facts-hub-grid">
        {items.map((it) => (
          <div key={it.fact.id} className="facts-hub-item" style={{ display: visible(it) ? 'block' : 'none' }}>
            <FactCard
              fact={withLinks(it.fact)}
              bridgeLabels={bridgesMap}
              components={components}
              topic={it.topic}
              onTopic={topics.length > 1 ? pickTopic : null}
              onJump={openFact}
              hit={hit === it.fact.id}
              videoDisplay={videoOnCards}
            />
          </div>
        ))}
      </div>

      {shownCount === 0 && (
        <p style={{ fontSize: '17px', color: '#6b7280', padding: '30px 0' }}>No fact matches. Clear the search or pick another topic.</p>
      )}
    </div>
  );
};

export default FactsHub;
