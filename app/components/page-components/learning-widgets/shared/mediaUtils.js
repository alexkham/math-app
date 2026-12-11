// mediaUtils.js
// Helpers for the media a FactWidget can hold. No components here.
//
//   resolveMedia(media)        prop → normalized media object, or null
//   mediaNoun(m)               'video' | 'image' | 'demo' | 'content'
//   mediaActionLabel(m)        'Watch' | 'Look' | 'Try it' | 'Explore'
//   isPlayable(m)              YouTube or a video file
//   canEmbed(m)                has a source another site can load
//   embedCode(m, opts)         the HTML another site pastes
//   shareUrl(m, start)         the link for "Copy link"
//   youtubeSrc(m, opts)        player iframe src (youtube-nocookie)
//   posterUrls(m)              thumbnails to try, best first
//   parseTime('1:30')          → 90
//   toSeconds(90 | '1:30')     → 90
//   formatTime(90)             → '1:30'
//   loadYouTubeApi()           → Promise of window.YT (loaded once)
//   toggleFullscreen(el), isFullscreen(), copyText(text), hostOf(url)
//
// The `media` prop
//   'https://www.youtube.com/shorts/…'      a link: YouTube, a video file, an image, or any page (iframe)
//   <MyVisualTool />                         any React element
//   { type, src, url, id, content, shape, ratio, title, caption, duration, start, poster, alt, label, fit, allow }
//     type      'youtube' | 'video' | 'image' | 'iframe' | 'component'   (found from the source when not given)
//     shape     'wide' 16:9 | 'tall' 9:16 | 'square' 1:1 | 'auto' natural height
//     ratio     any CSS ratio, e.g. '4/3'; sets the shape too (taller than wide → 'tall')
//     content   the React element, for type 'component'

import { isValidElement } from 'react';

const YT_ID = '[A-Za-z0-9_-]{11}';
const VIDEO_EXT = /\.(mp4|webm|ogg|ogv|mov|m4v)(\?|#|$)/i;
const IMAGE_EXT = /\.(png|jpe?g|gif|webp|avif|svg)(\?|#|$)/i;
const SHAPES = ['wide', 'tall', 'square', 'auto'];
const SHAPE_RATIO = { wide: '16/9', tall: '9/16', square: '1/1' };

export const parseYouTube = (input) => {
  const s = String(input || '').trim();
  if (!s) return null;
  if (new RegExp(`^${YT_ID}$`).test(s)) return { id: s, isShort: false };
  const short = s.match(new RegExp(`youtube\\.com/shorts/(${YT_ID})`));
  if (short) return { id: short[1], isShort: true };
  const m = s.match(new RegExp(`youtu\\.be/(${YT_ID})`))
    || s.match(new RegExp(`youtube(?:-nocookie)?\\.com/.*[?&]v=(${YT_ID})`))
    || s.match(new RegExp(`youtube(?:-nocookie)?\\.com/(?:embed|live)/(${YT_ID})`));
  return m ? { id: m[1], isShort: false } : null;
};

// '4/3', '4:3', '1.5' → { css: '4/3', value: 1.333 }
const parseRatio = (ratio) => {
  if (!ratio) return null;
  const s = String(ratio).trim();
  const parts = s.split(/[/:]/).map(Number);
  const value = parts.length === 2 ? parts[0] / parts[1] : parts[0];
  if (!value || !Number.isFinite(value)) return null;
  return { css: parts.length === 2 ? `${parts[0]}/${parts[1]}` : String(value), value };
};

export const resolveMedia = (media) => {
  if (!media) return null;
  if (isValidElement(media)) media = { type: 'component', content: media };
  const m = typeof media === 'string' ? { src: media } : { ...media };
  const source = m.src || m.url || '';

  let type = m.type;
  let youtube = null;
  if (!type || type === 'youtube') {
    youtube = parseYouTube(m.id || source);
    if (youtube) type = 'youtube';
  }
  if (!type) {
    if (m.content) type = 'component';
    else if (VIDEO_EXT.test(source)) type = 'video';
    else if (IMAGE_EXT.test(source)) type = 'image';
    else if (source) type = 'iframe';
  }
  if (!type || (type === 'youtube' && !youtube)) return null;
  if (type === 'component' && !m.content) return null;
  if (type !== 'component' && type !== 'youtube' && !source) return null;

  const ratio = parseRatio(m.ratio);
  let shape = SHAPES.includes(m.shape) ? m.shape : null;
  if (m.format === 'short') shape = 'tall';
  if (m.format === 'wide') shape = 'wide';
  if (!shape && ratio) shape = ratio.value < 0.95 ? 'tall' : ratio.value > 1.05 ? 'wide' : 'square';
  if (!shape) {
    if (type === 'youtube') shape = youtube.isShort ? 'tall' : 'wide';
    else if (type === 'video' || type === 'iframe') shape = 'wide';
    else shape = 'auto';
  }

  return {
    type,
    shape,
    ratio: ratio ? ratio.css : (SHAPE_RATIO[shape] || null),
    id: youtube ? youtube.id : '',
    src: source,
    content: m.content || null,
    title: m.title || '',
    caption: m.caption || '',
    duration: m.duration || '',
    start: Number(m.start) || 0,
    poster: m.poster || '',
    alt: m.alt || m.title || '',
    label: m.label !== undefined ? m.label : null,
    fit: m.fit || (type === 'image' ? 'contain' : 'cover'),
    allow: m.allow || '',
  };
};

export const isPlayable = (m) => Boolean(m) && (m.type === 'youtube' || m.type === 'video');

export const canEmbed = (m) => Boolean(m) && m.type !== 'component';

export const mediaNoun = (m) => {
  if (!m) return 'content';
  if (isPlayable(m)) return 'video';
  if (m.type === 'image') return 'image';
  if (m.type === 'iframe') return 'demo';
  return 'content';
};

export const mediaActionLabel = (m) => {
  if (!m) return '';
  if (isPlayable(m)) return 'Watch';
  if (m.type === 'image') return 'Look';
  if (m.type === 'iframe') return 'Try it';
  return 'Explore';
};

// Tag on the media corner: SHORT / VIDEO by default, nothing for the rest. `label` overrides.
export const mediaTag = (m) => {
  if (m.label !== null) return m.label;
  if (m.type === 'youtube') return m.shape === 'tall' ? 'SHORT' : 'VIDEO';
  if (m.type === 'video') return 'VIDEO';
  return '';
};

export const youtubeSrc = (m, { autoplay = true, start = m.start, privacy = true } = {}) => {
  const q = ['rel=0', 'playsinline=1'];
  if (autoplay) q.push('autoplay=1');
  if (start) q.push(`start=${start}`);
  return `https://www.${privacy ? 'youtube-nocookie' : 'youtube'}.com/embed/${m.id}?${q.join('&')}`;
};

export const posterUrls = (m) => {
  if (m.poster) return [m.poster];
  if (m.type !== 'youtube') return [];
  const base = `https://i.ytimg.com/vi/${m.id}`;
  return m.shape === 'tall'
    ? [`${base}/oardefault.jpg`, `${base}/hqdefault.jpg`]
    : [`${base}/maxresdefault.jpg`, `${base}/hqdefault.jpg`];
};

export const absoluteUrl = (src) => {
  if (!src || typeof window === 'undefined') return src || '';
  try { return new URL(src, window.location.href).href; } catch (e) { return src; }
};

export const shareUrl = (m, start = 0) => {
  if (m.type === 'youtube') {
    return m.shape === 'tall'
      ? `https://www.youtube.com/shorts/${m.id}`
      : `https://youtu.be/${m.id}${start ? `?t=${start}` : ''}`;
  }
  return absoluteUrl(m.src);
};

// Large / Small widths (px) per shape; 'responsive' fills its container up to Large.
export const EMBED_WIDTHS = {
  wide: { L: 640, S: 400 },
  tall: { L: 360, S: 270 },
  square: { L: 480, S: 320 },
  auto: { L: 640, S: 400 },
};

const attr = (s) => String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;');

export const embedCode = (m, { width = 'responsive', start = 0 } = {}) => {
  const w = EMBED_WIDTHS[m.shape] || EMBED_WIDTHS.wide;
  const size = width === 'responsive' ? `width:100%;max-width:${w.L}px` : `width:${w[width]}px;max-width:100%`;
  const ratio = m.ratio || (m.type === 'iframe' ? '16/9' : null);
  const box = `${size};${ratio ? `aspect-ratio:${ratio};` : ''}height:auto;border:0;border-radius:12px`;
  const title = attr(`${m.title || 'LearnMathClass'}${m.title ? ' | LearnMathClass' : ''}`);

  if (m.type === 'youtube') {
    const src = `https://www.youtube-nocookie.com/embed/${m.id}?rel=0${start ? `&start=${start}` : ''}`;
    return `<iframe src="${src}"\n  title="${title}"\n  style="${box}"\n  loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
  }
  if (m.type === 'video') {
    const src = absoluteUrl(m.src) + (start ? `#t=${start}` : '');
    const poster = m.poster ? ` poster="${attr(absoluteUrl(m.poster))}"` : '';
    return `<video src="${attr(src)}"${poster}\n  title="${title}"\n  style="${box};background:#000"\n  controls preload="metadata" playsinline></video>`;
  }
  if (m.type === 'image') {
    return `<img src="${attr(absoluteUrl(m.src))}"\n  alt="${attr(m.alt)}"\n  style="${size};height:auto;border-radius:12px"\n  loading="lazy">`;
  }
  return `<iframe src="${attr(absoluteUrl(m.src))}"\n  title="${title}"\n  style="${box}"\n  loading="lazy" allow="fullscreen"></iframe>`;
};

export const parseTime = (text) => {
  const parts = String(text || '').trim().split(':').map((p) => Number(p));
  if (!parts.length || parts.some((n) => Number.isNaN(n) || n < 0)) return 0;
  return parts.reduce((acc, n) => acc * 60 + n, 0);
};

// A number of seconds, or 'm:ss' / 'h:mm:ss'.
export const toSeconds = (value) => (typeof value === 'number' ? Math.max(0, value) : parseTime(value));

export const formatTime = (seconds) => {
  const t = Math.max(0, Math.floor(Number(seconds) || 0));
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const s = String(t % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`;
};

// YouTube's IFrame Player API, loaded once per page. Needed only to seek and read the time.
let ytApiPromise = null;
export const loadYouTubeApi = () => {
  if (typeof window === 'undefined') return Promise.reject(new Error('no window'));
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (!ytApiPromise) {
    ytApiPromise = new Promise((resolve, reject) => {
      const previous = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof previous === 'function') previous();
        resolve(window.YT);
      };
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => { ytApiPromise = null; reject(new Error('YouTube API failed to load')); };
      document.head.appendChild(script);
    });
  }
  return ytApiPromise;
};

export const isFullscreen = () => (typeof document !== 'undefined')
  && Boolean(document.fullscreenElement || document.webkitFullscreenElement);

export const toggleFullscreen = (el) => {
  if (typeof document === 'undefined' || !el) return;
  if (isFullscreen()) {
    (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    return;
  }
  const enter = el.requestFullscreen || el.webkitRequestFullscreen;
  if (enter) enter.call(el);
};

export const copyText = (text) => {
  if (typeof navigator !== 'undefined' && navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  ta.remove();
  return Promise.resolve();
};

export const hostOf = (url) => {
  const m = String(url || '').match(/^https?:\/\/(?:www\.)?([^/?#]+)/i);
  return m ? m[1] : '';
};
