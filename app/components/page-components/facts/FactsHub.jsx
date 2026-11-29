'use client';
// FactsHub.jsx
// Body of a subject facts hub (e.g. /linear-algebra/facts). One list, one look:
// facts written in the data file and facts placed on lesson pages are the same items.
//   data        the subject facts file: { groups, categories, bridges, facts }
//   components  components a fact may show: { Name: Component } (fact.visual.component)
//
// Groups and categories: listed ones keep their label, blurb and order. Any group or
// category a fact uses but the file does not list is added with a label made from its id.
// A fact's group is fact.group, or the group of its category.
// Filter chips narrow the cards by bridge tag. Every card is in the HTML;
// filtering only hides cards on the client.

import React, { useState } from 'react';
import { FACT_COLORS } from '@/app/utils/factBlocks.mjs';
import FactCard from './FactCard';

const C = FACT_COLORS;
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX'];

const humanise = (slug) => {
  const w = String(slug || '').replace(/-lessons$/, '').replace(/-/g, ' ');
  return w.charAt(0).toUpperCase() + w.slice(1);
};

const chipStyle = (on) => ({
  fontSize: '12.5px',
  padding: '3px 11px',
  borderRadius: '14px',
  cursor: 'pointer',
  border: `1px solid ${C.main}`,
  background: on ? C.main : '#ffffff',
  color: on ? '#ffffff' : C.title,
  fontWeight: on ? 600 : 500,
});

// Listed groups/categories first, then the ones only facts mention, in fact order.
const buildStructure = (data) => {
  const groups = [...(data.groups || [])];
  const categories = [...(data.categories || [])];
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

  // A derived category is a lesson page: 'matrix/types' → 'Types'; the group's own page → 'General'.
  categories.forEach((c) => {
    if (!c.derived) return;
    const segs = String(c.id).split('/');
    c.label = segs.length > 1 ? humanise(segs[segs.length - 1]) : 'General';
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

  // A group with a single category needs no sub-heading.
  categories.forEach((c) => {
    const siblings = categories.filter((o) => o.group === c.group && data.facts.some((f) => f.category === o.id));
    if (siblings.length === 1) c.label = null;
  });

  return { groups, categories };
};

const FactsHub = ({ data, components = {} }) => {
  const [bridge, setBridge] = useState('all');
  const { groups, categories } = buildStructure(data);
  const factById = Object.fromEntries(data.facts.map((f) => [f.id, f]));
  const bridgesMap = data.bridges || {};

  // similar: a fact id on this hub → { label, url: '#id' }; { label, url } stays as is.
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

  const visible = (f) => bridge === 'all' || (f.bridges || []).includes(bridge);
  const usedBridges = Object.keys(bridgesMap).filter((b) => data.facts.some((f) => (f.bridges || []).includes(b)));
  const factsIn = (cat) => data.facts.filter((f) => f.category === cat.id);

  return (
    <div>
      <p style={{ margin: '0 0 12px', color: '#4b5563', fontSize: '14px' }}>{data.facts.length} facts</p>

      {usedBridges.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', margin: '0 0 22px' }}>
          <button type="button" style={chipStyle(bridge === 'all')} onClick={() => setBridge('all')}>All</button>
          {usedBridges.map((b) => (
            <button key={b} type="button" style={chipStyle(bridge === b)} onClick={() => setBridge(b)}>
              {bridgesMap[b]}
            </button>
          ))}
        </div>
      )}

      {groups.map((group, gi) => {
        const cats = categories.filter((c) => c.group === group.id && factsIn(c).length > 0);
        if (!cats.length) return null;
        const groupShown = cats.some((c) => factsIn(c).some(visible));
        return (
          <section key={group.id} id={group.id} style={{ marginBottom: '34px', scrollMarginTop: '110px', display: groupShown ? 'block' : 'none' }}>
            <h2 style={{ fontSize: '24px', margin: '0 0 4px', color: C.title }}>
              <span style={{ color: C.main, marginRight: '10px' }}>{ROMAN[gi] || gi + 1}.</span>{group.label}
            </h2>
            {cats.map((cat) => {
              const items = factsIn(cat);
              const shown = items.filter(visible);
              return (
                <div key={cat.id} id={cat.id} style={{ margin: '14px 0 24px', scrollMarginTop: '110px', display: shown.length ? 'block' : 'none' }}>
                  {cat.label && <h3 style={{ fontSize: '19px', margin: '0 0 2px', color: C.title }}>{cat.label}</h3>}
                  {cat.blurb && <p style={{ margin: '0 0 4px', color: '#4b5563', fontSize: '15px' }}>{cat.blurb}</p>}
                  {items.map((f) => (
                    <div key={f.id} style={{ display: visible(f) ? 'block' : 'none' }}>
                      <FactCard fact={withLinks(f)} bridgeLabels={bridgesMap} components={components} />
                    </div>
                  ))}
                </div>
              );
            })}
          </section>
        );
      })}
    </div>
  );
};

export default FactsHub;
