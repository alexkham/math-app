// Media.jsx
// The media layer shared by FactWidget and MediaWidget: the inline media, the modal it expands
// into, and the embed panel inside the modal. Media is a YouTube video, a video file, an image,
// an iframe (any page: Desmos, GeoGebra, a demo) or any React component (mediaUtils.resolveMedia).
//
//   <MediaView media={m} onExpand={fn} />                    inline; ⤢ and ⛶ in the corner
//   <MediaView media={m} controller={c} />                   timestamps can drive it (MediaWidget)
//   <MediaModal open onClose media={m} side={node} controller={c} embed />
//
// Without a controller a YouTube video is a plain embed. With one, it is created through
// YouTube's player API so it can seek and report its time; video files do the same natively.

import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { processContent } from '@/app/utils/contentProcessor';

// A caption is text with math, like the other text of the widgets.
const caption = (c) => (typeof c === 'string' ? processContent(c) : c);
import {
  EMBED_WIDTHS, canEmbed, copyText, embedCode, isFullscreen, isPlayable, loadYouTubeApi, mediaNoun,
  mediaTag, parseTime, posterUrls, shareUrl, toggleFullscreen, youtubeSrc,
} from './mediaUtils';

/* ───────────── icons ───────────── */

const Svg = ({ children, strokeWidth = 2 }) => (
  <svg viewBox="0 0 24 24" width={17} height={17} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export const IconExpand = () => <Svg><path d="M15 3h6v6" /><path d="M9 21H3v-6" /><path d="M21 3l-7 7" /><path d="M3 21l7-7" /></Svg>;
export const IconFullscreen = () => <Svg><path d="M8 3H5a2 2 0 0 0-2 2v3" /><path d="M21 8V5a2 2 0 0 0-2-2h-3" /><path d="M3 16v3a2 2 0 0 0 2 2h3" /><path d="M16 21h3a2 2 0 0 0 2-2v-3" /></Svg>;
export const IconClose = () => <Svg strokeWidth={2.2}><path d="M6 6l12 12" /><path d="M18 6L6 18" /></Svg>;
export const IconCode = () => <Svg><path d="M8 7l-5 5 5 5" /><path d="M16 7l5 5-5 5" /><path d="M14 4l-4 16" /></Svg>;
export const IconBulb = () => <Svg><path d="M9 18h6" /><path d="M10 21h4" /><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z" /></Svg>;

/* ───────────── players that report and seek ───────────── */

const YT_ALLOW = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';

// YouTube through the IFrame Player API. Falls back to a plain embed if the API cannot load.
const YouTubeApiPlayer = ({ media, start, autoPlay, onAdapter, onReport }) => {
  const hostRef = useRef(null);
  const [failed, setFailed] = useState(false);
  const report = useRef(onReport);
  report.current = onReport;
  const adapterCb = useRef(onAdapter);
  adapterCb.current = onAdapter;

  useEffect(() => {
    let player = null;
    let timer = null;
    let cancelled = false;

    const poll = () => {
      if (!player || !player.getCurrentTime || !window.YT) return;
      report.current(player.getCurrentTime() || 0, player.getPlayerState() === window.YT.PlayerState.PLAYING);
    };

    loadYouTubeApi()
      .then((YT) => {
        if (cancelled || !hostRef.current) return;
        const el = document.createElement('div');
        hostRef.current.appendChild(el);
        player = new YT.Player(el, {
          host: 'https://www.youtube-nocookie.com',
          videoId: media.id,
          width: '100%',
          height: '100%',
          playerVars: {
            autoplay: autoPlay ? 1 : 0,
            start: Math.floor(start) || undefined,
            rel: 0,
            playsinline: 1,
          },
          events: {
            onReady: () => {
              adapterCb.current({
                seek: (t) => player.seekTo(t, true),
                play: () => player.playVideo(),
                pause: () => player.pauseVideo(),
              });
              poll();
            },
            onStateChange: (e) => {
              poll();
              clearInterval(timer);
              if (e.data === YT.PlayerState.PLAYING) timer = setInterval(poll, 500);
            },
          },
        });
      })
      .catch(() => { if (!cancelled) setFailed(true); });

    return () => {
      cancelled = true;
      clearInterval(timer);
      adapterCb.current(null);
      if (player && player.destroy) player.destroy();
    };
    // The player is made once per video; later seeks go through the adapter.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [media.id]);

  if (failed) {
    return (
      <iframe
        className="fw-media-fill"
        src={youtubeSrc(media, { autoplay: autoPlay, start })}
        title={media.title || 'video'}
        allow={YT_ALLOW}
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }
  return <div ref={hostRef} className="fw-media-fill fw-yt-host" />;
};

const VideoFilePlayer = ({ media, start, autoPlay, onAdapter, onReport }) => {
  const ref = useRef(null);
  const pendingSeek = useRef(start || null);
  const adapterCb = useRef(onAdapter);
  adapterCb.current = onAdapter;

  useEffect(() => {
    const v = ref.current;
    if (!v) return undefined;
    adapterCb.current({
      // Before the metadata is in, a seek is kept and applied when it arrives.
      seek: (t) => {
        if (v.readyState >= 1) v.currentTime = t;
        else pendingSeek.current = t;
      },
      play: () => { const p = v.play(); if (p && p.catch) p.catch(() => {}); },
      pause: () => v.pause(),
    });
    return () => adapterCb.current(null);
  }, []);

  const send = () => {
    const v = ref.current;
    if (v) onReport(v.currentTime, !v.paused && !v.ended);
  };

  return (
    <video
      ref={ref}
      className="fw-media-fill"
      src={media.src}
      poster={media.poster || undefined}
      title={media.title || 'video'}
      controls
      playsInline
      preload="metadata"
      autoPlay={autoPlay}
      onLoadedMetadata={(e) => {
        if (pendingSeek.current) e.currentTarget.currentTime = pendingSeek.current;
        pendingSeek.current = null;
      }}
      onTimeUpdate={send}
      onPlay={send}
      onPause={send}
      onSeeked={send}
      onEnded={send}
    />
  );
};

// What fills the box once it is live.
const MediaBody = ({ media, autoPlay, start, controlled, onAdapter, onReport }) => {
  const label = media.title || mediaNoun(media);
  switch (media.type) {
    case 'youtube':
      if (controlled) {
        return <YouTubeApiPlayer media={media} start={start} autoPlay={autoPlay} onAdapter={onAdapter} onReport={onReport} />;
      }
      return (
        <iframe
          className="fw-media-fill"
          src={youtubeSrc(media, { autoplay: true, start })}
          title={label}
          allow={YT_ALLOW}
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      );
    case 'video':
      return <VideoFilePlayer media={media} start={start} autoPlay={autoPlay} onAdapter={onAdapter} onReport={onReport} />;
    case 'image':
      return <img className="fw-media-fill" src={media.src} alt={media.alt} loading="lazy" style={{ objectFit: media.fit }} />;
    case 'iframe':
      return <iframe className="fw-media-fill" src={media.src} title={label} loading="lazy" allow={media.allow || 'fullscreen'} />;
    default:
      return <div className="fw-media-fill">{media.content}</div>;
  }
};

/* ───────────── inline media ───────────── */

// Props
//   media        resolved media (mediaUtils.resolveMedia)
//   onExpand     shows ⤢
//   fullscreen   shows ⛶ (default true)
//   autoPlay     start live and playing instead of behind the poster
//   startAt      seconds to start from (default media.start)
//   controller   a media controller (mediaController.js): timestamps can drive this view
//   showCaption  the caption line under the media (default true)
//   className, style
export const MediaView = ({
  media, onExpand = null, fullscreen = true, autoPlay = false, startAt = null,
  controller = null, showCaption = true, className = '', style,
}) => {
  // YouTube waits behind its poster; an iframe waits only when it has a poster.
  const waits = Boolean(media) && (media.type === 'youtube' || (media.type === 'iframe' && Boolean(media.poster)));
  const [live, setLive] = useState(autoPlay || !waits);
  const [play, setPlay] = useState(autoPlay);
  const [start, setStart] = useState(startAt !== null && startAt !== undefined ? startAt : (media ? media.start : 0));
  const [posterIndex, setPosterIndex] = useState(0);
  const boxRef = useRef(null);
  const adapterRef = useRef(null);
  const pendingRef = useRef(null);

  const controlled = Boolean(controller) && isPlayable(media);

  // What the controller drives. Before the player exists, a seek is kept until it is ready.
  const viewRef = useRef(null);
  if (!viewRef.current) {
    viewRef.current = {
      seek: (t, andPlay) => {
        const a = adapterRef.current;
        if (a) {
          a.seek(t);
          if (andPlay) a.play();
          return;
        }
        pendingRef.current = { t, play: andPlay };
        setStart(t);
        if (andPlay) {
          setPlay(true);
          setLive(true);
        }
      },
      pause: () => { if (adapterRef.current) adapterRef.current.pause(); },
    };
  }

  useEffect(() => {
    if (!controlled) return undefined;
    const view = viewRef.current;
    controller.attach(view);
    return () => controller.detach(view);
  }, [controlled, controller]);

  const onAdapter = (adapter) => {
    adapterRef.current = adapter;
    const pending = pendingRef.current;
    if (adapter && pending) {
      pendingRef.current = null;
      adapter.seek(pending.t);
      if (pending.play) adapter.play();
    }
  };
  const onReport = (t, playing) => { if (controller) controller.report(t, playing); };

  if (!media) return null;

  const posters = posterUrls(media);
  const tag = mediaTag(media);

  const goLive = () => {
    setPlay(true);
    setLive(true);
  };

  const goFullscreen = () => {
    if (!live) goLive();
    toggleFullscreen(boxRef.current);
  };

  // YouTube answers a missing thumbnail size with a 120×90 grey image instead of an error.
  const onPosterLoad = (e) => {
    if (e.currentTarget.naturalWidth <= 120) setPosterIndex((i) => i + 1);
  };

  const classes = [
    'fw-media',
    `fw-media--${media.type}`,
    `fw-media--${media.shape}`,
    media.ratio ? 'has-ratio' : '',
    live ? 'is-live' : '',
    className,
  ].filter(Boolean).join(' ');

  const boxStyle = media.ratio ? { aspectRatio: media.ratio, ...style } : style;

  return (
    <figure style={{ margin: 0 }}>
      <div ref={boxRef} className={classes} style={boxStyle}>
        {live ? (
          <MediaBody
            media={media}
            autoPlay={play || waits}
            start={start}
            controlled={controlled}
            onAdapter={onAdapter}
            onReport={onReport}
          />
        ) : (
          <>
            {posterIndex < posters.length && (
              <img
                className="fw-media-poster"
                src={posters[posterIndex]}
                alt=""
                loading="lazy"
                onLoad={onPosterLoad}
                onError={() => setPosterIndex((i) => i + 1)}
              />
            )}
            <span className="fw-media-shade" />
            <button type="button" className="fw-media-play" onClick={goLive} aria-label={`Play: ${media.title || mediaNoun(media)}`} />
            {media.title && <span className="fw-media-cap">{media.title}</span>}
            {media.duration && <span className="fw-media-dur">{media.duration}</span>}
          </>
        )}

        {tag && !(live && isPlayable(media)) && <span className="fw-media-tag">{tag}</span>}

        {(onExpand || fullscreen) && (
          <span className="fw-media-tools">
            {onExpand && (
              <button type="button" className="fw-tool" onClick={onExpand} title="Expand" aria-label={`Expand ${mediaNoun(media)}`}>
                <IconExpand />
              </button>
            )}
            {fullscreen && (
              <button type="button" className="fw-tool" onClick={goFullscreen} title="Full screen" aria-label="Full screen">
                <IconFullscreen />
              </button>
            )}
          </span>
        )}
      </div>
      {showCaption && media.caption && <figcaption className="fw-media-caption">{caption(media.caption)}</figcaption>}
    </figure>
  );
};

/* ───────────── embed panel ───────────── */

const Seg = ({ options, value, onChange }) => (
  <div className="fw-seg" role="group">
    {options.map((o) => (
      <button key={o.value} type="button" aria-pressed={value === o.value} onClick={() => onChange(o.value)}>
        {o.label}
      </button>
    ))}
  </div>
);

const CopyButton = ({ text, label, primary = false }) => {
  const [done, setDone] = useState(false);
  const onClick = () => {
    copyText(text).then(() => {
      setDone(true);
      setTimeout(() => setDone(false), 1400);
    });
  };
  const classes = ['fw-em-btn', primary ? 'is-primary' : '', done ? 'is-done' : ''].filter(Boolean).join(' ');
  return <button type="button" className={classes} onClick={onClick}>{done ? 'Copied' : label}</button>;
};

const WIDTH_OPTIONS = [
  { value: 'responsive', label: 'Responsive' },
  { value: 'L', label: 'Large' },
  { value: 'S', label: 'Small' },
];

// Start time only where a player can honour it: a wide YouTube video or a video file.
const takesStart = (m) => (m.type === 'youtube' && m.shape !== 'tall') || m.type === 'video';

// startAt: suggest this start time (the modal passes where the video is now).
export const MediaEmbedPanel = ({ media, onBack, startAt = 0 }) => {
  const initial = Math.floor(startAt || media.start || 0);
  const [width, setWidth] = useState('responsive');
  const [startMode, setStartMode] = useState(initial && takesStart(media) ? 'custom' : 'beginning');
  const [startText, setStartText] = useState(initial ? `${Math.floor(initial / 60)}:${String(initial % 60).padStart(2, '0')}` : '0:00');

  const noun = mediaNoun(media);
  const start = takesStart(media) && startMode === 'custom' ? parseTime(startText) : 0;
  const code = embedCode(media, { width, start });
  const link = shareUrl(media, start);
  const w = EMBED_WIDTHS[media.shape] || EMBED_WIDTHS.wide;
  const previewMax = width === 'responsive' ? w.L : w[width];

  return (
    <div className="fw-em">
      <div className="fw-em-head">
        <button type="button" className="fw-em-back" onClick={onBack}>&larr; Back to the {noun}</button>
        <h3>Embed this {noun}</h3>
        <p>Put it on your site, blog or course page.</p>
      </div>

      <div className="fw-em-grid">
        <div>
          <div className="fw-em-field">
            <span className="fw-em-label">Width</span>
            <Seg options={WIDTH_OPTIONS} value={width} onChange={setWidth} />
          </div>

          {takesStart(media) && (
            <div className="fw-em-field">
              <span className="fw-em-label">Start at</span>
              <Seg
                options={[{ value: 'beginning', label: 'Beginning' }, { value: 'custom', label: 'Custom' }]}
                value={startMode}
                onChange={setStartMode}
              />
              {startMode === 'custom' && (
                <div>
                  <input
                    className="fw-em-start"
                    type="text"
                    value={startText}
                    onChange={(e) => setStartText(e.target.value)}
                    aria-label="Start time, minutes:seconds"
                  />
                </div>
              )}
            </div>
          )}

          <div className="fw-em-field">
            <span className="fw-em-label">Embed code</span>
            <textarea className="fw-em-code" readOnly spellCheck={false} rows={5} value={code} onFocus={(e) => e.target.select()} />
          </div>

          <div className="fw-em-actions">
            <CopyButton text={code} label="Copy code" primary />
            <CopyButton text={link} label={`Copy ${noun} link`} />
          </div>
          <div className="fw-em-link">{link}</div>
        </div>

        <div>
          <span className="fw-em-label">Preview</span>
          <div className="fw-em-preview">
            <MediaView
              media={media}
              fullscreen={false}
              showCaption={false}
              style={{ width: '100%', maxWidth: `${media.shape === 'tall' ? Math.min(previewMax, 300) : previewMax}px` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

/* ───────────── modal ───────────── */

// Props
//   open, onClose
//   media        resolved media
//   title, links elements for the default side panel (FactWidget): kicker, the claim, links
//   kicker       small label above the title (default 'Fact')
//   side         a whole side panel instead of title/links (MediaWidget: title, chapters, links)
//   controller   keeps the time between the inline player and the modal, and lets the side seek
//   embed        show the embed button (default true)
export const MediaModal = ({
  open, onClose, media, title = null, links = null, kicker = 'Fact', side = null, controller = null, embed = true,
}) => {
  const [mounted, setMounted] = useState(false);
  const [embedding, setEmbedding] = useState(false);
  const playerRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!open) return undefined;
    const lastFocus = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (closeRef.current) closeRef.current.focus();
    const onKey = (e) => {
      if (e.key === 'Escape' && !isFullscreen()) onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      setEmbedding(false);
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    };
  }, [open, onClose]);

  if (!mounted || !open || !media) return null;

  const isTall = media.shape === 'tall';
  const showEmbed = embed && canEmbed(media);
  const startAt = controller ? controller.getState().time : null;
  const boxClasses = ['fw-vm-box', isTall ? 'is-tall' : 'is-full', side ? 'has-side' : '', embedding ? 'is-embedding' : ''].filter(Boolean).join(' ');
  const playerClasses = [
    'fw-vm-player',
    media.ratio ? '' : 'is-auto',
    media.type === 'image' || media.type === 'component' ? 'is-light' : '',
  ].filter(Boolean).join(' ');

  // Keep a wide/square media inside the viewport height without breaking its ratio.
  const mediaStyle = !isTall && media.ratio && !side ? { maxWidth: `calc((92vh - 190px) * (${media.ratio}))` } : undefined;

  const defaultSide = (title || links || media.caption) ? (
    <>
      <div className="fw-vm-kick">{kicker}</div>
      {title && <h3 className="fw-vm-claim">{title}</h3>}
      {media.caption && <p style={{ margin: 0, fontSize: '14px', color: '#94a3b8' }}>{caption(media.caption)}</p>}
      {links}
    </>
  ) : null;
  const sideContent = side || defaultSide;

  return createPortal(
    <div className="fw-vm" role="dialog" aria-modal="true" aria-label={media.title || mediaNoun(media)}>
      <div className="fw-vm-backdrop" onClick={onClose} />
      <div className={boxClasses}>
        <div className="fw-vm-bar">
          {showEmbed && (
            <button type="button" onClick={() => setEmbedding((v) => !v)} aria-pressed={embedding} title="Embed" aria-label={`Embed this ${mediaNoun(media)}`}>
              <IconCode />
            </button>
          )}
          {!embedding && (
            <button type="button" onClick={() => toggleFullscreen(playerRef.current)} title="Full screen" aria-label="Full screen">
              <IconFullscreen />
            </button>
          )}
          <button type="button" ref={closeRef} onClick={onClose} title="Close (Esc)" aria-label="Close">
            <IconClose />
          </button>
        </div>

        {embedding ? (
          <MediaEmbedPanel media={media} startAt={startAt || 0} onBack={() => setEmbedding(false)} />
        ) : (
          <>
            <div className={playerClasses} ref={playerRef}>
              <MediaView
                media={media}
                autoPlay
                startAt={startAt}
                controller={controller}
                fullscreen={false}
                showCaption={false}
                style={mediaStyle}
              />
            </div>
            {sideContent && <div className="fw-vm-side">{sideContent}</div>}
          </>
        )}
      </div>
    </div>,
    document.body,
  );
};
