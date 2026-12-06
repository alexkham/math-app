// import React, { useState, useEffect, useMemo } from 'react';
// import {processContent} from '../../../utils/contentProcessor'

// /* ============================================================
//    DEMO DATA (fallback when no `items` prop is provided)
//    ============================================================ */
// const DEMO_ITEMS = [
//   {
//     id: 1, name: 'Pythagorean Theorem',
//     formula: 'In a right triangle: a² + b² = c².',
//     categories: ['Geometry'], tags: ['triangle', 'euclidean'],
//     era: 'ancient', difficulty: 'undergraduate', year: -500,
//     fields: {
//       properties: '- Only holds for right triangles\n- Has a converse',
//       history: 'Known to Babylonians long before Pythagoras.'
//     }
//   },
//   {
//     id: 2, name: 'Fundamental Theorem of Arithmetic',
//     formula: 'Every integer > 1 is uniquely a product of primes.',
//     categories: ['Number Theory', 'Algebra'], tags: ['primes', 'factorization'],
//     era: 'ancient', difficulty: 'undergraduate', year: -300,
//     fields: {
//       properties: '- Existence of prime factorization\n- Uniqueness up to ordering',
//       history: 'First proved by Gauss in 1801.'
//     }
//   },
//   {
//     id: 3, name: 'Fundamental Theorem of Calculus',
//     formula: 'Differentiation and integration are inverse operations.',
//     categories: ['Analysis'], tags: ['calculus', 'integration'],
//     era: 'classical', difficulty: 'undergraduate', year: 1670,
//     fields: {
//       properties: '- Two parts: differentiation, evaluation\n- Requires continuity',
//       history: 'Newton and Leibniz, independently.'
//     }
//   },
//   {
//     id: 4, name: 'Euler Identity',
//     formula: 'e^(iπ) + 1 = 0.',
//     categories: ['Analysis'], tags: ['complex', 'constants'],
//     era: 'classical', difficulty: 'undergraduate', year: 1748,
//     fields: { properties: '- Relates 0, 1, e, i, π\n- Special case of Euler formula' }
//   },
//   {
//     id: 5, name: 'Bayes Theorem',
//     formula: 'P(A|B) = P(B|A) · P(A) / P(B).',
//     categories: ['Probability'], tags: ['conditional', 'inference'],
//     era: 'classical', difficulty: 'undergraduate', year: 1763,
//     fields: {
//       properties: '- Prior, posterior, likelihood',
//       applications: '- Spam filtering\n- Medical diagnostics'
//     }
//   },
//   {
//     id: 6, name: 'Fundamental Theorem of Algebra',
//     formula: 'Every non-constant complex polynomial has at least one complex root.',
//     categories: ['Algebra'], tags: ['polynomials', 'roots'],
//     era: 'classical', difficulty: 'undergraduate', year: 1799,
//     fields: { properties: '- C is algebraically closed\n- Degree-n polynomial has n roots' }
//   },
//   {
//     id: 7, name: 'Gödel Incompleteness',
//     formula: 'Any consistent formal system rich enough to express arithmetic contains true unprovable statements.',
//     categories: ['Algebra'], tags: ['foundations', 'self-reference'],
//     era: 'modern', difficulty: 'graduate', year: 1931,
//     fields: {
//       properties: '- Two theorems\n- Uses Gödel numbering',
//       history: 'Proved by Gödel at age 25.'
//     }
//   },
//   {
//     id: 8, name: 'Four Color Theorem',
//     formula: 'Any planar map can be colored with no more than four colors.',
//     categories: ['Geometry'], tags: ['graph-theory', 'coloring'],
//     era: 'modern', difficulty: 'graduate', year: 1976,
//     fields: { properties: '- First major computer-assisted proof' }
//   }
// ];

// /* ============================================================
//    DEFAULT SECONDARY FACETS SCHEMA
//    ============================================================ */
// const DEFAULT_SECONDARY_FACETS = [
//   { key: 'categories', from: 'rest', label: 'Topics', multi: true },
//   { key: 'era', label: 'Era' },
//   { key: 'difficulty', label: 'Difficulty' },
//   { key: 'tags', label: 'Tags', multi: true }
// ];

// /* ============================================================
//    THEMES
//    ============================================================ */
// const THEMES = {
//   default: {
//     '--bg': '#f6f8fb',
//     '--surface': '#ffffff',
//     '--surface-alt': '#f1f5f9',
//     '--ink': '#0f172a',
//     '--ink-soft': '#475569',
//     '--muted': '#94a3b8',
//     '--border': '#e2e8f0',
//     '--border-strong': '#cbd5e1',
//     '--accent': '#2563eb',
//     '--accent-soft': '#dbeafe',
//     '--topbar-bg': '#173c94',
//     '--topbar-ink': '#f1f5f9',
//     '--c0': '#2563eb', '--c0s': '#dbeafe',
//     '--c1': '#0e7490', '--c1s': '#cffafe',
//     '--c2': '#475569', '--c2s': '#e2e8f0',
//     '--c3': '#1e40af', '--c3s': '#dbeafe',
//     '--c4': '#0369a1', '--c4s': '#e0f2fe',
//     '--shadow': '0 1px 2px rgba(15,23,42,.04),0 4px 12px rgba(15,23,42,.05)',
//     '--shadow-hover': '0 2px 4px rgba(15,23,42,.06),0 12px 28px rgba(15,23,42,.08)',
//     '--shadow-lg': '0 2px 8px rgba(15,23,42,.08),0 24px 60px rgba(15,23,42,.14)'
//   }
// };

// const MODE_OPTIONS = [
//   { value: 'inline', label: 'Inline' },
//   { value: 'modal', label: 'Modal' },
//   { value: 'drawer', label: 'Drawer' },
//   { value: 'split', label: 'Master-detail' },
//   { value: 'page', label: 'Full page' },
//   { value: 'lightbox', label: 'Lightbox' }
// ];

// /* ============================================================
//    HELPERS
//    ============================================================ */
// function cap(s) {
//   if (!s) return '';
//   const str = String(s);
//   return str.charAt(0).toUpperCase() + str.slice(1);
// }

// function isPresent(v) {
//   if (v == null) return false;
//   if (typeof v === 'string') return v.trim() !== '';
//   if (Array.isArray(v)) return v.length > 0;
//   return true;
// }

// function facetValuesForItem(item, facet) {
//   if (facet.key === 'categories' && facet.from === 'rest') {
//     return (item.categories || []).slice(1).filter(isPresent);
//   }
//   const raw = item[facet.key];
//   if (!isPresent(raw)) return [];
//   if (Array.isArray(raw)) return raw.filter(isPresent);
//   return [raw];
// }

// function allFacetValues(items, facet) {
//   const counts = {};
//   items.forEach(it => {
//     facetValuesForItem(it, facet).forEach(v => {
//       const k = String(v);
//       counts[k] = (counts[k] || 0) + 1;
//     });
//   });
//   return Object.keys(counts).sort().map(v => ({ value: v, count: counts[v] }));
// }

// function allPrimaryCategories(items) {
//   const counts = {};
//   items.forEach(it => {
//     const p = (it.categories || [])[0];
//     if (isPresent(p)) counts[p] = (counts[p] || 0) + 1;
//   });
//   return Object.keys(counts).sort().map(v => ({ value: v, count: counts[v] }));
// }

// function catColorClass(item, primaries) {
//   const p = (item.categories || [])[0];
//   if (!isPresent(p)) return 'te-cat-0';
//   const idx = primaries.findIndex(c => c.value === p);
//   return `te-cat-${(idx < 0 ? 0 : idx) % 5}`;
// }

// /* ============================================================
//    FIELD BODY RENDERING
//    ------------------------------------------------------------
//    A field value (item.fields[key]) can be:

//      • string                      → paragraphs + `- ` bullets (as before)
//      • React element               → rendered directly
//                                      (inline-authored pages only; not SSG-safe)
//      • () => React element         → thunk, invoked lazily
//                                      (inline-authored pages only; not SSG-safe)
//      • { component, props }        → SSG-safe descriptor.
//                                      `component` is a string key looked up in
//                                      `componentMap`; `props` is spread onto it.
//      • array of any of the above   → rendered in sequence, letting one field
//                                      mix prose and mounted components
//    ============================================================ */
// function renderFieldBody(value, componentMap, keyPrefix = 'b') {
//   if (!isPresent(value)) return null;

//   // React element passthrough
//   if (React.isValidElement(value)) return value;

//   // Thunk
//   if (typeof value === 'function') return value();

//   // Array: recurse per item, wrap each in a Fragment for keying
//   if (Array.isArray(value)) {
//     return value.map((item, i) => (
//       <React.Fragment key={`${keyPrefix}-${i}`}>
//         {renderFieldBody(item, componentMap, `${keyPrefix}-${i}`)}
//       </React.Fragment>
//     ));
//   }

//   // Descriptor object: resolve via componentMap
//   if (value && typeof value === 'object' && typeof value.component === 'string') {
//     const Comp = componentMap && componentMap[value.component];
//     if (!Comp) {
//       if (typeof console !== 'undefined') {
//         console.warn(`[MethodsExplorer] No component registered for key "${value.component}"`);
//       }
//       return (
//         <div style={{
//           padding: '8px 12px',
//           background: '#fef2f2',
//           color: '#dc2626',
//           border: '1px dashed #fca5a5',
//           borderRadius: 4,
//           fontFamily: "'JetBrains Mono', monospace",
//           fontSize: 12
//         }}>
//           Missing component: {value.component}
//         </div>
//       );
//     }
//     return <Comp {...(value.props || {})} />;
//   }

//   // String path (unchanged)
//   if (typeof value !== 'string') return null;

//   const lines = value.split('\n');
//   const blocks = [];
//   let bullets = [];
//   let para = [];
//   const flushPara = () => {
//     if (para.length) { blocks.push({ t: 'p', text: para.join(' ') }); para = []; }
//   };
//   const flushBullets = () => {
//     if (bullets.length) { blocks.push({ t: 'ul', items: [...bullets] }); bullets = []; }
//   };
//   lines.forEach(raw => {
//     const line = raw.trim();
//     if (line.startsWith('- ')) { flushPara(); bullets.push(line.slice(2)); }
//     else if (line === '') { flushPara(); flushBullets(); }
//     else { flushBullets(); para.push(line); }
//   });
//   flushPara();
//   flushBullets();
//   return blocks.map((b, i) => {
//     if (b.t === 'p') {
//       return <p key={`${keyPrefix}-${i}`}>{processContent(b.text)}</p>;
//     }
//     return (
//       <ul key={`${keyPrefix}-${i}`}>
//         {b.items.map((it, j) => (
//           <li key={`${keyPrefix}-${i}-${j}`}>{processContent(it)}</li>
//         ))}
//       </ul>
//     );
//   });
// }

// function getFieldEntries(item) {
//   if (!item || !item.fields || typeof item.fields !== 'object') return [];
//   return Object.entries(item.fields).filter(([, v]) => isPresent(v));
// }

// /* ============================================================
//    COMPONENT
//    ============================================================ */
// function MethodsExplorer({
//   items = DEMO_ITEMS,
//   theme = 'default',
//   title = 'Methods Explorer',
//   searchPlaceholder = 'Search...',
//   primarySidebarLabel = 'Category',
//   secondaryFacets = DEFAULT_SECONDARY_FACETS,
//   mainTextField = 'formula',
//   metaFields = [
//     { key: 'year', label: 'Year' },
//     { key: 'era', label: 'Era' },
//     { key: 'difficulty', label: 'Difficulty' }
//   ],
//   componentMap = {}
// }) {
//   /* ---- state ---- */
//   const [search, setSearch] = useState('');
//   const [catFilter, setCatFilter] = useState(() => new Set());
//   const [secFilters, setSecFilters] = useState({});
//   const [sort, setSort] = useState('name');
//   const [mode, setMode] = useState('inline');
//   const [openId, setOpenId] = useState(null);
//   const [expandedId, setExpandedId] = useState(null);
//   const [viewMode, setViewMode] = useState('tabs');
//   const [activeTab, setActiveTab] = useState(null);
//   const [openAcc, setOpenAcc] = useState(() => new Set());

//   /* ---- derived ---- */
//   const primaries = useMemo(() => allPrimaryCategories(items), [items]);

//   const facetsWithValues = useMemo(
//     () => secondaryFacets
//       .map(f => ({ ...f, values: allFacetValues(items, f) }))
//       .filter(f => f.values.length > 0),
//     [items, secondaryFacets]
//   );

//   const filtered = useMemo(() => {
//     const q = search.trim().toLowerCase();
//     return items.filter(item => {
//       const primary = (item.categories || [])[0];
//       if (catFilter.size > 0 && (!isPresent(primary) || !catFilter.has(primary))) return false;
//       for (const facet of secondaryFacets) {
//         const set = secFilters[facet.label];
//         if (set && set.size > 0) {
//           const vals = facetValuesForItem(item, facet).map(String);
//           const ok = vals.some(v => set.has(v));
//           if (!ok) return false;
//         }
//       }
//       if (q) {
//         const hay = [
//           item.name,
//           item[mainTextField],
//           ...(item.categories || []),
//           ...(item.tags || [])
//         ].filter(isPresent).join(' ').toLowerCase();
//         if (!hay.includes(q)) return false;
//       }
//       return true;
//     });
//   }, [items, search, catFilter, secFilters, secondaryFacets, mainTextField]);

//   const sorted = useMemo(() => {
//     const arr = [...filtered];
//     arr.sort((a, b) => {
//       if (sort === 'name') return String(a.name || '').localeCompare(String(b.name || ''));
//       const ay = a.year != null ? Number(a.year) : 0;
//       const by = b.year != null ? Number(b.year) : 0;
//       if (sort === 'year-asc') return ay - by;
//       return by - ay;
//     });
//     return arr;
//   }, [filtered, sort]);

//   /* ---- effects: reset detail-view state when active item changes ---- */
//   useEffect(() => {
//     const activeId = mode === 'inline' ? expandedId : openId;
//     if (activeId == null) {
//       setActiveTab(null);
//       setOpenAcc(new Set());
//       return;
//     }
//     const item = items.find(i => i.id === activeId);
//     if (!item) return;
//     const entries = getFieldEntries(item);
//     if (entries.length > 0) {
//       setActiveTab(entries[0][0]);
//       setOpenAcc(new Set([entries[0][0]]));
//     } else {
//       setActiveTab(null);
//       setOpenAcc(new Set());
//     }
//   }, [openId, expandedId, mode, items]);

//   /* ---- effects: keyboard ---- */
//   useEffect(() => {
//     const handler = (e) => {
//       if (e.key === 'Escape') {
//         if (openId != null) setOpenId(null);
//         if (expandedId != null) setExpandedId(null);
//       }
//       if (mode === 'lightbox' && openId != null) {
//         if (e.key === 'ArrowLeft') stepLightbox(-1);
//         if (e.key === 'ArrowRight') stepLightbox(1);
//       }
//     };
//     window.addEventListener('keydown', handler);
//     return () => window.removeEventListener('keydown', handler);
//   });

//   /* ---- effects: body scroll lock for overlays ---- */
//   useEffect(() => {
//     const overlayOpen = (mode === 'modal' || mode === 'drawer' || mode === 'lightbox') && openId != null;
//     if (overlayOpen) {
//       const prev = document.body.style.overflow;
//       document.body.style.overflow = 'hidden';
//       return () => { document.body.style.overflow = prev; };
//     }
//   }, [mode, openId]);

//   /* ---- handlers ---- */
//   const hasAnyFilter = search !== '' || catFilter.size > 0 ||
//     Object.values(secFilters).some(s => s && s.size > 0);

//   function togglePrimary(value) {
//     const next = new Set(catFilter);
//     if (next.has(value)) next.delete(value); else next.add(value);
//     setCatFilter(next);
//   }

//   function toggleSecondary(facetLabel, value) {
//     const cur = secFilters[facetLabel] || new Set();
//     const next = new Set(cur);
//     if (next.has(value)) next.delete(value); else next.add(value);
//     setSecFilters({ ...secFilters, [facetLabel]: next });
//   }

//   function clearAll() {
//     setSearch('');
//     setCatFilter(new Set());
//     setSecFilters({});
//   }

//   function openItem(id) {
//     if (mode === 'inline') {
//       setExpandedId(prev => prev === id ? null : id);
//     } else {
//       setOpenId(id);
//     }
//   }

//   function closeOverlay() {
//     setOpenId(null);
//   }

//   function changeMode(newMode) {
//     setOpenId(null);
//     setExpandedId(null);
//     setMode(newMode);
//   }

//   function stepLightbox(dir) {
//     if (!sorted.length) return;
//     const idx = sorted.findIndex(i => i.id === openId);
//     if (idx < 0) return;
//     const nextIdx = (idx + dir + sorted.length) % sorted.length;
//     setOpenId(sorted[nextIdx].id);
//   }

//   function toggleAcc(k) {
//     const next = new Set(openAcc);
//     if (next.has(k)) next.delete(k); else next.add(k);
//     setOpenAcc(next);
//   }

//   /* ---- theme vars ---- */
//   const themeVars = THEMES[theme] || THEMES.default;

//   /* ============================================================
//      RENDER HELPERS
//      ============================================================ */
//   function renderDetailContent(item) {
//     if (!item) return null;
//     const mainVal = item[mainTextField];
//     const presentMeta = metaFields.filter(f => isPresent(item[f.key]));
//     const fieldEntries = getFieldEntries(item);
//     const currentTab = (activeTab && item.fields && isPresent(item.fields[activeTab]))
//       ? activeTab
//       : (fieldEntries[0] && fieldEntries[0][0]);

//     return (
//       <>
//         {isPresent(mainVal) && (
//           <div className="te-detail-main">{processContent(String(mainVal))}</div>
//         )}

//         {presentMeta.length > 0 && (
//           <div className="te-meta-grid">
//             {presentMeta.map(f => (
//               <div className="te-meta-row" key={f.key}>
//                 <span className="te-meta-label">{f.label}</span>
//                 <span className="te-meta-value">{processContent(String(item[f.key]))}</span>
//               </div>
//             ))}
//           </div>
//         )}

//         {fieldEntries.length > 0 && (
//           <>
//             <div className="te-view-switch-bar">
//               <span className="te-view-switch-label">View</span>
//               <div className="te-view-switch">
//                 <button
//                   className={viewMode === 'tabs' ? 'active' : ''}
//                   onClick={(e) => { e.stopPropagation(); setViewMode('tabs'); }}
//                   type="button"
//                 >
//                   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
//                     <rect x="3" y="5" width="18" height="14" rx="1.5" />
//                     <path d="M3 10h18M9 5v5" />
//                   </svg>
//                   Tabs
//                 </button>
//                 <button
//                   className={viewMode === 'accordion' ? 'active' : ''}
//                   onClick={(e) => { e.stopPropagation(); setViewMode('accordion'); }}
//                   type="button"
//                 >
//                   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
//                     <rect x="3" y="4" width="18" height="5" rx="1" />
//                     <rect x="3" y="11" width="18" height="9" rx="1" />
//                   </svg>
//                   Accordion
//                 </button>
//               </div>
//             </div>

//             {viewMode === 'tabs' ? (
//               <>
//                 <div className="te-detail-tabs">
//                   {fieldEntries.map(([k]) => (
//                     <button
//                       key={k}
//                       className={`te-detail-tab${currentTab === k ? ' active' : ''}`}
//                       onClick={(e) => { e.stopPropagation(); setActiveTab(k); }}
//                       type="button"
//                     >
//                       {cap(k)}
//                     </button>
//                   ))}
//                 </div>
//                 <div className="te-detail-section">
//                   {currentTab && renderFieldBody(item.fields[currentTab], componentMap, `tab-${currentTab}`)}
//                 </div>
//               </>
//             ) : (
//               <div className="te-detail-accordion">
//                 {fieldEntries.map(([k, v]) => {
//                   const isOpen = openAcc.has(k);
//                   return (
//                     <div key={k} className={`te-acc-item${isOpen ? ' open' : ''}`}>
//                       <button
//                         className="te-acc-header"
//                         onClick={(e) => { e.stopPropagation(); toggleAcc(k); }}
//                         type="button"
//                       >
//                         <span className="te-acc-label">{cap(k)}</span>
//                         <span className="te-acc-chev">▸</span>
//                       </button>
//                       {isOpen && (
//                         <div className="te-acc-body">{renderFieldBody(v, componentMap, `acc-${k}`)}</div>
//                       )}
//                     </div>
//                   );
//                 })}
//               </div>
//             )}
//           </>
//         )}
//       </>
//     );
//   }

//   function renderDetailHeader(item) {
//     const cats = item.categories || [];
//     return (
//       <div className="te-detail-header">
//         {cats.length > 0 && (
//           <div className="te-detail-meta-row">
//             {cats.map(c => (
//               <span key={c} className="te-badge">{c}</span>
//             ))}
//           </div>
//         )}
//         <h2 className="te-detail-title">{item.name || 'Untitled'}</h2>
//       </div>
//     );
//   }

//   function renderDetailFull(item, withClose) {
//     return (
//       <>
//         {withClose && (
//           <button className="te-detail-close" onClick={closeOverlay} type="button">×</button>
//         )}
//         {renderDetailHeader(item)}
//         <div className="te-detail-body">{renderDetailContent(item)}</div>
//       </>
//     );
//   }

//   function renderCard(item) {
//     const cc = catColorClass(item, primaries);
//     const cats = item.categories || [];
//     const tags = item.tags || [];
//     const expanded = mode === 'inline' && expandedId === item.id;
//     const mainVal = item[mainTextField];

//     return (
//       <article
//         key={item.id}
//         className={`te-card ${cc}${expanded ? ' expanded' : ''}`}
//         onClick={() => openItem(item.id)}
//       >
//         <div className="te-card-body">
//           {cats.length > 0 && (
//             <div className="te-card-cats">
//               {cats.map(c => (
//                 <span key={c} className="te-badge">{c}</span>
//               ))}
//             </div>
//           )}
//           <h3>{item.name || 'Untitled'}</h3>
//           {isPresent(mainVal) && (
//             <div className="te-statement">{processContent(String(mainVal))}</div>
//           )}
//           {tags.length > 0 && (
//             <div className="te-card-tags">
//               {tags.slice(0, 4).map(t => (
//                 <span key={t} className="te-card-tag">{t}</span>
//               ))}
//             </div>
//           )}
//         </div>
//         {expanded && (
//           <div className="te-inline-expand" onClick={(e) => e.stopPropagation()}>
//             {renderDetailContent(item)}
//           </div>
//         )}
//         <div className="te-card-cta-row">
//           <button
//             className="te-card-cta"
//             type="button"
//             onClick={(e) => { e.stopPropagation(); openItem(item.id); }}
//           >
//             <span>{expanded ? 'Collapse' : 'View details'}</span>
//             <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
//               <path d="M5 12h14M13 6l6 6-6 6" />
//             </svg>
//           </button>
//         </div>
//       </article>
//     );
//   }

//   function renderSidebar() {
//     if (primaries.length === 0) return null;
//     return (
//       <aside className="te-sidebar">
//         <div className="te-filter-group">
//           <h3>{primarySidebarLabel}</h3>
//           <ul className="te-filter-list">
//             {primaries.map(({ value, count }) => {
//               const active = catFilter.has(value);
//               return (
//                 <li
//                   key={value}
//                   className={`te-filter-item${active ? ' active' : ''}`}
//                   onClick={() => togglePrimary(value)}
//                 >
//                   <span className="te-filter-dot"></span>
//                   <span className="te-filter-label">{value}</span>
//                   <span className="te-filter-freq">{count}</span>
//                 </li>
//               );
//             })}
//           </ul>
//         </div>
//       </aside>
//     );
//   }

//   function renderSecondaryBar() {
//     if (facetsWithValues.length === 0 && !hasAnyFilter) return null;
//     return (
//       <div className="te-secondary-bar">
//         {facetsWithValues.map(facet => {
//           const set = secFilters[facet.label] || new Set();
//           return (
//             <div className="te-sec-facet" key={facet.label}>
//               <div className="te-sec-facet-label">{facet.label}</div>
//               <div className="te-sec-chip-row">
//                 {facet.values.map(({ value, count }) => {
//                   const active = set.has(value);
//                   return (
//                     <button
//                       key={value}
//                       className={`te-sec-chip${active ? ' active' : ''}`}
//                       onClick={() => toggleSecondary(facet.label, value)}
//                       type="button"
//                     >
//                       <span>{value}</span>
//                       <span className="te-sec-chip-n">{count}</span>
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>
//           );
//         })}
//         {hasAnyFilter && (
//           <button
//             className="te-clear-all-btn"
//             onClick={clearAll}
//             type="button"
//           >
//             Clear all
//           </button>
//         )}
//       </div>
//     );
//   }

//   function renderMasterDetail() {
//     const item = openId != null ? items.find(i => i.id === openId) : null;
//     return (
//       <div className="te-md-wrap">
//         <div className="te-md-list">
//           {sorted.map(it => {
//             const cc = catColorClass(it, primaries);
//             const sel = openId === it.id ? ' selected' : '';
//             const cats = it.categories || [];
//             return (
//               <div
//                 key={it.id}
//                 className={`te-md-row ${cc}${sel}`}
//                 onClick={() => setOpenId(it.id)}
//               >
//                 <h4>{it.name || 'Untitled'}</h4>
//                 {cats.length > 0 && (
//                   <div className="te-md-cats">{cats.join(' · ')}</div>
//                 )}
//               </div>
//             );
//           })}
//         </div>
//         <div className="te-md-detail">
//           {item ? (
//             <div className={catColorClass(item, primaries)} style={{ maxWidth: 680 }}>
//               {renderDetailHeader(item)}
//               {renderDetailContent(item)}
//             </div>
//           ) : (
//             <div className="te-md-empty">Select an item from the list.</div>
//           )}
//         </div>
//       </div>
//     );
//   }

//   function renderFullPageDetail() {
//     const item = openId != null ? items.find(i => i.id === openId) : null;
//     if (!item) return null;
//     return (
//       <div className="te-fp-detail">
//         <button className="te-fp-back" onClick={closeOverlay} type="button">
//           ← Back to list
//         </button>
//         <div className={catColorClass(item, primaries)} style={{ maxWidth: 760 }}>
//           {renderDetailHeader(item)}
//           {renderDetailContent(item)}
//         </div>
//       </div>
//     );
//   }

//   function renderModalOverlay() {
//     const item = (mode === 'modal' && openId != null) ? items.find(i => i.id === openId) : null;
//     return (
//       <div
//         className={`te-modal-backdrop${item ? ' show' : ''}`}
//         onClick={(e) => { if (e.currentTarget === e.target) closeOverlay(); }}
//       >
//         <div className={`te-modal${item ? ` ${catColorClass(item, primaries)}` : ''}`}>
//           {item && renderDetailFull(item, true)}
//         </div>
//       </div>
//     );
//   }

//   function renderDrawerOverlay() {
//     const item = (mode === 'drawer' && openId != null) ? items.find(i => i.id === openId) : null;
//     return (
//       <>
//         <div
//           className={`te-drawer-backdrop${item ? ' show' : ''}`}
//           onClick={closeOverlay}
//         />
//         <div className={`te-drawer${item ? ` show ${catColorClass(item, primaries)}` : ''}`}>
//           {item && renderDetailFull(item, true)}
//         </div>
//       </>
//     );
//   }

//   function renderLightboxOverlay() {
//     const item = (mode === 'lightbox' && openId != null) ? items.find(i => i.id === openId) : null;
//     const idx = item ? sorted.findIndex(i => i.id === item.id) : -1;
//     return (
//       <div
//         className={`te-lightbox-backdrop${item ? ' show' : ''}`}
//         onClick={(e) => { if (e.currentTarget === e.target) closeOverlay(); }}
//       >
//         {item && (
//           <>
//             <span className="te-lb-counter">
//               {idx + 1} / {sorted.length}
//             </span>
//             <button
//               className="te-lb-nav prev"
//               onClick={(e) => { e.stopPropagation(); stepLightbox(-1); }}
//               type="button"
//             >
//               ‹
//             </button>
//             <button
//               className="te-lb-nav next"
//               onClick={(e) => { e.stopPropagation(); stepLightbox(1); }}
//               type="button"
//             >
//               ›
//             </button>
//           </>
//         )}
//         <div className={`te-lightbox${item ? ` ${catColorClass(item, primaries)}` : ''}`}>
//           {item && renderDetailFull(item, true)}
//         </div>
//       </div>
//     );
//   }

//   /* ============================================================
//      MAIN RENDER
//      ============================================================ */
//   const mainClass = [
//     'te-main',
//     mode === 'split' ? 'split' : '',
//     mode === 'page' ? 'page' : '',
//     (mode === 'page' && openId != null) ? 'in-detail' : ''
//   ].filter(Boolean).join(' ');

//   return (
//     <div className="te-root" style={themeVars}>
//       <style dangerouslySetInnerHTML={{ __html: CSS_TEXT }} />

//       <header className="te-top">
//         <h1>{title}</h1>
//         <div className="te-search-wrap">
//           <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//             <circle cx="11" cy="11" r="8" />
//             <line x1="21" y1="21" x2="16.65" y2="16.65" />
//           </svg>
//           <input
//             type="text"
//             placeholder={searchPlaceholder}
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />
//         </div>
//         <div className="te-mode-picker">
//           <span className="te-mode-picker-label">Open as</span>
//           <div className="te-mode-select-wrap">
//             <select
//               className="te-mode-select"
//               value={mode}
//               onChange={(e) => changeMode(e.target.value)}
//             >
//               {MODE_OPTIONS.map(o => (
//                 <option key={o.value} value={o.value}>{o.label}</option>
//               ))}
//             </select>
//             <span className="te-mode-select-arrow">
//               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
//                 <polyline points="6 9 12 15 18 9" />
//               </svg>
//             </span>
//           </div>
//         </div>
//         <span className="te-count">{sorted.length} / {items.length}</span>
//       </header>

//       <main className={mainClass}>
//         {mode !== 'split' && mode !== 'page' && renderSidebar()}

//         {mode === 'split' ? (
//           renderMasterDetail()
//         ) : (
//           <div className="te-right-col">
//             {mode !== 'page' && renderSecondaryBar()}

//             {!(mode === 'page' && openId != null) && (
//               <section className="te-results">
//                 <div className="te-results-header">
//                   <h2><span className="te-num">{sorted.length}</span> results</h2>
//                   <div className="te-sort">
//                     Sort
//                     <select value={sort} onChange={(e) => setSort(e.target.value)}>
//                       <option value="name">Name (A–Z)</option>
//                       <option value="year-asc">Year (oldest)</option>
//                       <option value="year-desc">Year (newest)</option>
//                     </select>
//                   </div>
//                 </div>
//                 <div className="te-grid">
//                   {sorted.map(renderCard)}
//                 </div>
//               </section>
//             )}

//             {mode === 'page' && openId != null && renderFullPageDetail()}
//           </div>
//         )}
//       </main>

//       {renderModalOverlay()}
//       {renderDrawerOverlay()}
//       {renderLightboxOverlay()}
//     </div>
//   );
// }

// export default MethodsExplorer;

// /* ============================================================
//    STYLES
//    ============================================================ */
// const CSS_TEXT = `
// .te-root {
//   font-family: 'DM Sans', system-ui, sans-serif;
//   background: var(--bg);
//   color: var(--ink);
//   min-height: 100vh;
// }
// .te-root *,
// .te-root *::before,
// .te-root *::after { box-sizing: border-box; }

// .te-root .te-cat-0 { --cat-c: var(--c0); --cat-cs: var(--c0s); }
// .te-root .te-cat-1 { --cat-c: var(--c1); --cat-cs: var(--c1s); }
// .te-root .te-cat-2 { --cat-c: var(--c2); --cat-cs: var(--c2s); }
// .te-root .te-cat-3 { --cat-c: var(--c3); --cat-cs: var(--c3s); }
// .te-root .te-cat-4 { --cat-c: var(--c4); --cat-cs: var(--c4s); }

// /* ---------- TOPBAR ---------- */
// .te-root .te-top {
//   background: var(--topbar-bg);
//   color: var(--topbar-ink);
//   padding: 14px 32px;
//   display: flex;
//   align-items: center;
//   gap: 18px;
//   position: sticky;
//   top: 0;
//   z-index: 50;
// }
// .te-root .te-top h1 { font-size: 19px; font-weight: 600; margin: 0; }
// .te-root .te-search-wrap {
//   flex: 1; max-width: 480px; position: relative; margin-left: 18px;
// }
// .te-root .te-search-wrap input {
//   width: 100%;
//   padding: 9px 14px 9px 38px;
//   border: 1px solid rgba(255,255,255,0.14);
//   background: rgba(255,255,255,0.06);
//   color: var(--topbar-ink);
//   border-radius: 6px;
//   font-family: inherit; font-size: 13px;
//   outline: none;
// }
// .te-root .te-search-wrap input::placeholder { color: rgba(241,245,249,0.55); }
// .te-root .te-search-wrap svg {
//   position: absolute; left: 12px; top: 50%; transform: translateY(-50%);
//   color: rgba(241,245,249,0.55); width: 16px; height: 16px;
// }
// .te-root .te-mode-picker { display: flex; align-items: center; gap: 8px; margin-left: 12px; }
// .te-root .te-mode-picker-label {
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 9.5px;
//   text-transform: uppercase;
//   letter-spacing: 0.08em;
//   color: rgba(241,245,249,0.55);
// }
// .te-root .te-mode-select-wrap { position: relative; }
// .te-root .te-mode-select {
//   appearance: none;
//   background: rgba(255,255,255,0.08);
//   border: 1px solid rgba(255,255,255,0.18);
//   color: var(--topbar-ink);
//   font-family: inherit;
//   font-size: 12.5px;
//   font-weight: 500;
//   padding: 6px 30px 6px 12px;
//   border-radius: 6px;
//   cursor: pointer;
//   outline: none;
//   min-width: 160px;
// }
// .te-root .te-mode-select option { background: var(--surface); color: var(--ink); }
// .te-root .te-mode-select-arrow {
//   position: absolute; right: 8px; top: 50%; transform: translateY(-50%);
//   pointer-events: none; color: rgba(241,245,249,0.7);
// }
// .te-root .te-mode-select-arrow svg { width: 13px; height: 13px; display: block; }
// .te-root .te-count {
//   margin-left: auto;
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 12px;
//   color: rgba(241,245,249,0.55);
// }

// /* ---------- LAYOUT ---------- */
// .te-root .te-main {
//   display: grid;
//   grid-template-columns: 260px 1fr;
//   max-width: 1400px;
//   margin: 0 auto;
// }
// .te-root .te-main.split { grid-template-columns: 1fr; }
// .te-root .te-main.split .te-right-col,
// .te-root .te-main.split .te-secondary-bar,
// .te-root .te-main.split .te-sidebar { display: none; }
// .te-root .te-main.page.in-detail .te-sidebar,
// .te-root .te-main.page.in-detail .te-secondary-bar,
// .te-root .te-main.page.in-detail .te-grid,
// .te-root .te-main.page.in-detail .te-results-header { display: none; }
// .te-root .te-main.page.in-detail { grid-template-columns: 1fr; }

// .te-root .te-sidebar {
//   border-right: 1px solid var(--border);
//   background: var(--surface);
//   padding: 22px 18px 60px;
//   min-height: calc(100vh - 53px);
//   position: sticky;
//   top: 53px;
//   align-self: start;
//   max-height: calc(100vh - 53px);
//   overflow-y: auto;
// }
// .te-root .te-filter-group h3 {
//   font-size: 11px;
//   text-transform: uppercase;
//   letter-spacing: 0.08em;
//   color: var(--muted);
//   margin: 0 0 12px;
//   font-weight: 600;
//   font-family: 'JetBrains Mono', monospace;
// }
// .te-root .te-filter-list {
//   list-style: none; padding: 0; margin: 0;
//   display: flex; flex-direction: column; gap: 2px;
// }
// .te-root .te-filter-item {
//   display: flex; align-items: center; gap: 10px;
//   padding: 7px 8px;
//   border-radius: 6px;
//   cursor: pointer;
//   font-size: 13.5px;
//   color: var(--ink-soft);
// }
// .te-root .te-filter-item:hover { background: var(--surface-alt); }
// .te-root .te-filter-item.active {
//   background: var(--accent-soft);
//   color: var(--ink);
//   font-weight: 500;
// }
// .te-root .te-filter-dot {
//   width: 12px; height: 12px;
//   border-radius: 3px;
//   border: 1.5px solid var(--border-strong);
//   flex-shrink: 0; position: relative;
// }
// .te-root .te-filter-item.active .te-filter-dot {
//   background: var(--accent);
//   border-color: var(--accent);
// }
// .te-root .te-filter-item.active .te-filter-dot::after {
//   content: ''; position: absolute;
//   left: 2px; top: 0;
//   width: 4px; height: 7px;
//   border: solid white;
//   border-width: 0 2px 2px 0;
//   transform: rotate(45deg);
// }
// .te-root .te-filter-label { flex: 1; }
// .te-root .te-filter-freq {
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 11px;
//   color: var(--muted);
// }

// .te-root .te-right-col { min-width: 0; display: flex; flex-direction: column; }

// /* ---------- SECONDARY BAR ---------- */
// .te-root .te-secondary-bar {
//   background: var(--surface);
//   border-bottom: 1px solid var(--border);
//   padding: 14px 24px;
//   display: flex;
//   flex-wrap: wrap;
//   gap: 22px;
//   align-items: flex-start;
// }
// .te-root .te-sec-facet { display: flex; flex-direction: column; gap: 6px; }
// .te-root .te-sec-facet-label {
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 9.5px;
//   text-transform: uppercase;
//   letter-spacing: 0.1em;
//   color: var(--muted);
// }
// .te-root .te-sec-chip-row { display: flex; flex-wrap: wrap; gap: 5px; }
// .te-root .te-sec-chip {
//   display: inline-flex; align-items: center; gap: 5px;
//   padding: 5px 11px;
//   border: 1px solid var(--border);
//   border-radius: 999px;
//   background: var(--surface);
//   font-size: 12px;
//   color: var(--ink-soft);
//   cursor: pointer;
//   font-family: inherit;
// }
// .te-root .te-sec-chip:hover { border-color: var(--border-strong); }
// .te-root .te-sec-chip.active {
//   background: var(--accent);
//   color: white;
//   border-color: var(--accent);
// }
// .te-root .te-sec-chip-n {
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 10px;
//   opacity: 0.7;
// }
// .te-root .te-clear-all-btn {
//   margin-left: auto;
//   background: transparent;
//   border: 1px dashed var(--border-strong);
//   border-radius: 6px;
//   padding: 6px 12px;
//   color: var(--ink-soft);
//   font-family: inherit;
//   font-size: 12px;
//   cursor: pointer;
//   align-self: center;
// }

// /* ---------- RESULTS ---------- */
// .te-root .te-results { min-width: 0; padding: 24px; }
// .te-root .te-results-header {
//   display: flex; align-items: baseline; gap: 12px;
//   margin-bottom: 18px; padding-bottom: 16px;
//   border-bottom: 1px solid var(--border);
// }
// .te-root .te-results-header h2 { font-size: 15px; font-weight: 500; margin: 0; }
// .te-root .te-num {
//   font-family: 'JetBrains Mono', monospace;
//   color: var(--accent);
// }
// .te-root .te-sort {
//   margin-left: auto;
//   font-size: 13px;
//   color: var(--muted);
//   display: flex; align-items: center; gap: 8px;
// }
// .te-root .te-sort select {
//   font-family: inherit; font-size: 13px;
//   padding: 5px 8px;
//   border: 1px solid var(--border);
//   border-radius: 4px;
//   background: var(--surface);
//   color: var(--ink);
// }
// .te-root .te-grid {
//   display: grid;
//   grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
//   gap: 16px;
// }

// /* ---------- CARD ---------- */
// .te-root .te-card {
//   background: var(--surface);
//   border: 1px solid var(--border);
//   border-radius: 10px;
//   display: flex;
//   flex-direction: column;
//   position: relative;
//   overflow: hidden;
//   box-shadow: var(--shadow);
//   cursor: pointer;
//   transition: border-color .15s, box-shadow .15s, transform .15s;
// }
// .te-root .te-card::before {
//   content: '';
//   position: absolute;
//   left: 0; top: 0; bottom: 0;
//   width: 3px;
//   background: var(--cat-c, var(--accent));
// }
// .te-root .te-card:hover {
//   box-shadow: var(--shadow-hover);
//   transform: translateY(-2px);
//   border-color: var(--border-strong);
// }
// .te-root .te-card-body {
//   padding: 16px 18px 0 22px;
//   display: flex; flex-direction: column;
//   gap: 8px; flex: 1;
// }
// .te-root .te-badge {
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 10px;
//   text-transform: uppercase;
//   letter-spacing: 0.08em;
//   padding: 3px 8px;
//   border-radius: 3px;
//   background: var(--cat-cs, var(--accent-soft));
//   color: var(--cat-c, var(--accent));
//   display: inline-block;
// }
// .te-root .te-card-cats { display: flex; flex-wrap: wrap; gap: 4px; }
// .te-root .te-card h3 {
//   font-family: 'Crimson Pro', Georgia, serif;
//   font-size: 20px;
//   font-weight: 500;
//   margin: 2px 0 0;
//   line-height: 1.2;
// }
// .te-root .te-statement {
//   font-size: 13px;
//   color: var(--ink-soft);
//   line-height: 1.5;
//   flex: 1;
// }
// .te-root .te-card-tags { display: flex; flex-wrap: wrap; gap: 5px; }
// .te-root .te-card-tag {
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 10.5px;
//   color: var(--muted);
//   padding: 2px 6px;
//   background: var(--surface-alt);
//   border-radius: 3px;
// }
// .te-root .te-card-cta-row { padding: 12px 16px 14px 22px; margin-top: auto; }
// .te-root .te-card-cta {
//   width: 100%;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 8px;
//   padding: 8px 12px;
//   background: var(--surface-alt);
//   border: 1px solid var(--border);
//   border-radius: 6px;
//   color: var(--ink-soft);
//   font-family: inherit;
//   font-size: 12px;
//   font-weight: 500;
//   cursor: pointer;
// }
// .te-root .te-card-cta:hover {
//   background: var(--cat-cs, var(--accent-soft));
//   color: var(--cat-c, var(--accent));
//   border-color: var(--cat-c, var(--accent));
// }
// .te-root .te-card-cta svg { width: 13px; height: 13px; }

// .te-root .te-card.expanded {
//   grid-column: 1 / -1;
//   cursor: default;
//   transform: none;
//   box-shadow: var(--shadow-lg);
//   border-color: var(--cat-c, var(--accent));
// }
// .te-root .te-inline-expand {
//   padding: 18px 22px 22px;
//   border-top: 1px dashed var(--border);
// }

// /* ---------- DETAIL CONTENT SHARED ---------- */
// .te-root .te-detail-header {
//   padding: 22px 26px 16px;
//   border-bottom: 1px solid var(--border);
//   flex-shrink: 0;
// }
// .te-root .te-detail-meta-row {
//   display: flex; align-items: center; flex-wrap: wrap;
//   gap: 6px; margin-bottom: 10px;
// }
// .te-root .te-detail-title {
//   font-family: 'Crimson Pro', Georgia, serif;
//   font-size: 28px;
//   font-weight: 500;
//   margin: 0 0 12px;
//   line-height: 1.15;
//   padding-right: 40px;
// }
// .te-root .te-detail-main {
//   font-size: 14px;
//   line-height: 1.65;
//   padding: 12px 15px;
//   background: var(--surface-alt);
//   border-left: 3px solid var(--cat-c, var(--accent));
//   border-radius: 0 6px 6px 0;
// }
// .te-root .te-meta-grid {
//   display: grid;
//   grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
//   gap: 8px 16px;
//   margin-top: 16px;
// }
// .te-root .te-meta-row {
//   display: flex;
//   flex-direction: column;
//   gap: 2px;
//   padding: 6px 10px;
//   background: var(--surface);
//   border: 1px solid var(--border);
//   border-radius: 6px;
// }
// .te-root .te-meta-label {
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 9.5px;
//   text-transform: uppercase;
//   letter-spacing: 0.08em;
//   color: var(--muted);
// }
// .te-root .te-meta-value {
//   font-size: 13.5px;
//   color: var(--ink);
// }
// .te-root .te-detail-body {
//   flex: 1;
//   overflow-y: auto;
//   padding: 14px 26px 24px;
// }
// .te-root .te-detail-body p {
//   margin: 0 0 8px;
//   font-size: 14px;
//   line-height: 1.6;
//   color: var(--ink-soft);
// }
// .te-root .te-detail-body ul {
//   margin: 0 0 8px;
//   padding-left: 18px;
//   list-style: none;
// }
// .te-root .te-detail-body li {
//   position: relative;
//   padding-left: 4px;
//   margin-bottom: 5px;
//   font-size: 14px;
//   color: var(--ink-soft);
//   line-height: 1.6;
// }
// .te-root .te-detail-body li::before {
//   content: '—';
//   position: absolute;
//   left: -16px;
//   color: var(--cat-c, var(--accent));
// }
// .te-root .te-detail-close {
//   position: absolute;
//   top: 12px; right: 14px;
//   width: 30px; height: 30px;
//   border: none;
//   background: transparent;
//   color: var(--muted);
//   font-size: 22px;
//   cursor: pointer;
//   border-radius: 6px;
//   display: flex; align-items: center; justify-content: center;
//   z-index: 3;
// }
// .te-root .te-detail-close:hover {
//   background: var(--surface-alt);
//   color: var(--ink);
// }

// /* ---------- VIEW SWITCH ---------- */
// .te-root .te-view-switch-bar {
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   gap: 12px;
//   margin: 16px 0 8px;
// }
// .te-root .te-view-switch-label {
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 10px;
//   text-transform: uppercase;
//   letter-spacing: 0.08em;
//   color: var(--muted);
// }
// .te-root .te-view-switch {
//   display: inline-flex;
//   border: 1px solid var(--border);
//   border-radius: 6px;
//   overflow: hidden;
//   background: var(--surface);
// }
// .te-root .te-view-switch button {
//   font-family: inherit;
//   font-size: 11.5px;
//   padding: 5px 11px;
//   background: transparent;
//   border: none;
//   color: var(--ink-soft);
//   cursor: pointer;
//   border-right: 1px solid var(--border);
//   display: inline-flex;
//   align-items: center;
//   gap: 5px;
// }
// .te-root .te-view-switch button:last-child { border-right: none; }
// .te-root .te-view-switch button.active {
//   background: var(--ink);
//   color: var(--surface);
// }
// .te-root .te-view-switch svg { width: 12px; height: 12px; }

// /* ---------- TABS ---------- */
// .te-root .te-detail-tabs {
//   display: flex;
//   gap: 2px;
//   border-bottom: 1px solid var(--border);
//   margin-bottom: 14px;
//   overflow-x: auto;
// }
// .te-root .te-detail-tab {
//   background: transparent;
//   border: none;
//   padding: 9px 14px;
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 10.5px;
//   text-transform: uppercase;
//   letter-spacing: 0.08em;
//   color: var(--muted);
//   cursor: pointer;
//   border-bottom: 2px solid transparent;
//   margin-bottom: -1px;
//   font-weight: 500;
//   white-space: nowrap;
// }
// .te-root .te-detail-tab.active {
//   color: var(--cat-c, var(--accent));
//   border-bottom-color: var(--cat-c, var(--accent));
//   font-weight: 600;
// }

// /* ---------- ACCORDION ---------- */
// .te-root .te-detail-accordion {
//   display: flex;
//   flex-direction: column;
//   gap: 8px;
// }
// .te-root .te-acc-item {
//   border: 1px solid var(--border);
//   border-radius: 8px;
//   overflow: hidden;
//   background: var(--surface);
// }
// .te-root .te-acc-item.open { border-color: var(--cat-c, var(--accent)); }
// .te-root .te-acc-header {
//   width: 100%;
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   padding: 11px 14px;
//   background: var(--surface-alt);
//   border: none;
//   cursor: pointer;
//   font-family: inherit;
//   text-align: left;
// }
// .te-root .te-acc-item.open .te-acc-header {
//   background: var(--cat-cs, var(--accent-soft));
// }
// .te-root .te-acc-label {
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 11px;
//   text-transform: uppercase;
//   letter-spacing: 0.08em;
//   font-weight: 600;
//   color: var(--ink-soft);
// }
// .te-root .te-acc-item.open .te-acc-label {
//   color: var(--cat-c, var(--accent));
// }
// .te-root .te-acc-chev {
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 11px;
//   color: var(--muted);
//   transition: transform .2s;
// }
// .te-root .te-acc-item.open .te-acc-chev {
//   transform: rotate(90deg);
//   color: var(--cat-c, var(--accent));
// }
// .te-root .te-acc-body {
//   padding: 14px 16px;
//   border-top: 1px solid var(--border);
// }

// /* ---------- MASTER-DETAIL ---------- */
// .te-root .te-md-wrap {
//   display: grid;
//   grid-template-columns: 320px 1fr;
//   grid-column: 1 / -1;
//   height: calc(100vh - 53px);
// }
// .te-root .te-md-list {
//   border-right: 1px solid var(--border);
//   background: var(--surface);
//   overflow-y: auto;
//   padding: 16px;
// }
// .te-root .te-md-row {
//   padding: 12px 14px;
//   border-radius: 6px;
//   cursor: pointer;
//   position: relative;
//   margin-bottom: 4px;
//   border-left: 3px solid var(--cat-c, var(--border));
// }
// .te-root .te-md-row:hover { background: var(--surface-alt); }
// .te-root .te-md-row.selected { background: var(--accent-soft); }
// .te-root .te-md-row h4 {
//   font-family: 'Crimson Pro', Georgia, serif;
//   font-size: 17px;
//   font-weight: 500;
//   margin: 0 0 3px;
//   color: var(--ink);
// }
// .te-root .te-md-row .te-md-cats {
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 10px;
//   color: var(--muted);
//   text-transform: uppercase;
// }
// .te-root .te-md-detail {
//   overflow-y: auto;
//   padding: 32px 40px;
// }
// .te-root .te-md-empty {
//   height: 100%;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   color: var(--muted);
//   font-style: italic;
// }

// /* ---------- FULL-PAGE DETAIL ---------- */
// .te-root .te-fp-detail {
//   padding: 24px 40px;
// }
// .te-root .te-fp-back {
//   background: transparent;
//   border: none;
//   color: var(--accent);
//   font-family: inherit;
//   font-size: 13px;
//   font-weight: 500;
//   cursor: pointer;
//   margin-bottom: 18px;
//   padding: 0;
//   display: inline-flex;
//   align-items: center;
//   gap: 6px;
// }

// /* ---------- MODAL ---------- */
// .te-root .te-modal-backdrop {
//   position: fixed; inset: 0;
//   background: rgba(15,23,42,0.55);
//   display: flex; justify-content: center; align-items: center;
//   padding: 20px;
//   z-index: 100;
//   opacity: 0;
//   pointer-events: none;
//   transition: opacity .2s;
// }
// .te-root .te-modal-backdrop.show {
//   opacity: 1;
//   pointer-events: auto;
// }
// .te-root .te-modal {
//   background: var(--surface);
//   border-radius: 12px;
//   max-width: 720px;
//   width: 100%;
//   max-height: 90vh;
//   overflow: hidden;
//   box-shadow: var(--shadow-lg);
//   position: relative;
//   display: flex;
//   flex-direction: column;
//   transform: translateY(20px);
//   transition: transform .2s;
// }
// .te-root .te-modal-backdrop.show .te-modal { transform: translateY(0); }
// .te-root .te-modal::before {
//   content: '';
//   position: absolute;
//   left: 0; top: 0; bottom: 0;
//   width: 4px;
//   background: var(--cat-c, var(--accent));
//   border-radius: 12px 0 0 12px;
// }

// /* ---------- DRAWER ---------- */
// .te-root .te-drawer-backdrop {
//   position: fixed; inset: 0;
//   background: rgba(15,23,42,0.3);
//   z-index: 80;
//   opacity: 0;
//   pointer-events: none;
//   transition: opacity .25s;
// }
// .te-root .te-drawer-backdrop.show {
//   opacity: 1;
//   pointer-events: auto;
// }
// .te-root .te-drawer {
//   position: fixed;
//   top: 0; right: 0; bottom: 0;
//   width: min(520px, 90vw);
//   background: var(--surface);
//   border-left: 1px solid var(--border);
//   box-shadow: -12px 0 40px rgba(15,23,42,0.15);
//   z-index: 90;
//   transform: translateX(100%);
//   transition: transform .3s;
//   display: flex;
//   flex-direction: column;
//   overflow: hidden;
// }
// .te-root .te-drawer.show { transform: translateX(0); }
// .te-root .te-drawer::before {
//   content: '';
//   position: absolute;
//   left: 0; top: 0; bottom: 0;
//   width: 4px;
//   background: var(--cat-c, var(--accent));
// }

// /* ---------- LIGHTBOX ---------- */
// .te-root .te-lightbox-backdrop {
//   position: fixed; inset: 0;
//   background: rgba(0,0,0,0.85);
//   display: flex; justify-content: center; align-items: center;
//   padding: 60px;
//   z-index: 100;
//   opacity: 0;
//   pointer-events: none;
//   transition: opacity .25s;
// }
// .te-root .te-lightbox-backdrop.show {
//   opacity: 1;
//   pointer-events: auto;
// }
// .te-root .te-lightbox {
//   background: var(--surface);
//   border-radius: 12px;
//   max-width: 900px;
//   width: 100%;
//   max-height: 90vh;
//   overflow: hidden;
//   box-shadow: var(--shadow-lg);
//   position: relative;
//   display: flex;
//   flex-direction: column;
// }
// .te-root .te-lightbox::before {
//   content: '';
//   position: absolute;
//   left: 0; top: 0; bottom: 0;
//   width: 4px;
//   background: var(--cat-c, var(--accent));
//   border-radius: 12px 0 0 12px;
// }
// .te-root .te-lb-nav {
//   position: fixed;
//   top: 50%;
//   transform: translateY(-50%);
//   background: rgba(255,255,255,0.1);
//   border: 1px solid rgba(255,255,255,0.2);
//   color: white;
//   width: 44px;
//   height: 44px;
//   border-radius: 50%;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   font-size: 20px;
//   z-index: 101;
// }
// .te-root .te-lb-nav.prev { left: 20px; }
// .te-root .te-lb-nav.next { right: 20px; }
// .te-root .te-lb-counter {
//   position: fixed;
//   top: 24px;
//   left: 50%;
//   transform: translateX(-50%);
//   color: rgba(255,255,255,0.7);
//   font-family: 'JetBrains Mono', monospace;
//   font-size: 12px;
//   z-index: 101;
// }

// /* ---------- RESPONSIVE ---------- */
// @media (max-width: 900px) {
//   .te-root .te-main { grid-template-columns: 1fr; }
//   .te-root .te-sidebar { display: none; }
// }
// `;



import React, { useState, useEffect, useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { processContent } from '../../../utils/contentProcessor';

// ============================================================
// PRIMITIVES (inlined — was MethodsExplorerPrimitives.jsx)
// ============================================================

function TeX({ tex, display = false }) {
  const html = useMemo(() => {
    if (!tex) return '';
    try {
      return katex.renderToString(String(tex), {
        displayMode: display,
        throwOnError: false
      });
    } catch (e) {
      return String(tex);
    }
  }, [tex, display]);
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

function Refs({ items, label = 'See' }) {
  if (!items || !items.length) return null;
  return (
    <div className="te-refs">
      <span className="te-refs-label">{label}</span>
      {items.map((ref, i) => (
        <React.Fragment key={i}>
          {i > 0 && <span className="te-refs-sep">·</span>}
          <a
            className={`te-refs-link${ref.external ? ' external' : ''}`}
            href={ref.url}
            target={ref.external ? '_blank' : undefined}
            rel={ref.external ? 'noopener noreferrer' : undefined}
          >
            {ref.text}
          </a>
        </React.Fragment>
      ))}
    </div>
  );
}

function InfoCell({ label, tone = 'gray', text, refs }) {
  return (
    <div className={`te-info-cell te-info-${tone}`}>
      <span className="te-label">{label}</span>
      <div className="te-info-text">{processContent(String(text || ''))}</div>
      {refs && refs.length > 0 && <Refs items={refs} />}
    </div>
  );
}

function AssumesCallout({ text, refs, label = 'Assumes' }) {
  return (
    <div className="te-assumes">
      <span className="te-label te-assumes-label">{label}</span>
      <span className="te-assumes-txt">{processContent(String(text || ''))}</span>
      {refs && refs.length > 0 && (
        <div className="te-assumes-refs">
          <Refs items={refs} />
        </div>
      )}
    </div>
  );
}

function NumberedSteps({ steps }) {
  if (!steps || !steps.length) return null;
  return (
    <div className="te-steps-table">
      {steps.map((s, i) => (
        <div key={i} className="te-step-row">
          <div className="te-step-num-cell">{i + 1}</div>
          <div className="te-step-title-cell">{processContent(String(s.title || ''))}</div>
          <div className="te-step-body-cell">{processContent(String(s.body || ''))}</div>
        </div>
      ))}
    </div>
  );
}

function SeeAlso({ items, label = 'See also' }) {
  if (!items || !items.length) return null;
  return (
    <div className="te-see-also">
      <div className="te-see-also-label">{label}</div>
      <ul className="te-see-also-list">
        {items.map((item, i) => (
          <li key={i}>
            <a
              className={item.external ? 'external' : ''}
              href={item.url}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
            >
              {item.text}
            </a>
            {item.note && (
              <span className="te-see-also-note"> &mdash; {item.note}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

const DEFAULT_COMPONENT_MAP = {
  TeX,
  Refs,
  InfoCell,
  AssumesCallout,
  NumberedSteps,
  SeeAlso
};

// ============================================================
// DEMO DATA (v8 schema)
// ============================================================
const DEMO_ITEMS = [
  {
    id: 1,
    name: 'Quadratic Formula',
    categories: ['Algebra', 'Quadratic equations'],
    tags: ['polynomial', 'roots'],
    summary: 'Takes the three coefficients of ax² + bx + c = 0 and returns both roots through a single fixed computation. No factoring, no case-splitting — one procedure that handles real, repeated, and complex roots uniformly.',
    statement: 'x = \\frac{-b \\pm \\sqrt{b^{2} - 4ac}}{2a}',
    whenToUse: {
      text: 'You have ax² + bx + c = 0 and need x. Reach for it when the equation doesn\'t factor cleanly, or when you want to know upfront whether the roots are real, repeated, or complex.',
      refs: [
        { text: 'Factoring', url: '/methods/factoring' },
        { text: 'Completing the square', url: '/methods/complete-square' }
      ]
    },
    notation: {
      text: 'a, b, c are the coefficients of ax² + bx + c = 0. The ± yields two roots; b² − 4ac is called the discriminant.',
      refs: [
        { text: 'Discriminant', url: 'https://en.wikipedia.org/wiki/Discriminant', external: true }
      ]
    },
    approach: 'Analytical',
    difficulty: 'Beginner',
    prereqs: 'Basic algebra',
    era: 'classical',
    year: -1800,
    fields: {
      procedure: [
        {
          component: 'AssumesCallout',
          props: {
            text: 'a ≠ 0 (otherwise the equation is linear, not quadratic). Coefficients are typically real; the formula still applies over ℂ, but the ± no longer separates the two roots as cleanly.',
            refs: [
              { text: 'Linear equations', url: '/methods/linear' },
              { text: 'Complex numbers', url: 'https://en.wikipedia.org/wiki/Complex_number', external: true }
            ]
          }
        },
        {
          component: 'NumberedSteps',
          props: {
            steps: [
              { title: 'Identify a, b, and c', body: 'Rewrite in standard form ax² + bx + c = 0, moving everything to one side. Read off the three coefficients — watch signs carefully.' },
              { title: 'Compute discriminant D = b² − 4ac', body: 'One number tells you the nature of the roots before you finish computing, catching sign errors early.' },
              { title: 'Classify roots from D', body: 'D > 0 → two real roots. D = 0 → one repeated. D < 0 → conjugate pair of complex roots.' },
              { title: 'Plug in and simplify', body: 'x = (−b ± √D) / 2a, both signs. Simplify the radical if possible.' }
            ]
          }
        },
        {
          component: 'SeeAlso',
          props: {
            items: [
              { text: 'Completing the square', url: '/methods/complete-square', note: 'equivalent method, more intuition' },
              { text: 'Vieta\'s formulas', url: '/methods/vieta', note: 'relate roots to coefficients directly' },
              { text: 'Quadratic formula on Wikipedia', url: 'https://en.wikipedia.org/wiki/Quadratic_formula', external: true }
            ]
          }
        }
      ],
      example: 'Solve 2x² − 4x − 6 = 0. Identify a=2, b=−4, c=−6. Discriminant D = 16 + 48 = 64. Then x = (4 ± 8)/4 → x = 3 or x = −1.',
      history: 'Known in geometric form to Babylonians ca. 1800 BCE; algebraic form appears in Brahmagupta (628 CE) and reached Europe via al-Khwarizmi.'
    }
  }
];

const DEFAULT_META_CHIPS = [
  { key: 'approach', label: 'Approach' },
  { key: 'difficulty', label: 'Difficulty' },
  { key: 'prereqs', label: 'Prereqs' }
];

const DEFAULT_SECONDARY_FACETS = [
  { key: 'categories', from: 'rest', label: 'Topics', multi: true },
  { key: 'era', label: 'Era' },
  { key: 'difficulty', label: 'Difficulty' },
  { key: 'tags', label: 'Tags', multi: true }
];

const MODE_OPTIONS = [
  { value: 'inline', label: 'Inline' },
  { value: 'modal', label: 'Modal' },
  { value: 'drawer', label: 'Drawer' },
  { value: 'split', label: 'Master-detail' },
  { value: 'page', label: 'Full page' },
  { value: 'lightbox', label: 'Lightbox' }
];

// One icon per open mode (24×24, stroke = currentColor).
const svgIcon = (children) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
const MODE_ICONS = {
  inline: svgIcon(<><rect x="3" y="4" width="8" height="7" rx="1.5" /><rect x="13" y="4" width="8" height="7" rx="1.5" /><rect x="3" y="13" width="18" height="7" rx="1.5" /></>),
  modal: svgIcon(<><rect x="3" y="4" width="18" height="16" rx="2" opacity="0.35" /><rect x="7" y="8" width="10" height="8" rx="1.5" /></>),
  drawer: svgIcon(<><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M14 4v16" /></>),
  split: svgIcon(<><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M9 4v16M5.5 8h1.5M5.5 11h1.5M5.5 14h1.5" /></>),
  page: svgIcon(<><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></>),
  lightbox: svgIcon(<><rect x="6" y="5" width="12" height="14" rx="1.5" /><path d="M3 9l-1 3 1 3M21 9l1 3-1 3" /></>),
};

// ============================================================
// HELPERS
// ============================================================
function cap(s) {
  if (!s) return '';
  const str = String(s);
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function isPresent(v) {
  if (v == null) return false;
  if (typeof v === 'string') return v.trim() !== '';
  if (Array.isArray(v)) return v.length > 0;
  if (typeof v === 'object') return Object.keys(v).length > 0;
  return true;
}

function fieldText(v) {
  if (v == null) return '';
  if (typeof v === 'string') return v;
  if (typeof v === 'object' && typeof v.text === 'string') return v.text;
  return '';
}

function fieldRefs(v) {
  if (v && typeof v === 'object' && Array.isArray(v.refs)) return v.refs;
  return null;
}

function facetValuesForItem(item, facet) {
  if (facet.key === 'categories' && facet.from === 'rest') {
    return (item.categories || []).slice(1).filter(isPresent);
  }
  const raw = item[facet.key];
  if (!isPresent(raw)) return [];
  if (Array.isArray(raw)) return raw.filter(isPresent);
  return [raw];
}

function allFacetValues(items, facet) {
  const counts = {};
  items.forEach(it => {
    facetValuesForItem(it, facet).forEach(v => {
      const k = String(v);
      counts[k] = (counts[k] || 0) + 1;
    });
  });
  return Object.keys(counts).sort().map(v => ({ value: v, count: counts[v] }));
}

function allPrimaryCategories(items) {
  const counts = {};
  items.forEach(it => {
    const p = (it.categories || [])[0];
    if (isPresent(p)) counts[p] = (counts[p] || 0) + 1;
  });
  return Object.keys(counts).sort().map(v => ({ value: v, count: counts[v] }));
}

function renderFieldBody(value, componentMap, keyPrefix = 'b') {
  if (!isPresent(value)) return null;
  if (React.isValidElement(value)) return value;
  if (typeof value === 'function') return value();
  if (Array.isArray(value)) {
    return value.map((item, i) => (
      <React.Fragment key={`${keyPrefix}-${i}`}>
        {renderFieldBody(item, componentMap, `${keyPrefix}-${i}`)}
      </React.Fragment>
    ));
  }
  if (value && typeof value === 'object' && typeof value.component === 'string') {
    const Comp = componentMap && componentMap[value.component];
    if (!Comp) {
      return (
        <div className="te-missing-component">
          Missing component: {value.component}
        </div>
      );
    }
    return <Comp {...(value.props || {})} />;
  }
  if (typeof value !== 'string') return null;
  return <div className="te-tab-prose">{processContent(value)}</div>;
}

function getFieldEntries(item) {
  if (!item || !item.fields || typeof item.fields !== 'object') return [];
  return Object.entries(item.fields).filter(([, v]) => isPresent(v));
}

// ============================================================
// MAIN COMPONENT
// ============================================================
function MethodsExplorer({
  items = DEMO_ITEMS,
  title = 'Methods Explorer',
  searchPlaceholder = 'Search...',
  primarySidebarLabel = 'Category',
  secondaryFacets = DEFAULT_SECONDARY_FACETS,
  summaryField = 'summary',
  statementField = 'statement',
  whenToUseField = 'whenToUse',
  notationField = 'notation',
  metaChips = DEFAULT_META_CHIPS,
  componentMap: userComponentMap,
  defaultView = 'tabs'
}) {
  const componentMap = useMemo(
    () => ({ ...DEFAULT_COMPONENT_MAP, ...(userComponentMap || {}) }),
    [userComponentMap]
  );

  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState(() => new Set());
  const [secFilters, setSecFilters] = useState({});
  const [sort, setSort] = useState('name');
  const [mode, setMode] = useState('inline');
  const [openId, setOpenId] = useState(null);
  const [expandedId, setExpandedId] = useState(null);
  const [activeTab, setActiveTab] = useState(null);
  const [viewMode, setViewMode] = useState(defaultView === 'accordion' ? 'accordion' : 'tabs');
  const [openAcc, setOpenAcc] = useState(() => new Set());
  const toggleAcc = (k) => setOpenAcc((prev) => { const n = new Set(prev); if (n.has(k)) n.delete(k); else n.add(k); return n; });

  const primaries = useMemo(() => allPrimaryCategories(items), [items]);

  const facetsWithValues = useMemo(
    () => secondaryFacets
      .map(f => ({ ...f, values: allFacetValues(items, f) }))
      .filter(f => f.values.length > 0),
    [items, secondaryFacets]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter(item => {
      const primary = (item.categories || [])[0];
      if (catFilter.size > 0 && (!isPresent(primary) || !catFilter.has(primary))) return false;
      for (const facet of secondaryFacets) {
        const set = secFilters[facet.label];
        if (set && set.size > 0) {
          const vals = facetValuesForItem(item, facet).map(String);
          if (!vals.some(v => set.has(v))) return false;
        }
      }
      if (q) {
        const hay = [
          item.name,
          fieldText(item[summaryField]),
          fieldText(item[statementField]),
          ...(item.categories || []),
          ...(item.tags || [])
        ].filter(isPresent).join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [items, search, catFilter, secFilters, secondaryFacets, summaryField, statementField]);

  const sorted = useMemo(() => {
    const arr = [...filtered];
    arr.sort((a, b) => {
      if (sort === 'name') return String(a.name || '').localeCompare(String(b.name || ''));
      const ay = a.year != null ? Number(a.year) : 0;
      const by = b.year != null ? Number(b.year) : 0;
      if (sort === 'year-asc') return ay - by;
      return by - ay;
    });
    return arr;
  }, [filtered, sort]);

  useEffect(() => {
    const activeId = mode === 'inline' ? expandedId : openId;
    if (activeId == null) { setActiveTab(null); return; }
    const item = items.find(i => i.id === activeId);
    if (!item) return;
    const entries = getFieldEntries(item);
    setActiveTab(entries.length > 0 ? entries[0][0] : null);
  }, [openId, expandedId, mode, items]);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') {
        if (openId != null) setOpenId(null);
        if (expandedId != null) setExpandedId(null);
      }
      if (mode === 'lightbox' && openId != null) {
        if (e.key === 'ArrowLeft') stepLightbox(-1);
        if (e.key === 'ArrowRight') stepLightbox(1);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  });

  // Open an item from the address: page#item-id expands that item in inline mode and scrolls to it.
  useEffect(() => {
    const go = () => {
      const id = decodeURIComponent((window.location.hash || '').slice(1));
      if (!id || !items.some(i => i.id === id)) return;
      setSearch('');
      setCatFilter(new Set());
      setSecFilters({});
      setMode('inline');
      setOpenId(null);
      setExpandedId(id);
      // Scroll after the cards have settled: the card that was open closes and the list shrinks.
      [80, 350].forEach((ms) => setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ block: 'start' });
      }, ms));
    };
    go();
    window.addEventListener('hashchange', go);
    return () => window.removeEventListener('hashchange', go);
  }, [items]);

  useEffect(() => {
    const overlayOpen = (mode === 'modal' || mode === 'drawer' || mode === 'lightbox') && openId != null;
    if (overlayOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = prev; };
    }
  }, [mode, openId]);

  const hasAnyFilter = search !== '' || catFilter.size > 0 ||
    Object.values(secFilters).some(s => s && s.size > 0);

  function togglePrimary(value) {
    const next = new Set(catFilter);
    if (next.has(value)) next.delete(value); else next.add(value);
    setCatFilter(next);
  }

  function toggleSecondary(facetLabel, value) {
    const cur = secFilters[facetLabel] || new Set();
    const next = new Set(cur);
    if (next.has(value)) next.delete(value); else next.add(value);
    setSecFilters({ ...secFilters, [facetLabel]: next });
  }

  function clearAll() {
    setSearch('');
    setCatFilter(new Set());
    setSecFilters({});
  }

  function openItem(id) {
    if (mode === 'inline') {
      setExpandedId(prev => prev === id ? null : id);
    } else {
      setOpenId(id);
    }
  }

  function closeOverlay() { setOpenId(null); }

  function changeMode(newMode) {
    setOpenId(null);
    setExpandedId(null);
    setMode(newMode);
  }

  function stepLightbox(dir) {
    if (!sorted.length) return;
    const idx = sorted.findIndex(i => i.id === openId);
    if (idx < 0) return;
    const nextIdx = (idx + dir + sorted.length) % sorted.length;
    setOpenId(sorted[nextIdx].id);
  }

  function renderMetaChips(item) {
    const chips = (metaChips || []).filter(m => isPresent(item[m.key]));
    if (chips.length === 0) return null;
    return (
      <div className="te-meta-chips">
        {chips.map(m => (
          <div key={m.key} className="te-chip">
            <span className="te-label">{m.label || m.key}</span>
            <div className="te-chip-val">{String(item[m.key])}</div>
          </div>
        ))}
      </div>
    );
  }

  function renderStatementZone(item) {
    const stmt = item[statementField];
    const wtu = item[whenToUseField];
    const nota = item[notationField];
    const hasAny = isPresent(stmt) || isPresent(wtu) || isPresent(nota);
    if (!hasAny) return null;

    return (
      <div className="te-statement-zone">
        {isPresent(stmt) && (
          <div className="te-statement-box">
            <span className="te-label te-stmt-label">Statement</span>
            <div className="te-stmt-math">
              <TeX tex={stmt} display />
            </div>
          </div>
        )}
        {(isPresent(wtu) || isPresent(nota)) && (
          <div className="te-split-info">
            {isPresent(wtu) && (
              <InfoCell
                label="When to use"
                tone="blue"
                text={fieldText(wtu)}
                refs={fieldRefs(wtu)}
              />
            )}
            {isPresent(nota) && (
              <InfoCell
                label="Notation"
                tone="gray"
                text={fieldText(nota)}
                refs={fieldRefs(nota)}
              />
            )}
          </div>
        )}
      </div>
    );
  }

  function renderTabs(item) {
    const entries = getFieldEntries(item);
    if (entries.length === 0) return null;
    const currentTab = (activeTab && item.fields && isPresent(item.fields[activeTab]))
      ? activeTab
      : entries[0][0];

    const switchBar = (
      <div className="te-view-switch-bar">
        <span className="te-label">View</span>
        <div className="te-view-switch">
          <button className={viewMode === 'tabs' ? 'active' : ''} onClick={(e) => { e.stopPropagation(); setViewMode('tabs'); }} type="button">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="M3 10h18M9 5v5" /></svg>
            Tabs
          </button>
          <button className={viewMode === 'accordion' ? 'active' : ''} onClick={(e) => { e.stopPropagation(); setViewMode('accordion'); }} type="button">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="5" rx="1" /><rect x="3" y="11" width="18" height="9" rx="1" /></svg>
            Accordion
          </button>
        </div>
      </div>
    );

    if (viewMode === 'accordion') {
      return (
        <div className="te-tabs-area">
          {switchBar}
          <div className="te-acc-list">
            {entries.map(([k, v]) => {
              const isOpen = openAcc.has(k);
              return (
                <div key={k} className={`te-acc-item${isOpen ? ' open' : ''}`}>
                  <button className="te-acc-header" onClick={(e) => { e.stopPropagation(); toggleAcc(k); }} type="button">
                    <span className="te-acc-label">{cap(k)}</span>
                    <span className="te-acc-chev">&#9656;</span>
                  </button>
                  {isOpen && <div className="te-acc-body">{renderFieldBody(v, componentMap, `acc-${k}`)}</div>}
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    return (
      <div className="te-tabs-area">
        {switchBar}
        <div className="te-tab-bar">
          {entries.map(([k]) => (
            <button
              key={k}
              className={`te-tab${currentTab === k ? ' active' : ''}`}
              onClick={(e) => { e.stopPropagation(); setActiveTab(k); }}
              type="button"
            >
              {cap(k)}
            </button>
          ))}
        </div>
        <div className="te-tab-content">
          {currentTab && renderFieldBody(item.fields[currentTab], componentMap, `tab-${currentTab}`)}
        </div>
      </div>
    );
  }

  function renderDetailContent(item) {
    if (!item) return null;
    const cats = item.categories || [];
    return (
      <div className="te-detail-v8">
        <div className="te-detail-header">
          <div className="te-detail-header-left">
            {cats.length > 0 && (
              <div className="te-cats">
                {cats.map(c => <span key={c} className="te-badge">{c}</span>)}
              </div>
            )}
            <h2 className="te-detail-title">{item.name || 'Untitled'}</h2>
            {isPresent(item[summaryField]) && (
              <div className="te-detail-summary">{processContent(String(item[summaryField]))}</div>
            )}
          </div>
          {renderMetaChips(item)}
        </div>

        {renderStatementZone(item)}

        {renderTabs(item)}
      </div>
    );
  }

  function renderDetailFull(item, withClose) {
    return (
      <>
        {withClose && (
          <button className="te-detail-close" onClick={closeOverlay} type="button">×</button>
        )}
        {renderDetailContent(item)}
      </>
    );
  }

  function renderCardPreview(item) {
    const cats = item.categories || [];
    const tags = item.tags || [];
    const stmt = item[statementField];
    return (
      <div className="te-card-preview">
        {cats.length > 0 && (
          <div className="te-cats">
            {cats.map(c => <span key={c} className="te-badge">{c}</span>)}
          </div>
        )}
        <h3 className="te-card-title">{item.name || 'Untitled'}</h3>
        {isPresent(stmt) && (
          <div className="te-card-stmt"><TeX tex={stmt} display /></div>
        )}
        {isPresent(item[summaryField]) && (
          <div className="te-card-summary">{processContent(String(item[summaryField]))}</div>
        )}
        {tags.length > 0 && (
          <div className="te-card-tags">
            {tags.slice(0, 4).map(t => (
              <span key={t} className="te-card-tag">{t}</span>
            ))}
          </div>
        )}
      </div>
    );
  }

  function renderCard(item) {
    const expanded = mode === 'inline' && expandedId === item.id;
    return (
      <article
        key={item.id}
        id={item.id}
        style={{ scrollMarginTop: 110 }}
        className={`te-card${expanded ? ' expanded' : ''}`}
        onClick={() => !expanded && openItem(item.id)}
      >
        {expanded ? (
          <div className="te-card-detail" onClick={(e) => e.stopPropagation()}>
            {renderDetailContent(item)}
          </div>
        ) : (
          renderCardPreview(item)
        )}
        <div className="te-card-cta-row">
          <button
            className="te-card-cta"
            type="button"
            onClick={(e) => { e.stopPropagation(); openItem(item.id); }}
          >
            <span>{expanded ? 'Collapse' : 'View details'}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </article>
    );
  }

  function renderSidebar() {
    if (primaries.length === 0) return null;
    return (
      <aside className="te-sidebar">
        <div className="te-filter-group">
          <h3>{primarySidebarLabel}</h3>
          <ul className="te-filter-list">
            {primaries.map(({ value, count }) => {
              const active = catFilter.has(value);
              return (
                <li
                  key={value}
                  className={`te-filter-item${active ? ' active' : ''}`}
                  onClick={() => togglePrimary(value)}
                >
                  <span className="te-filter-dot"></span>
                  <span className="te-filter-label">{value}</span>
                  <span className="te-filter-freq">{count}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </aside>
    );
  }

  function renderSecondaryBar() {
    if (facetsWithValues.length === 0 && !hasAnyFilter) return null;
    return (
      <div className="te-secondary-bar">
        {facetsWithValues.map(facet => {
          const set = secFilters[facet.label] || new Set();
          return (
            <div className="te-sec-facet" key={facet.label}>
              <div className="te-sec-facet-label">{facet.label}</div>
              <div className="te-sec-chip-row">
                {facet.values.map(({ value, count }) => {
                  const active = set.has(value);
                  return (
                    <button
                      key={value}
                      className={`te-sec-chip${active ? ' active' : ''}`}
                      onClick={() => toggleSecondary(facet.label, value)}
                      type="button"
                    >
                      <span>{value}</span>
                      <span className="te-sec-chip-n">{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
        {hasAnyFilter && (
          <button className="te-clear-all-btn" onClick={clearAll} type="button">
            Clear all
          </button>
        )}
      </div>
    );
  }

  function renderMasterDetail() {
    const item = openId != null ? items.find(i => i.id === openId) : null;
    return (
      <div className="te-md-wrap">
        <div className="te-md-list">
          {sorted.map(it => {
            const sel = openId === it.id ? ' selected' : '';
            const cats = it.categories || [];
            return (
              <div
                key={it.id}
                className={`te-md-row${sel}`}
                onClick={() => setOpenId(it.id)}
              >
                <h4>{it.name || 'Untitled'}</h4>
                {cats.length > 0 && (
                  <div className="te-md-cats">{cats.join(' · ')}</div>
                )}
              </div>
            );
          })}
        </div>
        <div className="te-md-detail">
          {item ? renderDetailContent(item) : (
            <div className="te-md-empty">Select an item from the list.</div>
          )}
        </div>
      </div>
    );
  }

  function renderFullPageDetail() {
    const item = openId != null ? items.find(i => i.id === openId) : null;
    if (!item) return null;
    return (
      <div className="te-fp-detail">
        <button className="te-fp-back" onClick={closeOverlay} type="button">
          ← Back to list
        </button>
        {renderDetailContent(item)}
      </div>
    );
  }

  function renderModalOverlay() {
    const item = (mode === 'modal' && openId != null) ? items.find(i => i.id === openId) : null;
    return (
      <div
        className={`te-modal-backdrop${item ? ' show' : ''}`}
        onClick={(e) => { if (e.currentTarget === e.target) closeOverlay(); }}
      >
        <div className="te-modal">
          {item && renderDetailFull(item, true)}
        </div>
      </div>
    );
  }

  function renderDrawerOverlay() {
    const item = (mode === 'drawer' && openId != null) ? items.find(i => i.id === openId) : null;
    return (
      <>
        <div className={`te-drawer-backdrop${item ? ' show' : ''}`} onClick={closeOverlay} />
        <div className={`te-drawer${item ? ' show' : ''}`}>
          {item && renderDetailFull(item, true)}
        </div>
      </>
    );
  }

  function renderLightboxOverlay() {
    const item = (mode === 'lightbox' && openId != null) ? items.find(i => i.id === openId) : null;
    const idx = item ? sorted.findIndex(i => i.id === item.id) : -1;
    return (
      <div
        className={`te-lightbox-backdrop${item ? ' show' : ''}`}
        onClick={(e) => { if (e.currentTarget === e.target) closeOverlay(); }}
      >
        {item && (
          <>
            <span className="te-lb-counter">{idx + 1} / {sorted.length}</span>
            <button className="te-lb-nav prev"
              onClick={(e) => { e.stopPropagation(); stepLightbox(-1); }}
              type="button">‹</button>
            <button className="te-lb-nav next"
              onClick={(e) => { e.stopPropagation(); stepLightbox(1); }}
              type="button">›</button>
          </>
        )}
        <div className="te-lightbox">
          {item && renderDetailFull(item, true)}
        </div>
      </div>
    );
  }

  const mainClass = [
    'te-main',
    mode === 'split' ? 'split' : '',
    mode === 'page' ? 'page' : '',
    (mode === 'page' && openId != null) ? 'in-detail' : ''
  ].filter(Boolean).join(' ');

  return (
    <div className="te-root">
      <style dangerouslySetInnerHTML={{ __html: CSS_TEXT }} />

      <header className="te-top">
        <h1>{title}</h1>
        <div className="te-search-wrap">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder={searchPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="te-mode-picker">
          <span className="te-mode-picker-label">Open as</span>
          <div className="te-mode-switch" role="radiogroup" aria-label="Open as">
            {MODE_OPTIONS.map(o => (
              <button
                key={o.value}
                type="button"
                role="radio"
                aria-checked={mode === o.value}
                aria-label={o.label}
                title={o.label}
                className={mode === o.value ? 'active' : ''}
                onClick={() => changeMode(o.value)}
              >
                {MODE_ICONS[o.value]}
                <span className="te-mode-text">{o.label}</span>
              </button>
            ))}
          </div>
        </div>
        <span className="te-count">{sorted.length} / {items.length}</span>
      </header>

      <main className={mainClass}>
        {mode !== 'split' && mode !== 'page' && renderSidebar()}

        {mode === 'split' ? (
          renderMasterDetail()
        ) : (
          <div className="te-right-col">
            {mode !== 'page' && renderSecondaryBar()}

            {!(mode === 'page' && openId != null) && (
              <section className="te-results">
                <div className="te-results-header">
                  <h2><span className="te-num">{sorted.length}</span> results</h2>
                  <div className="te-sort">
                    Sort
                    <select value={sort} onChange={(e) => setSort(e.target.value)}>
                      <option value="name">Name (A–Z)</option>
                      <option value="year-asc">Year (oldest)</option>
                      <option value="year-desc">Year (newest)</option>
                    </select>
                  </div>
                </div>
                <div className="te-grid">
                  {sorted.map(renderCard)}
                </div>
              </section>
            )}

            {mode === 'page' && openId != null && renderFullPageDetail()}
          </div>
        )}
      </main>

      {renderModalOverlay()}
      {renderDrawerOverlay()}
      {renderLightboxOverlay()}
    </div>
  );
}

export default MethodsExplorer;

// ============================================================
// STYLES (v8 palette)
// ============================================================
const CSS_TEXT = `
.te-root {
  --bg: #f8fafc;
  --surface: #ffffff;

  --gray-50:  #f9fafb;
  --gray-100: #f3f4f6;
  --gray-200: #e5e7eb;
  --gray-300: #d1d5db;
  --gray-500: #6b7280;
  --gray-600: #4b5563;
  --gray-700: #374151;
  --gray-800: #1f2937;

  --ink: #0f172a;
  --ink-soft: #475569;
  --muted: #94a3b8;

  --blue:      #2563eb;
  --blue-50:   #eff6ff;
  --blue-100:  #dbeafe;
  --blue-200:  #bfdbfe;
  --blue-800:  #1e40af;

  --red:      #dc2626;
  --red-50:   #fef2f2;
  --red-200:  #fecaca;
  --red-800:  #991b1b;
  --red-900:  #7f1d1d;

  --topbar-bg: #173c94;
  --topbar-ink: #f1f5f9;

  --serif: 'Crimson Pro', Georgia, serif;
  --sans: 'DM Sans', system-ui, sans-serif;
  --mono: 'JetBrains Mono', monospace;

  font-family: var(--sans);
  background: var(--bg);
  color: var(--ink);
  min-height: 100vh;
}
.te-root *, .te-root *::before, .te-root *::after { box-sizing: border-box; }

.te-root .te-top {
  background: var(--topbar-bg); color: var(--topbar-ink);
  padding: 14px 32px; display: flex; align-items: center; gap: 18px;
  position: sticky; top: 0; z-index: 50;
}
.te-root .te-top h1 { font-size: 19px; font-weight: 600; margin: 0; }
.te-root .te-search-wrap { flex: 1; max-width: 480px; position: relative; margin-left: 18px; }
.te-root .te-search-wrap input {
  width: 100%; padding: 9px 14px 9px 38px;
  border: 1px solid rgba(255,255,255,0.14);
  background: rgba(255,255,255,0.06); color: var(--topbar-ink);
  border-radius: 6px; font-family: inherit; font-size: 13px; outline: none;
}
.te-root .te-search-wrap input::placeholder { color: rgba(241,245,249,0.55); }
.te-root .te-search-wrap svg {
  position: absolute; left: 12px; top: 50%; transform: translateY(-50%);
  color: rgba(241,245,249,0.55); width: 16px; height: 16px;
}
.te-root .te-mode-picker { display: flex; align-items: center; gap: 8px; }
.te-root .te-mode-picker-label {
  font-family: var(--mono); font-size: 9.5px; text-transform: uppercase;
  letter-spacing: 0.08em; color: rgba(241,245,249,0.55);
}
.te-root .te-mode-switch {
  display: inline-flex; align-items: stretch;
  background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.18);
  border-radius: 7px; padding: 2px; gap: 2px;
}
.te-root .te-mode-switch button {
  display: inline-flex; align-items: center; gap: 6px;
  background: transparent; border: none; border-radius: 5px;
  color: rgba(241,245,249,0.7); font-family: inherit; font-size: 12px;
  padding: 5px 8px; cursor: pointer; transition: background .15s, color .15s;
}
.te-root .te-mode-switch button:hover { background: rgba(255,255,255,0.10); color: var(--topbar-ink); }
.te-root .te-mode-switch button.active { background: var(--topbar-ink); color: var(--topbar-bg); font-weight: 600; }
.te-root .te-mode-switch button:focus-visible { outline: 2px solid #93c5fd; outline-offset: 1px; }
.te-root .te-mode-switch svg { width: 15px; height: 15px; flex: none; }
/* Only the active mode shows its name; the others show it as a tooltip. */
.te-root .te-mode-switch .te-mode-text { display: none; white-space: nowrap; }
.te-root .te-mode-switch button.active .te-mode-text { display: inline; }
@media (max-width: 720px) {
  .te-root .te-mode-picker-label { display: none; }
  .te-root .te-mode-switch button.active .te-mode-text { display: none; }
}
.te-root .te-count {
  margin-left: auto; font-family: var(--mono);
  font-size: 12px; color: rgba(241,245,249,0.55);
}

.te-root .te-main {
  display: grid; grid-template-columns: 260px 1fr;
  max-width: 1400px; margin: 0 auto;
}
.te-root .te-main.split { grid-template-columns: 1fr; }
.te-root .te-main.split .te-right-col,
.te-root .te-main.split .te-secondary-bar,
.te-root .te-main.split .te-sidebar { display: none; }
.te-root .te-main.page.in-detail .te-sidebar,
.te-root .te-main.page.in-detail .te-secondary-bar,
.te-root .te-main.page.in-detail .te-grid,
.te-root .te-main.page.in-detail .te-results-header { display: none; }
.te-root .te-main.page.in-detail { grid-template-columns: 1fr; }

.te-root .te-sidebar {
  border-right: 1px solid var(--gray-200); background: var(--surface);
  padding: 22px 18px 60px; min-height: calc(100vh - 53px);
  position: sticky; top: 53px; align-self: start;
  max-height: calc(100vh - 53px); overflow-y: auto;
}
.te-root .te-filter-group h3 {
  font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em;
  color: var(--muted); margin: 0 0 12px; font-weight: 600;
  font-family: var(--mono);
}
.te-root .te-filter-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 2px; }
.te-root .te-filter-item {
  display: flex; align-items: center; gap: 10px; padding: 7px 8px;
  border-radius: 6px; cursor: pointer; font-size: 13.5px; color: var(--ink-soft);
}
.te-root .te-filter-item:hover { background: var(--gray-100); }
.te-root .te-filter-item.active { background: var(--blue-50); color: var(--ink); font-weight: 500; }
.te-root .te-filter-dot {
  width: 12px; height: 12px; border-radius: 3px;
  border: 1.5px solid var(--gray-300); flex-shrink: 0; position: relative;
}
.te-root .te-filter-item.active .te-filter-dot { background: var(--blue); border-color: var(--blue); }
.te-root .te-filter-item.active .te-filter-dot::after {
  content: ''; position: absolute; left: 2px; top: 0;
  width: 4px; height: 7px; border: solid white;
  border-width: 0 2px 2px 0; transform: rotate(45deg);
}
.te-root .te-filter-label { flex: 1; }
.te-root .te-filter-freq { font-family: var(--mono); font-size: 11px; color: var(--muted); }

.te-root .te-right-col { min-width: 0; display: flex; flex-direction: column; }

.te-root .te-secondary-bar {
  background: var(--surface); border-bottom: 1px solid var(--gray-200);
  padding: 14px 24px; display: flex; flex-wrap: wrap; gap: 22px; align-items: flex-start;
}
.te-root .te-sec-facet { display: flex; flex-direction: column; gap: 6px; }
.te-root .te-sec-facet-label {
  font-family: var(--mono); font-size: 9.5px; text-transform: uppercase;
  letter-spacing: 0.1em; color: var(--muted);
}
.te-root .te-sec-chip-row { display: flex; flex-wrap: wrap; gap: 5px; }
.te-root .te-sec-chip {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 5px 11px; border: 1px solid var(--gray-200); border-radius: 999px;
  background: var(--surface); font-size: 12px; color: var(--ink-soft);
  cursor: pointer; font-family: inherit;
}
.te-root .te-sec-chip:hover { border-color: var(--gray-300); }
.te-root .te-sec-chip.active { background: var(--blue); color: white; border-color: var(--blue); }
.te-root .te-sec-chip-n { font-family: var(--mono); font-size: 10px; opacity: 0.7; }
.te-root .te-clear-all-btn {
  margin-left: auto; background: transparent;
  border: 1px dashed var(--gray-300); border-radius: 6px;
  padding: 6px 12px; color: var(--ink-soft); font-family: inherit;
  font-size: 12px; cursor: pointer; align-self: center;
}

.te-root .te-results { min-width: 0; padding: 24px; }
.te-root .te-results-header {
  display: flex; align-items: baseline; gap: 12px;
  margin-bottom: 18px; padding-bottom: 16px; border-bottom: 1px solid var(--gray-200);
}
.te-root .te-results-header h2 { font-size: 15px; font-weight: 500; margin: 0; }
.te-root .te-num { font-family: var(--mono); color: var(--blue); }
.te-root .te-sort {
  margin-left: auto; font-size: 13px; color: var(--muted);
  display: flex; align-items: center; gap: 8px;
}
.te-root .te-sort select {
  font-family: inherit; font-size: 13px; padding: 5px 8px;
  border: 1px solid var(--gray-200); border-radius: 4px;
  background: var(--surface); color: var(--ink);
}
.te-root .te-grid {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}

.te-root .te-cats { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 10px; }
.te-root .te-badge {
  font-family: var(--mono); font-size: 10px; font-weight: 600;
  text-transform: uppercase; letter-spacing: 0.08em;
  padding: 3px 8px; border-radius: 3px;
  background: var(--blue-100); color: var(--blue-800);
}

.te-root .te-label {
  font-family: var(--mono); font-size: 10px; font-weight: 600;
  text-transform: uppercase; letter-spacing: 0.09em; color: var(--gray-600);
}

.te-root .te-card {
  background: var(--surface); border: 1px solid var(--gray-200);
  border-left: 3px solid var(--blue); border-radius: 8px;
  display: flex; flex-direction: column; position: relative;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.05);
  cursor: pointer;
  transition: border-color .15s, box-shadow .15s, transform .15s;
}
.te-root .te-card:not(.expanded):hover {
  box-shadow: 0 2px 4px rgba(0,0,0,0.06), 0 12px 28px rgba(0,0,0,0.08);
  transform: translateY(-2px);
}
.te-root .te-card-preview {
  padding: 16px 18px 0;
  display: flex; flex-direction: column; gap: 10px; flex: 1;
}
.te-root .te-card-title {
  font-family: var(--serif); font-size: 22px; font-weight: 500;
  margin: 2px 0 0; line-height: 1.2; color: var(--ink);
}
.te-root .te-card-stmt {
  padding: 6px 0; font-size: 15px; text-align: center;
  color: var(--ink);
  max-width: 100%; overflow-x: auto; overflow-y: hidden;
}
/* A long formula scrolls inside the card instead of spilling out of it. */
.te-root .te-card-stmt .katex-display { margin: 0.4em 0; }
.te-root .te-card-summary {
  font-size: 13px; color: var(--ink-soft); line-height: 1.5;
  display: -webkit-box; -webkit-line-clamp: 3;
  -webkit-box-orient: vertical; overflow: hidden;
}
.te-root .te-card-tags { display: flex; flex-wrap: wrap; gap: 5px; }
.te-root .te-card-tag {
  font-family: var(--mono); font-size: 10.5px; color: var(--muted);
  padding: 2px 6px; background: var(--gray-100); border-radius: 3px;
}
.te-root .te-card-cta-row { padding: 12px 16px 14px; margin-top: auto; }
.te-root .te-card-cta {
  width: 100%; display: flex; align-items: center; justify-content: center;
  gap: 8px; padding: 8px 12px;
  background: var(--gray-100); border: 1px solid var(--gray-200); border-radius: 6px;
  color: var(--ink-soft); font-family: inherit; font-size: 12px;
  font-weight: 500; cursor: pointer;
}
.te-root .te-card-cta:hover {
  background: var(--blue-50); color: var(--blue); border-color: var(--blue-200);
}
.te-root .te-card-cta svg { width: 13px; height: 13px; }
.te-root .te-card.expanded {
  grid-column: 1 / -1; cursor: default; transform: none;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08), 0 24px 60px rgba(0,0,0,0.14);
}
.te-root .te-card-detail { padding: 0; }

.te-root .te-detail-v8 { display: flex; flex-direction: column; }
.te-root .te-detail-header {
  padding: 22px 28px 18px;
  display: grid; grid-template-columns: minmax(0, 1fr) auto;
  gap: 24px; align-items: start;
}
.te-root .te-detail-header-left { min-width: 0; }
.te-root .te-detail-title {
  font-family: var(--serif); font-size: 30px; font-weight: 500;
  line-height: 1.1; margin: 0 0 8px; color: var(--ink);
}
.te-root .te-detail-summary {
  font-size: 14px; color: var(--ink-soft); line-height: 1.55;
  max-width: 62ch; margin: 0;
}
.te-root .te-meta-chips {
  display: grid; grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px; min-width: 340px;
}
.te-root .te-chip {
  padding: 7px 11px; background: var(--gray-100);
  border: 1px solid var(--gray-200); border-radius: 5px;
}
.te-root .te-chip .te-label { display: block; margin-bottom: 2px; color: var(--gray-600); }
.te-root .te-chip-val { font-size: 13px; color: var(--ink); font-weight: 500; }

.te-root .te-statement-zone {
  background: var(--blue-50);
  border-top: 1px solid var(--blue-100);
  border-bottom: 1px solid var(--blue-100);
  padding: 20px 28px 22px;
  display: flex; flex-direction: column; gap: 12px;
}
.te-root .te-statement-box {
  background: var(--surface); border: 1px solid var(--blue-100);
  border-left: 3px solid var(--blue); border-radius: 4px;
  padding: 14px 20px 16px;
}
.te-root .te-stmt-label { color: var(--blue); }
.te-root .te-stmt-math {
  text-align: center; padding: 12px 0 4px;
  font-size: 22px; color: var(--ink);
  max-width: 100%; overflow-x: auto; overflow-y: hidden;
}
.te-root .te-split-info {
  display: grid; grid-template-columns: 1fr 1fr; gap: 12px;
}
.te-root .te-info-cell {
  border-radius: 4px; padding: 12px 14px;
  display: flex; flex-direction: column;
}
.te-root .te-info-blue {
  background: var(--blue-100); border: 1px solid var(--blue-200);
  border-left: 3px solid var(--blue);
}
.te-root .te-info-blue .te-label { color: var(--blue-800); }
.te-root .te-info-blue .te-info-text { color: var(--blue-800); }
.te-root .te-info-gray {
  background: var(--gray-100); border: 1px solid var(--gray-200);
  border-left: 3px solid var(--gray-500);
}
.te-root .te-info-gray .te-label { color: var(--gray-700); }
.te-root .te-info-gray .te-info-text { color: var(--gray-700); }
.te-root .te-info-cell > .te-label { margin-bottom: 5px; }
.te-root .te-info-text { font-size: 13px; line-height: 1.55; }

.te-root .te-refs {
  margin-top: 10px; padding-top: 8px;
  border-top: 1px dashed rgba(15, 23, 42, 0.10);
  display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 8px;
}
.te-root .te-refs-label {
  font-family: var(--mono); font-size: 9.5px; font-weight: 600;
  text-transform: uppercase; letter-spacing: 0.09em;
  color: var(--gray-500); margin-right: 4px;
}
.te-root .te-refs-link {
  font-size: 12px; color: var(--blue); text-decoration: none;
  border-bottom: 1px solid var(--blue-100);
  transition: border-color .15s, color .15s; white-space: nowrap;
}
.te-root .te-refs-link:hover { border-bottom-color: var(--blue); color: var(--blue-800); }
.te-root .te-refs-link.external::after {
  content: ' ↗'; font-size: 0.82em; opacity: 0.7; letter-spacing: -0.05em;
}
.te-root .te-refs-sep { color: var(--gray-300); font-size: 11px; }

.te-root .te-info-blue .te-refs { border-top-color: rgba(30, 64, 175, 0.15); }
.te-root .te-info-blue .te-refs-label { color: var(--blue-800); opacity: 0.7; }
.te-root .te-info-blue .te-refs-link {
  color: var(--blue-800); border-bottom-color: rgba(30, 64, 175, 0.25);
}
.te-root .te-info-blue .te-refs-link:hover {
  border-bottom-color: var(--blue-800); color: var(--blue);
}

.te-root .te-assumes .te-refs { border-top-color: rgba(127, 29, 29, 0.15); }
.te-root .te-assumes .te-refs-label { color: var(--red-900); opacity: 0.7; }
.te-root .te-assumes .te-refs-link {
  color: var(--red-900); border-bottom-color: rgba(127, 29, 29, 0.25);
}
.te-root .te-assumes .te-refs-link:hover {
  border-bottom-color: var(--red); color: var(--red);
}

.te-root .te-tabs-area { display: flex; flex-direction: column; }
.te-root .te-tab-bar {
  display: flex; padding: 0 28px; background: var(--surface);
  border-bottom: 1px solid var(--gray-200); overflow-x: auto; gap: 2px;
}
.te-root .te-tab {
  background: transparent; border: none; padding: 12px 14px;
  font-family: var(--mono); font-size: 10.5px;
  text-transform: uppercase; letter-spacing: 0.08em;
  color: var(--gray-500); border-bottom: 2px solid transparent;
  margin-bottom: -1px; cursor: pointer; white-space: nowrap;
  font-weight: 500; transition: color .15s;
}
.te-root .te-tab:hover { color: var(--gray-700); }
.te-root .te-tab.active {
  color: var(--blue); border-bottom-color: var(--blue); font-weight: 600;
}
.te-root .te-tab-content {
  padding: 20px 28px 26px; background: var(--surface);
}
.te-root .te-view-switch-bar {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 12px 28px 10px; background: var(--surface);
}
.te-root .te-view-switch {
  display: inline-flex; border: 1px solid var(--gray-200); border-radius: 6px; overflow: hidden; background: var(--surface);
}
.te-root .te-view-switch button {
  font-family: inherit; font-size: 11.5px; padding: 5px 11px; background: transparent; border: none;
  color: var(--ink-soft); cursor: pointer; border-right: 1px solid var(--gray-200);
  display: inline-flex; align-items: center; gap: 5px;
}
.te-root .te-view-switch button:last-child { border-right: none; }
.te-root .te-view-switch button.active { background: var(--ink); color: var(--surface); }
.te-root .te-view-switch svg { width: 12px; height: 12px; }
.te-root .te-acc-list { display: flex; flex-direction: column; gap: 8px; padding: 4px 28px 26px; background: var(--surface); }
.te-root .te-acc-item { border: 1px solid var(--gray-200); border-radius: 8px; overflow: hidden; background: var(--surface); }
.te-root .te-acc-item.open { border-color: var(--blue); }
.te-root .te-acc-header {
  width: 100%; display: flex; align-items: center; justify-content: space-between;
  padding: 11px 14px; background: var(--gray-50); border: none; cursor: pointer; font-family: inherit; text-align: left;
}
.te-root .te-acc-item.open .te-acc-header { background: var(--blue-50); }
.te-root .te-acc-label {
  font-family: var(--mono); font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; font-weight: 600; color: var(--ink-soft);
}
.te-root .te-acc-item.open .te-acc-label { color: var(--blue); }
.te-root .te-acc-chev { font-size: 11px; color: var(--muted); transition: transform .2s; }
.te-root .te-acc-item.open .te-acc-chev { transform: rotate(90deg); color: var(--blue); }
.te-root .te-acc-body { padding: 14px 16px; border-top: 1px solid var(--gray-200); }
.te-root .te-tab-prose { font-size: 13.5px; color: var(--ink-soft); line-height: 1.6; }

.te-root .te-assumes {
  background: var(--red-50); border: 1px solid var(--red-200);
  border-left: 3px solid var(--red); border-radius: 4px;
  padding: 10px 14px;
  display: grid; grid-template-columns: auto 1fr;
  column-gap: 12px; align-items: start; margin-bottom: 20px;
}
.te-root .te-assumes-label { color: var(--red-900); min-width: 70px; padding-top: 2px; }
.te-root .te-assumes-txt { font-size: 13px; color: var(--red-800); line-height: 1.55; }
.te-root .te-assumes-refs { grid-column: 2 / 3; margin-top: 8px; }

.te-root .te-steps-table {
  border: 1px solid var(--gray-200); border-radius: 4px;
  overflow: hidden; background: var(--surface);
}
.te-root .te-step-row {
  display: grid; grid-template-columns: 42px minmax(0, 1fr) minmax(0, 1.8fr);
  border-bottom: 1px solid var(--gray-200);
}
.te-root .te-step-row:last-child { border-bottom: none; }
.te-root .te-step-num-cell {
  display: flex; align-items: center; justify-content: center;
  background: var(--blue-50); color: var(--blue-800);
  font-family: var(--mono); font-size: 13px; font-weight: 600;
  border-right: 1px solid var(--gray-200);
}
.te-root .te-step-title-cell {
  padding: 12px 16px; font-size: 13.5px; font-weight: 600;
  color: var(--ink); border-right: 1px solid var(--gray-200);
  display: flex; align-items: center;
}
.te-root .te-step-body-cell {
  padding: 12px 16px; font-size: 13px;
  color: var(--ink-soft); line-height: 1.55;
}

.te-root .te-see-also {
  margin-top: 22px; padding: 14px 16px;
  background: var(--gray-100); border: 1px solid var(--gray-200);
  border-radius: 4px;
}
.te-root .te-see-also-label {
  font-family: var(--mono); font-size: 10px; font-weight: 600;
  text-transform: uppercase; letter-spacing: 0.09em;
  color: var(--gray-600); margin-bottom: 10px;
}
.te-root .te-see-also-list {
  list-style: none; padding: 0; margin: 0;
  display: flex; flex-direction: column; gap: 6px;
}
.te-root .te-see-also-list li {
  font-size: 13px; color: var(--ink-soft); line-height: 1.5;
  display: flex; gap: 8px; align-items: baseline;
}
.te-root .te-see-also-list li::before {
  content: '→'; color: var(--gray-500); font-size: 12px; flex-shrink: 0;
}
.te-root .te-see-also-list a {
  font-weight: 500; color: var(--blue); text-decoration: none;
  border-bottom: 1px solid var(--blue-100);
}
.te-root .te-see-also-list a:hover { border-bottom-color: var(--blue); color: var(--blue-800); }
.te-root .te-see-also-list a.external::after {
  content: ' ↗'; font-size: 0.82em; opacity: 0.7; letter-spacing: -0.05em;
}
.te-root .te-see-also-note { color: var(--gray-500); font-size: 12.5px; }

.te-root .te-missing-component {
  padding: 8px 12px; background: #fef2f2; color: #dc2626;
  border: 1px dashed #fca5a5; border-radius: 4px;
  font-family: var(--mono); font-size: 12px;
}

.te-root .te-detail-close {
  position: absolute; top: 12px; right: 14px;
  width: 30px; height: 30px; border: none; background: transparent;
  color: var(--muted); font-size: 22px; cursor: pointer;
  border-radius: 6px; display: flex; align-items: center; justify-content: center;
  z-index: 3;
}
.te-root .te-detail-close:hover { background: var(--gray-100); color: var(--ink); }

.te-root .te-md-wrap {
  display: grid; grid-template-columns: 320px 1fr;
  grid-column: 1 / -1; height: calc(100vh - 53px);
}
.te-root .te-md-list {
  border-right: 1px solid var(--gray-200); background: var(--surface);
  overflow-y: auto; padding: 16px;
}
.te-root .te-md-row {
  padding: 12px 14px; border-radius: 6px; cursor: pointer;
  margin-bottom: 4px; border-left: 3px solid var(--gray-200);
}
.te-root .te-md-row:hover { background: var(--gray-100); }
.te-root .te-md-row.selected {
  background: var(--blue-50); border-left-color: var(--blue);
}
.te-root .te-md-row h4 {
  font-family: var(--serif); font-size: 17px; font-weight: 500;
  margin: 0 0 3px; color: var(--ink);
}
.te-root .te-md-cats {
  font-family: var(--mono); font-size: 10px;
  color: var(--muted); text-transform: uppercase;
}
.te-root .te-md-detail { overflow-y: auto; }
.te-root .te-md-empty {
  height: 100%; display: flex; align-items: center; justify-content: center;
  color: var(--muted); font-style: italic;
}

.te-root .te-fp-detail { padding: 0; }
.te-root .te-fp-back {
  background: transparent; border: none; color: var(--blue);
  font-family: inherit; font-size: 13px; font-weight: 500;
  cursor: pointer; margin: 20px 28px 8px; padding: 0;
  display: inline-flex; align-items: center; gap: 6px;
}

.te-root .te-modal-backdrop {
  position: fixed; inset: 0; background: rgba(15,23,42,0.55);
  display: flex; justify-content: center; align-items: center;
  padding: 20px; z-index: 100; opacity: 0; pointer-events: none;
  transition: opacity .2s;
}
.te-root .te-modal-backdrop.show { opacity: 1; pointer-events: auto; }
.te-root .te-modal {
  background: var(--surface); border-radius: 12px;
  max-width: 900px; width: 100%; max-height: 90vh;
  overflow: auto; box-shadow: 0 24px 60px rgba(15,23,42,0.20);
  position: relative;
  transform: translateY(20px); transition: transform .2s;
}
.te-root .te-modal-backdrop.show .te-modal { transform: translateY(0); }

.te-root .te-drawer-backdrop {
  position: fixed; inset: 0; background: rgba(15,23,42,0.3);
  z-index: 80; opacity: 0; pointer-events: none; transition: opacity .25s;
}
.te-root .te-drawer-backdrop.show { opacity: 1; pointer-events: auto; }
.te-root .te-drawer {
  position: fixed; top: 0; right: 0; bottom: 0;
  width: min(640px, 92vw); background: var(--surface);
  border-left: 1px solid var(--gray-200);
  box-shadow: -12px 0 40px rgba(15,23,42,0.15);
  z-index: 90; transform: translateX(100%); transition: transform .3s;
  overflow: auto;
}
.te-root .te-drawer.show { transform: translateX(0); }

.te-root .te-lightbox-backdrop {
  position: fixed; inset: 0; background: rgba(0,0,0,0.85);
  display: flex; justify-content: center; align-items: center;
  padding: 60px; z-index: 100; opacity: 0; pointer-events: none;
  transition: opacity .25s;
}
.te-root .te-lightbox-backdrop.show { opacity: 1; pointer-events: auto; }
.te-root .te-lightbox {
  background: var(--surface); border-radius: 12px;
  max-width: 960px; width: 100%; max-height: 90vh;
  overflow: auto; box-shadow: 0 24px 60px rgba(0,0,0,0.4);
  position: relative;
}
.te-root .te-lb-nav {
  position: fixed; top: 50%; transform: translateY(-50%);
  background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2);
  color: white; width: 44px; height: 44px; border-radius: 50%;
  cursor: pointer; display: flex; align-items: center; justify-content: center;
  font-size: 20px; z-index: 101;
}
.te-root .te-lb-nav.prev { left: 20px; }
.te-root .te-lb-nav.next { right: 20px; }
.te-root .te-lb-counter {
  position: fixed; top: 24px; left: 50%; transform: translateX(-50%);
  color: rgba(255,255,255,0.7); font-family: var(--mono);
  font-size: 12px; z-index: 101;
}

@media (max-width: 900px) {
  .te-root .te-main { grid-template-columns: 1fr; }
  .te-root .te-sidebar { display: none; }
  .te-root .te-detail-header { grid-template-columns: 1fr; }
  .te-root .te-meta-chips { grid-template-columns: repeat(2, 1fr); min-width: 0; }
  .te-root .te-split-info { grid-template-columns: 1fr; }
  .te-root .te-step-row { grid-template-columns: 42px 1fr; }
  .te-root .te-step-body-cell { grid-column: 1 / -1; border-top: 1px solid var(--gray-200); }
}
`;