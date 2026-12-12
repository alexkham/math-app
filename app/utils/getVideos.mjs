// getVideos.mjs — server only (uses fs). Call it from getStaticProps.
// Reads app/api/db/videos/<section>.videos.json and turns a video into the `media`
// object the widgets take. See app/api/db/videos/README.md.
//
//   getVideos('functions', ['key-a', 'key-b'])  → { 'key-a': media, 'key-b': media }
//   getVideo('functions', 'key-a')              → media | null
//   attachFactVideos(factsData)                 → factsData, each fact that has `video: '<key>'`
//                                                 gets `media` (section comes from hubPath)

import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const THUMBS = path.join(ROOT, 'public', 'video-thumbnails');

const readSection = (section) => {
  const file = path.join(ROOT, 'app', 'api', 'db', 'videos', `${section}.videos.json`);
  if (!fs.existsSync(file)) return {};
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8')).videos || {};
  } catch (e) {
    console.warn(`[videos] cannot read ${file}: ${e.message}`);
    return {};
  }
};

const toMedia = (key, v) => {
  if (!v || !v.youtube) return null;
  const short = v.kind === 'short';
  const media = {
    key,
    type: 'youtube',
    id: v.youtube,
    url: short ? `https://www.youtube.com/shorts/${v.youtube}` : `https://youtu.be/${v.youtube}`,
    shape: short ? 'tall' : 'wide',
    title: v.title || '',
    duration: v.duration || '',
  };
  if (fs.existsSync(path.join(THUMBS, `${v.youtube}.webp`))) media.poster = `/video-thumbnails/${v.youtube}.webp`;
  if (Array.isArray(v.chapters) && v.chapters.length) media.chapters = v.chapters;
  return media;
};

export const getVideos = (section, keys = []) => {
  const all = readSection(section);
  const out = {};
  keys.forEach((key) => {
    const media = toMedia(key, all[key]);
    if (media) out[key] = media;
    else console.warn(`[videos] "${key}" is not in ${section}.videos.json`);
  });
  return out;
};

export const getVideo = (section, key) => getVideos(section, [key])[key] || null;

export const attachFactVideos = (data) => {
  const facts = data.facts || [];
  const keys = facts.map((f) => f.video).filter(Boolean);
  if (!keys.length) return data;
  const section = String(data.hubPath || '').split('/').filter(Boolean)[0];
  const videos = getVideos(section, keys);
  return { ...data, facts: facts.map((f) => (f.video && videos[f.video] ? { ...f, media: videos[f.video] } : f)) };
};
