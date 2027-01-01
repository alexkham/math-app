// Drawings of the gallery figures that the page itself did not send.
// Answer: { "<figure id>": ["<svg ...>", ...], ... }
import fs from 'fs';
import path from 'path';
import { FIRST_FIGURES } from '@/app/components/diagrams-explorer/diagramsSplit';

const DIR = path.join(process.cwd(), 'app', 'api', 'db', 'repositories', 'diagrams');
const cache = new Map();

export default function handler(req, res) {
  const subject = String(req.query.subject || '');
  if (!/^[a-z][a-z-]*$/.test(subject)) return res.status(400).json({ error: 'bad subject' });
  const file = path.join(DIR, `${subject}.json`);
  if (!fs.existsSync(file)) return res.status(404).json({ error: 'not found' });
  const mtime = fs.statSync(file).mtimeMs;
  let hit = cache.get(subject);
  if (!hit || hit.mtime !== mtime) {
    const data = JSON.parse(fs.readFileSync(file, 'utf8'));
    const out = {};
    data.items.slice(FIRST_FIGURES).forEach((it) => { out[it.id] = it.svgs; });
    hit = { mtime, body: JSON.stringify(out) };
    cache.set(subject, hit);
  }
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.setHeader('X-Robots-Tag', 'noindex');
  return res.status(200).send(hit.body);
}
