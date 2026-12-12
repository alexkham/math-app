'use client';
// FactCardVideo.jsx
// The video of a fact on a facts page card. Loaded only on pages where a card has a video.
//   media    { id, shape: 'tall' | 'wide', title, duration, poster }  (from getVideos.mjs)
//   display  'button'     a small Watch button; the player opens under it on click
//            'thumbnail'  the thumbnail with a play button; the player replaces it on click
// Nothing loads from YouTube before the click, except the thumbnail when no static
// file exists in public/video-thumbnails.

import React, { useState } from 'react';

const RED = '#e62117';

const FactCardVideo = ({ media, display = 'button' }) => {
  const [playing, setPlaying] = useState(false);
  if (!media || !media.id) return null;

  const tall = media.shape === 'tall';
  const noun = tall ? 'Short' : 'video';
  const label = media.duration ? `Watch the ${media.duration} ${noun}` : `Watch the ${noun}`;
  const poster = media.poster || `https://i.ytimg.com/vi/${media.id}/hqdefault.jpg`;
  const boxStyle = {
    position: 'relative',
    width: '100%',
    maxWidth: tall ? '230px' : '100%',
    aspectRatio: tall ? '9 / 16' : '16 / 9',
    borderRadius: '8px',
    overflow: 'hidden',
    background: '#0f172a',
  };

  const player = (
    <div style={boxStyle}>
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${media.id}?autoplay=1&rel=0&playsinline=1`}
        title={media.title || label}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
      />
    </div>
  );

  if (display === 'thumbnail') {
    return (
      <div data-fact-video="thumbnail" style={{ marginBottom: '14px' }}>
        {playing ? player : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={label}
            style={{ ...boxStyle, display: 'block', padding: 0, border: 0, cursor: 'pointer' }}
          >
            <img
              src={poster}
              alt={media.title || ''}
              loading="lazy"
              decoding="async"
              width={tall ? 360 : 640}
              height={tall ? 640 : 360}
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <span style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', width: '54px', height: '54px', borderRadius: '50%', background: RED, display: 'grid', placeItems: 'center' }}>
              <span style={{ width: 0, height: 0, borderLeft: '16px solid #ffffff', borderTop: '10px solid transparent', borderBottom: '10px solid transparent', marginLeft: '4px' }} />
            </span>
            {media.duration && (
              <span style={{ position: 'absolute', right: '8px', bottom: '8px', background: 'rgba(15, 23, 42, 0.85)', color: '#ffffff', fontSize: '12px', fontFamily: 'Arial, sans-serif', padding: '2px 6px', borderRadius: '4px' }}>{media.duration}</span>
            )}
          </button>
        )}
      </div>
    );
  }

  return (
    <div data-fact-video="button" style={{ marginBottom: '14px' }}>
      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        aria-expanded={playing}
        style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', padding: '6px 14px 6px 6px', borderRadius: '999px', border: '1px solid #fecaca', background: playing ? '#fef2f2' : '#ffffff', cursor: 'pointer', fontSize: '13px', fontWeight: 700, fontFamily: 'Arial, sans-serif', color: '#991b1b' }}
      >
        <span style={{ width: '28px', height: '28px', borderRadius: '50%', background: RED, display: 'grid', placeItems: 'center' }}>
          <span style={{ width: 0, height: 0, borderLeft: '9px solid #ffffff', borderTop: '6px solid transparent', borderBottom: '6px solid transparent', marginLeft: '3px' }} />
        </span>
        {playing ? 'Hide the video' : label}
      </button>
      {playing && <div style={{ marginTop: '10px' }}>{player}</div>}
    </div>
  );
};

export default FactCardVideo;
