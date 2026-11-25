// writeRuntimeFiles.js – SERVER ONLY. Import it only inside getStaticProps
// (pages/learning-paths/index.jsx and pages/learning-paths/[path].jsx).
//
// Writes the files the browser reads, so that no page bundle has to carry path data:
//   public/learning-paths/<id>.json    everything the docked guide needs for one path
//   public/learning-paths/index.json   short list of all paths for the palette and the hub
//
// Safe to call many times: a file is rewritten only when its content changed.
// public/learning-paths/ is generated – it is listed in .gitignore.

import fs from 'fs';
import path from 'path';
import { paths, totalMinutes } from './index';

const OUT_DIR = path.join(process.cwd(), 'public', 'learning-paths');

function writeIfChanged(file, text) {
  if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === text) return false;
  fs.writeFileSync(file, text);
  return true;
}

/** One path as the guide needs it: no SEO fields. */
export function runtimePath(learningPath) {
  const { seo, indexed, ...rest } = learningPath;
  return { ...rest, totalMinutes: totalMinutes(learningPath) };
}

/** One path as the palette and the hub cards need it. */
export function listEntry(learningPath) {
  return {
    id: learningPath.id,
    title: learningPath.title,
    subject: learningPath.subject,
    level: learningPath.level,
    tier: learningPath.tier,
    intent: learningPath.intent,
    totalMinutes: totalMinutes(learningPath),
    steps: learningPath.steps
      .filter((step) => step.track !== 'extended')
      .map((step) => ({ id: step.id, title: step.title })),
  };
}

export function writeRuntimeFiles() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  let written = 0;
  for (const learningPath of paths) {
    const file = path.join(OUT_DIR, `${learningPath.id}.json`);
    if (writeIfChanged(file, JSON.stringify(runtimePath(learningPath)))) written += 1;
  }
  if (writeIfChanged(path.join(OUT_DIR, 'index.json'), JSON.stringify(paths.map(listEntry)))) written += 1;
  return written;
}
