// Graph Studio — the Illustration shell (build time)
//
// A frozen picture for a lesson page, made from a saved scene. Call it
// only inside getStaticProps: it uses the engine, and the page then
// ships plain SVG.
//
// Saved scenes are kept in app/api/db/repositories/saved-scenes/<subject>.json,
// one file per subject, each a list of records. JSON has no Infinity, so
// an end of an axis stretch that runs on for ever is written "Infinity"
// or "-Infinity".
//
// A saved scene is a record:
//   { id: 'parabola-vertex',            stable, never reused
//     title: 'The vertex of a parabola',
//     subject: 'algebra',
//     concept: 'vertex of a parabola',
//     tool: 'calculator' | 'explorer',  which tool "Open in …" leads to
//     scene: { expressions: [...], view: {...} },
//     annotations: [...],               optional marks (points, lines, areas)
//     width, height,                    optional, default 440 × 300
//     usedOn: [{ page: '/algebra/quadratics', section: 'vertex' }] }
//
// Any shell's export window has a tab "Save as illustration" that writes
// such a record from what is on screen.
//
//   import { illustrationFrame } from '@/app/components/graph-studio/illustration-build';
//   export async function getStaticProps() {
//     return { props: { vertexUnit: illustrationFrame(record, { caption: '…', text: '…', tools }) } };
//   }
//   // on the page, as its own content item:
//   <div dangerouslySetInnerHTML={{ __html: vertexUnit }} />
//
// The picture is placed with the site's existing frame (demoUnitFrame),
// so the diagrams gallery keeps reading it without change. The same
// record always gives the same picture, character for character.

import { createScene, compileScene, sceneToSVG, sceneHash } from './engine/index.js';
import { getTheme } from './themes/themes.js';
import demoUnitFrame from '../demo-unit/demoUnitFrame.js';

// Drawn at 440 px with 13 px labels: on a phone the frame shrinks it to
// about 340 px and the labels stay readable (about 10 px).
export const ILLUSTRATION_SIZE = { width: 440, height: 300 };
const ILLUSTRATION_THEME = { base: 'lesson', fontSize: 13, curveWidth: 2.75, axisWidth: 1.5 };

const REQUIRED = ['id', 'title', 'subject', 'concept', 'scene'];

// Problems in a list of saved scenes: missing fields, repeated ids, rows
// that cannot be read, pictures that would not repeat.
export function checkIllustrations(records) {
  const problems = [];
  const seen = new Map();
  for (const r of records || []) {
    const name = r && r.id ? r.id : '(no id)';
    for (const k of REQUIRED) if (!r || r[k] === undefined || r[k] === '') problems.push(`${name}: ${k} is missing`);
    if (!r || !r.id) continue;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(r.id)) problems.push(`${name}: the id should be lowercase words joined by -`);
    if (seen.has(r.id)) problems.push(`${name}: the id is used twice`);
    seen.set(r.id, true);
    if (!Array.isArray(r.usedOn) || !r.usedOn.length) problems.push(`${name}: usedOn is empty (no page uses it)`);
    if (r.scene) {
      const compiled = compileScene(createScene(r.scene));
      for (const [id, row] of Object.entries(compiled.rows)) if (row.kind === 'error') problems.push(`${name}: row ${id} cannot be read (${row.error})`);
      if (illustration(r).svg !== illustration(r).svg) problems.push(`${name}: the picture is not the same twice`);
    }
  }
  return problems;
}

// The pages a saved scene appears on, so that changing it shows which pages change.
export function whereUsed(records, id) {
  const r = (records || []).find(x => x.id === id);
  return r ? (r.usedOn || []).map(u => `${u.page}${u.section ? '#' + u.section : ''}`) : [];
}

// "Infinity" and "-Infinity" from a JSON file back to numbers
function revive(annotations) {
  return (annotations || []).map(a => {
    const out = { ...a };
    for (const k of Object.keys(out)) {
      if (out[k] === 'Infinity') out[k] = Infinity;
      else if (out[k] === '-Infinity') out[k] = -Infinity;
    }
    return out;
  });
}

// The picture of one saved scene.
//   options: { theme, width, height }  (theme: a theme name or overrides; default the lesson colours)
export function illustration(record, options = {}) {
  const width = options.width || record.width || ILLUSTRATION_SIZE.width;
  const height = options.height || record.height || ILLUSTRATION_SIZE.height;
  const theme = getTheme(options.theme || ILLUSTRATION_THEME);
  const scene = createScene({ ...record.scene, settings: { ...(record.scene.settings || {}), theme: 'lesson' } });
  const alt = record.title;
  const svg = sceneToSVG(scene, theme, { width, height, annotations: revive(record.annotations), title: alt });
  return { id: record.id, svg, width, height, alt, hash: sceneHash(scene) };
}

// The picture in the site's frame, with its text and one "Open in …" link.
//   o: { caption, text, tools: { calculator: '/…', explorer: '/…' }, linkText, textAfterLink, theme, link }
// The link names the saved scene by its id (…?scene=<id>), so the tool
// page must be given the saved scenes (loadSavedScenes in saved-scenes.js).
// link: 'packed' puts the whole scene in the link instead.
// The text is HTML as for demoUnitFrame: no $…$ math there.
export function illustrationFrame(record, o = {}) {
  const pic = illustration(record, { theme: o.theme });
  const tool = record.tool || 'calculator';
  const base = o.tools && o.tools[tool];
  // the style lets the frame shrink the picture to a phone's width (demoUnitFrame rewrites it)
  const svg = pic.svg.replace('<svg ', `<svg data-scene-id="${record.id}" role="img" aria-label="${record.title.replace(/"/g, '&quot;')}" style="display:block;max-width:100%;height:auto" `);
  return demoUnitFrame({
    svg,
    caption: o.caption || record.title,
    text: o.text || '',
    href: base ? (o.link === 'packed' ? base + pic.hash : `${base}?scene=${encodeURIComponent(record.id)}`) : undefined,
    linkText: o.linkText || `Open in ${tool === 'explorer' ? 'Explorer' : 'Calculator'}`,
    textAfterLink: o.textAfterLink
  });
}
