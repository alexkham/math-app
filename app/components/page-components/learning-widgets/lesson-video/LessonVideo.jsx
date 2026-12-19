'use client';
// LessonVideo.jsx
// "Watch this lesson on YouTube": one video that goes with a whole lesson page,
// placed near the end of the page, before the FAQ. Part of the learning-widgets pack;
// uses its shared media layer. Docs: ../docs/LessonVideo.md
//
// Only `media` is required. Every other part shows only when its prop has content.
//
//   media        a video: the object from getVideos.mjs, or anything the `media` prop of the
//                pack takes (a YouTube link, a video file, an object). No media → nothing renders.
//   layout       'box' (default) | 'card' | 'compact'
//   id           anchor id (default 'lesson-video')
//   kicker       small line above the title (default 'Watch this lesson')
//   title        default: the video's title
//   meta         string[] added to the grey line; the line starts with the duration and kind.
//                false hides the line
//   description  a paragraph about the video
//   points       string[]: "In this video" list
//   chapters     [{ time, title }]: click one to play from that moment. Default: media.chapters
//   note         a short line in a grey box (e.g. "You need the dot product for this video.")
//   sections     [{ title, content }]: more text blocks (title optional)
//   links        { watch, deeper, compute, related } as in the pack; watch defaults to YouTube
//   ctaLabel     text of the play button in 'compact' (default 'Watch' + duration)
//   defaultOpen  'compact': start with the text open
//
// Text props take a string (math, links and bold through processContent) or a React element.
// Nothing loads from YouTube before the play click, except the thumbnail when the video has
// no static poster in public/video-thumbnails.

import React, { useState } from 'react';
import { MediaView } from '../shared/Media';
import { resolveMedia, posterUrls, toSeconds } from '../shared/mediaUtils';
import { useMediaController } from '../shared/mediaController';
import { has, rich, resolveLinks, Links } from '../shared/parts';
import { SHARED_WIDGET_CSS } from '../shared/widgetStyles';
import StylesOnce from '../shared/StylesOnce';
import { LESSON_VIDEO_CSS } from './lessonVideoStyles';

const LAYOUTS = ['box', 'card', 'compact'];

const kindOf = (m) => (m.shape === 'tall' ? 'Short' : 'video');

// The poster with a play button. A click swaps in the player.
const Poster = ({ media, onPlay, small = false }) => {
  const [index, setIndex] = useState(0);
  const urls = posterUrls(media);
  const src = urls[index];
  return (
    <button
      type="button"
      className={`lv-poster${media.shape === 'tall' ? ' is-tall' : ''}${small ? ' is-small' : ''}`}
      onClick={() => onPlay(0)}
      aria-label={`Play: ${media.title || 'video'}`}
    >
      {src && (
        <img
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setIndex((i) => i + 1)}
        />
      )}
      <span className="lv-play" aria-hidden="true" />
      {media.duration && <span className="lv-dur">{media.duration}</span>}
    </button>
  );
};

const Chapters = ({ chapters, onPick }) => (
  <ol className="lv-chapters">
    {chapters.map((c, i) => (
      <li key={`${c.time}-${i}`}>
        <button type="button" onClick={() => onPick(toSeconds(c.time))}>
          <span className="lv-ts">{c.time}</span>
          <span>{rich(c.title)}</span>
        </button>
      </li>
    ))}
  </ol>
);

// Everything except the video itself, in reading order.
const Body = ({ w, onPick, showTitle = true }) => (
  <>
    {showTitle && (
      <>
        {has(w.kicker) && <div className="lv-kicker">{w.kicker}</div>}
        {has(w.title) && <h3 className="lv-title">{rich(w.title)}</h3>}
        {w.metaLine && <div className="lv-meta">{w.metaLine}</div>}
      </>
    )}
    {has(w.description) && <div className="lv-desc">{rich(w.description)}</div>}
    {has(w.note) && <div className="lv-note">{rich(w.note)}</div>}
    {has(w.points) && (
      <div className="lv-block">
        <div className="lv-h">In this video</div>
        <ul className="lv-points">
          {w.points.filter(has).map((p, i) => <li key={i}>{rich(p)}</li>)}
        </ul>
      </div>
    )}
    {has(w.chapters) && (
      <div className="lv-block">
        <div className="lv-h">Chapters</div>
        <Chapters chapters={w.chapters} onPick={onPick} />
      </div>
    )}
    {w.sections.map((s, i) => (
      <div key={i} className="lv-block">
        {has(s.title) && <div className="lv-h">{rich(s.title)}</div>}
        <div className="lv-text">{rich(s.content)}</div>
      </div>
    ))}
    {w.links.length > 0 && <div className="lv-links"><Links links={w.links} variant="pills" /></div>}
  </>
);

const LessonVideo = ({
  media,
  layout = 'box',
  id = 'lesson-video',
  kicker = 'Watch this lesson',
  title = null,
  meta = [],
  description = null,
  points = [],
  chapters = null,
  note = null,
  sections = [],
  links = null,
  ctaLabel = null,
  defaultOpen = false,
}) => {
  const m = resolveMedia(media);
  const controller = useMediaController();
  const [playing, setPlaying] = useState(false);
  const [startAt, setStartAt] = useState(0);
  const [open, setOpen] = useState(defaultOpen);
  if (!m) return null;

  const mode = LAYOUTS.includes(layout) ? layout : 'box';
  const chapterList = (Array.isArray(chapters) ? chapters : (m.chapters || media.chapters || []))
    .filter((c) => c && c.time !== undefined && has(c.title));
  const metaLine = meta === false
    ? ''
    : [m.duration ? `${m.duration} ${kindOf(m)}` : '', ...(Array.isArray(meta) ? meta : [])].filter(Boolean).join(' · ');

  const w = {
    kicker,
    title: has(title) ? title : m.title,
    metaLine,
    description,
    note,
    points: Array.isArray(points) ? points : [],
    chapters: chapterList,
    sections: (Array.isArray(sections) ? sections : []).filter((s) => s && has(s.content)),
    links: resolveLinks(links || {}, m, { watchText: 'Watch on YouTube' }),
  };

  // Start the player, or move it when it is already playing.
  const play = (seconds = 0) => {
    if (playing) {
      controller.seek(seconds);
      return;
    }
    setStartAt(seconds);
    setPlaying(true);
    if (mode === 'compact') setOpen(true);
  };

  const player = (
    <MediaView media={m} controller={controller} autoPlay startAt={startAt} showCaption={false} />
  );

  let body;
  if (mode === 'compact') {
    const label = ctaLabel || (m.duration ? `Watch · ${m.duration}` : 'Watch');
    body = (
      <>
        <div className="lv-bar">
          <span className="lv-yt" aria-hidden="true" />
          <span className="lv-bar-text">
            {has(w.kicker) && <span className="lv-kicker">{w.kicker}</span>}
            {has(w.title) && <span className="lv-bar-title">{rich(w.title)}</span>}
          </span>
          <button type="button" className="lv-btn is-red" onClick={() => (playing ? setOpen((o) => !o) : play(0))}>
            {playing && open ? 'Hide' : label}
          </button>
          {!playing && (
            <button type="button" className="lv-btn" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
              {open ? 'Less' : 'More'}
            </button>
          )}
        </div>
        {open && (
          <div className="lv-drawer">
            {playing && <div className="lv-player">{player}</div>}
            <Body w={w} onPick={play} showTitle={false} />
          </div>
        )}
      </>
    );
  } else if (mode === 'card') {
    body = (
      <>
        <div className="lv-player">{playing ? player : <Poster media={m} onPlay={play} />}</div>
        <div className="lv-pad"><Body w={w} onPick={play} /></div>
      </>
    );
  } else {
    body = (
      <div className={`lv-row${playing ? ' is-playing' : ''}`}>
        <div className="lv-side">{playing ? player : <Poster media={m} onPlay={play} small />}</div>
        <div className="lv-main"><Body w={w} onPick={play} /></div>
      </div>
    );
  }

  return (
    <section id={id} className={`lv-root lv-${mode}`} data-lesson-video={mode}>
      <StylesOnce id="lw-shared" css={SHARED_WIDGET_CSS} />
      <StylesOnce id="lw-lesson-video" css={LESSON_VIDEO_CSS} />
      {body}
    </section>
  );
};

export default LessonVideo;
