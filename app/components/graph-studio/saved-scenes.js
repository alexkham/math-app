// Graph Studio — the site's saved scenes, for getStaticProps only
//
// Every file in app/api/db/repositories/saved-scenes/ (one per subject)
// is a list of saved-scene records; see illustration-build.js for what a
// record holds. A tool page passes them to its shell so that a link such
// as /calculator?scene=parabola-vertex opens that scene:
//
//   import { loadSavedScenes } from '@/app/components/graph-studio/saved-scenes';
//   export async function getStaticProps() { return { props: { savedScenes: loadSavedScenes() } }; }
//   <CalculatorShell savedScenes={savedScenes} />
//
// Uses the file system: never import it into code that runs in the browser.

import fs from 'fs';
import path from 'path';

const FOLDER = path.join(process.cwd(), 'app', 'api', 'db', 'repositories', 'saved-scenes');

export function loadSavedScenes() {
  let files = [];
  try { files = fs.readdirSync(FOLDER).filter(f => f.endsWith('.json')).sort(); } catch { return []; }
  const out = [];
  for (const f of files) {
    const list = JSON.parse(fs.readFileSync(path.join(FOLDER, f), 'utf8'));
    if (Array.isArray(list)) out.push(...list);
  }
  return out;
}

// only what a tool needs to open a scene: id, title and the scene itself
export function savedScenesForTools(records = loadSavedScenes()) {
  return records.map(r => ({ id: r.id, title: r.title, scene: r.scene }));
}
