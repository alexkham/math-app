// MediaWidget.jsx
// A video (or any media) with the material around it: an introduction, chapters, an
// explanation, timestamped notes, formulas, a transcript, free sections (plain or callouts)
// and links to the rest of the ecosystem. Five layouts, chosen with `layout`.
// Every part is optional: a part shows only when its prop has content.
//
// Chapters, notes, transcript lines and timestamps written in any text jump the video to
// that moment, and the current chapter, note and line are highlighted while it plays.
//
//   <MediaWidget
//     layout="split"
//     title="The transpose: everything you need in six minutes"
//     media={{ url: 'https://youtu.be/XXXXXXXXXXX', duration: '6:12' }}
//     chapters={[{ time: '0:00', title: 'What the transpose does' }, { time: '2:05', title: 'Transpose of a product' }]}
//     notes={[{ time: '2:30', content: 'The order flips: $(AB)^T = B^TA^T$.' }]}
//     explanation="The transpose turns rows into columns… See [[2:05]] for the product rule."
//   />
//
// Props (all optional except title) are listed in docs/MediaWidget.md.

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { factSlug } from '@/app/utils/factBlocks.mjs';
import { SHARED_WIDGET_CSS } from '../shared/widgetStyles';
import { MediaView, MediaModal } from '../shared/Media';
import { formatTime, isPlayable, posterUrls, resolveMedia, toSeconds } from '../shared/mediaUtils';
import { currentIndex, useMediaController, useMediaTime } from '../shared/mediaController';
import { has, rich, resolveLinks, Links } from '../shared/parts';
import { MEDIA_WIDGET_CSS } from './mediaWidgetStyles';
import StylesOnce from '../shared/StylesOnce';

/* ───────────── text with timestamps ───────────── */

// [[2:05]] or [[1:02:05]] anywhere in a string becomes a timestamp link (#t=seconds).
const TOKEN = /\[\[(\d{1,2}(?::\d{2}){1,2})\]\]/g;
const withTimestamps = (text) => text.replace(TOKEN, (m, time) => `[▶ ${time}](!#t=${toSeconds(time)})`);

const Text = ({ children }) => {
  if (typeof children === 'string') return rich(withTimestamps(children));
  return rich(children);
};

const SeekContext = React.createContext(() => {});

const Timestamp = ({ time }) => {
  const seek = React.useContext(SeekContext);
  return (
    <button type="button" className="mw-ts" onClick={() => seek(time)} aria-label={`Play from ${formatTime(time)}`}>
      {formatTime(time)}
    </button>
  );
};

/* ───────────── normalising props ───────────── */

const timed = (list, textKey) => (Array.isArray(list) ? list : [])
  .filter((item) => item && has(item[textKey]))
  .map((item) => ({ ...item, t: has(item.time) || typeof item.time === 'number' ? toSeconds(item.time) : null }));

const SECTION_LABELS = {
  idea: 'Key idea',
  mistake: 'Common mistake',
  try: 'Try it yourself',
  prereq: 'Before you watch',
  note: 'Note',
};

const DEFAULT_LABELS = {
  explanation: 'Explanation',
  notes: 'Notes',
  formulas: 'Formulas',
  transcript: 'Transcript',
  chapters: 'Chapters',
  links: 'Go further',
};

/* ───────────── building blocks ───────────── */

const Head = ({ w, dark = false }) => (
  <div className={`mw-head ${dark ? 'is-dark' : ''}`}>
    {has(w.kicker) && <div className="mw-kicker">{rich(w.kicker)}</div>}
    <h2 className="mw-title">{rich(w.title)}</h2>
    {w.meta.length > 0 && (
      <div className="mw-meta">
        {w.meta.map((m, i) => <span key={i}>{m}</span>)}
      </div>
    )}
  </div>
);

const Intro = ({ w }) => (has(w.intro) ? <div className="mw-intro"><Text>{w.intro}</Text></div> : null);

const Chapters = ({ w, active, variant = 'list', showDescriptions = true }) => {
  const seek = React.useContext(SeekContext);
  if (!w.chapters.length) return null;
  if (variant === 'chips') {
    return (
      <div className="mw-chips">
        {w.chapters.map((c, i) => (
          <button key={i} type="button" className={i === active ? 'is-on' : ''} onClick={() => seek(c.t)}>
            <span>{formatTime(c.t)}</span>
            {rich(c.title)}
          </button>
        ))}
      </div>
    );
  }
  return (
    <ul className={`mw-chapters ${variant === 'compact' ? 'is-compact' : ''}`}>
      {w.chapters.map((c, i) => (
        <li key={i} className={i === active ? 'is-on' : ''}>
          <button type="button" onClick={() => seek(c.t)}>
            <span className="mw-tm">{formatTime(c.t)}</span>
            <span className="mw-nm">
              {rich(c.title)}
              {showDescriptions && has(c.description) && <span className="mw-ds">{rich(c.description)}</span>}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
};

const Notes = ({ w, active }) => {
  if (!w.notes.length) return null;
  return (
    <ul className="mw-notes">
      {w.notes.map((n, i) => (
        <li key={i} className={`${n.t === null ? 'is-plain' : ''} ${i === active ? 'is-on' : ''}`}>
          {n.t !== null && <Timestamp time={n.t} />}
          <div><Text>{n.content}</Text></div>
        </li>
      ))}
    </ul>
  );
};

const Formulas = ({ w }) => {
  if (!w.formulas.length) return null;
  return (
    <div className="mw-formulas">
      {w.formulas.map((f, i) => (
        <div key={i}>
          <div>{rich(f.formula)}</div>
          {has(f.label) && <small>{rich(f.label)}</small>}
        </div>
      ))}
    </div>
  );
};

const Transcript = ({ w, active, playing, autoScroll }) => {
  const seek = React.useContext(SeekContext);
  const boxRef = useRef(null);
  const itemRefs = useRef([]);

  // Keep the current line in view, inside the transcript's own scroll box only.
  useEffect(() => {
    if (!autoScroll || !playing || active < 0) return;
    const box = boxRef.current;
    const item = itemRefs.current[active];
    if (!box || !item) return;
    const scroller = box.closest('[data-mw-scroll]') || box;
    if (scroller.scrollHeight <= scroller.clientHeight) return;
    const top = item.offsetTop - scroller.offsetTop - scroller.clientHeight / 3;
    scroller.scrollTo({ top, behavior: 'smooth' });
  }, [active, playing, autoScroll]);

  if (!w.transcript.length) return null;
  return (
    <div className="mw-transcript" ref={boxRef}>
      {w.transcript.map((line, i) => (
        <button
          key={i}
          type="button"
          ref={(el) => { itemRefs.current[i] = el; }}
          className={i === active ? 'is-on' : ''}
          onClick={() => { if (line.t !== null) seek(line.t); }}
        >
          <span className="mw-tm">{line.t !== null ? formatTime(line.t) : ''}</span>
          <span><Text>{line.text}</Text></span>
        </button>
      ))}
    </div>
  );
};

const Section = ({ s, timeInHeading = true }) => {
  const style = SECTION_LABELS[s.style] ? s.style : 'plain';
  const callout = style !== 'plain';
  const heading = callout ? (s.title || SECTION_LABELS[style]) : s.title;
  return (
    <div className={`mw-sec mw-sec--${style}`} id={s.id || undefined}>
      {has(heading) && (
        callout
          ? <div className="mw-sec-label">{rich(heading)}{timeInHeading && s.t !== null && <Timestamp time={s.t} />}</div>
          : <h3 className="mw-sec-title">{rich(heading)}{timeInHeading && s.t !== null && <Timestamp time={s.t} />}</h3>
      )}
      <div><Text>{s.content}</Text></div>
      {has(s.answer) && (
        <details className="mw-reveal">
          <summary>{s.answerLabel || 'Show the answer'}</summary>
          <div><Text>{s.answer}</Text></div>
        </details>
      )}
    </div>
  );
};

const Sections = ({ w }) => (w.sections.length ? (
  <div className="mw-sections">
    {w.sections.map((s, i) => <Section key={i} s={s} />)}
  </div>
) : null);

const Explanation = ({ w }) => (has(w.explanation) ? <div className="mw-explanation"><Text>{w.explanation}</Text></div> : null);

const Label = ({ children }) => <div className="mw-label">{children}</div>;

const Transcript_details = ({ w, active, playing, label }) => (w.transcript.length ? (
  <details className="mw-fold">
    <summary>{label}</summary>
    <Transcript w={w} active={active} playing={playing} autoScroll={false} />
  </details>
) : null);

// Tabs that hide themselves: none → nothing; one → its content with a label.
const Tabs = ({ tabs, className = '', panelClassName = '', scroll = false }) => {
  const [active, setActive] = useState(tabs.length ? tabs[0].key : null);
  if (!tabs.length) return null;
  const current = tabs.find((t) => t.key === active) || tabs[0];
  if (tabs.length === 1) {
    return (
      <div className={className}>
        <div className={panelClassName} {...(scroll ? { 'data-mw-scroll': '' } : {})}>
          <Label>{current.label}</Label>
          {current.content}
        </div>
      </div>
    );
  }
  return (
    <div className={className}>
      <div className="mw-tabbar" role="tablist">
        {tabs.map((t) => (
          <button key={t.key} type="button" role="tab" className="mw-tab" aria-selected={t.key === current.key} onClick={() => setActive(t.key)}>
            {t.label}
            {t.count ? <span className="mw-n">{t.count}</span> : null}
          </button>
        ))}
      </div>
      <div className={panelClassName} role="tabpanel" {...(scroll ? { 'data-mw-scroll': '' } : {})}>
        {current.content}
      </div>
    </div>
  );
};

/* ───────────── layouts ───────────── */

// 1. lesson: media on top, title, chapter chips, tabs (explanation + sections, notes, formulas, transcript, extra tabs)
const LessonLayout = ({ w, ui }) => {
  const tabs = [];
  if (has(w.explanation) || w.sections.length) {
    tabs.push({ key: 'ex', label: w.labels.explanation, content: <><Explanation w={w} /><Sections w={w} /></> });
  }
  if (w.notes.length) tabs.push({ key: 'notes', label: w.labels.notes, count: w.notes.length, content: <Notes w={w} active={ui.noteIndex} /> });
  if (w.formulas.length) tabs.push({ key: 'formulas', label: w.labels.formulas, content: <Formulas w={w} /> });
  if (w.transcript.length) {
    tabs.push({ key: 'tr', label: w.labels.transcript, content: <div className="mw-scrollbox" data-mw-scroll><Transcript w={w} active={ui.lineIndex} playing={ui.playing} autoScroll={w.autoScroll} /></div> });
  }
  w.tabs.forEach((t, i) => tabs.push({ key: `x${i}`, label: t.label, content: <Text>{t.content}</Text> }));

  return (
    <div className="mw-card mw-lesson">
      {w.media && <div className="mw-lesson-media" ref={ui.mediaRef}>{ui.renderMedia()}</div>}
      <div className="mw-pad">
        <Head w={w} />
        <Intro w={w} />
      </div>
      {w.chapters.length > 0 && <div className="mw-pad mw-pad--chips"><Chapters w={w} active={ui.chapterIndex} variant="chips" /></div>}
      <Tabs tabs={tabs} className="mw-lesson-tabs" panelClassName="mw-panel" />
      {w.links.length > 0 && <div className="mw-foot"><Links links={w.links} variant="pills" /></div>}
    </div>
  );
};

// 2. split: media + title on the left, chapters / notes / transcript in a side panel;
//    explanation + sections and formulas below
const SplitLayout = ({ w, ui }) => {
  const side = [];
  if (w.chapters.length) side.push({ key: 'ch', label: w.labels.chapters, content: <Chapters w={w} active={ui.chapterIndex} /> });
  if (w.notes.length) side.push({ key: 'notes', label: w.labels.notes, content: <Notes w={w} active={ui.noteIndex} /> });
  if (w.transcript.length) side.push({ key: 'tr', label: w.labels.transcript, content: <Transcript w={w} active={ui.lineIndex} playing={ui.playing} autoScroll={w.autoScroll} /> });
  const hasLeft = has(w.explanation) || w.sections.length > 0 || w.tabs.length > 0;
  const hasRight = w.formulas.length > 0;

  return (
    <div className="mw-card mw-split">
      <div className={`mw-split-top ${side.length ? '' : 'is-single'}`}>
        <div className="mw-split-main">
          {w.media && <div ref={ui.mediaRef}>{ui.renderMedia()}</div>}
          <div className="mw-split-head">
            <Head w={w} />
            <Intro w={w} />
          </div>
        </div>
        {side.length > 0 && <Tabs tabs={side} className="mw-split-side" panelClassName="mw-split-panel" scroll />}
      </div>
      {(hasLeft || hasRight) && (
        <div className={`mw-split-bottom ${hasLeft && hasRight ? '' : 'is-single'}`}>
          {hasLeft && (
            <div>
              {has(w.explanation) && <Label>{w.labels.explanation}</Label>}
              <Explanation w={w} />
              <Sections w={w} />
              {w.tabs.map((t, i) => <div key={i} className="mw-extra"><Label>{t.label}</Label><Text>{t.content}</Text></div>)}
            </div>
          )}
          {hasRight && <div><Label>{w.labels.formulas}</Label><Formulas w={w} /></div>}
        </div>
      )}
      {w.links.length > 0 && <div className="mw-foot"><Links links={w.links} variant="pills" /></div>}
    </div>
  );
};

// 3. sections: media (and its chapters) in a column beside the text; best for a Short.
//    A wide media goes on top instead.
const SectionsLayout = ({ w, ui }) => {
  const isTall = w.media && w.media.shape === 'tall';
  const body = (
    <div className="mw-sx-body">
      <Head w={w} />
      <Intro w={w} />
      <Explanation w={w} />
      <Sections w={w} />
      {w.notes.length > 0 && <div className="mw-block"><Label>{w.labels.notes}</Label><Notes w={w} active={ui.noteIndex} /></div>}
      {w.formulas.length > 0 && <div className="mw-block"><Label>{w.labels.formulas}</Label><Formulas w={w} /></div>}
      {w.tabs.map((t, i) => <div key={i} className="mw-block"><Label>{t.label}</Label><Text>{t.content}</Text></div>)}
      <Transcript_details w={w} active={ui.lineIndex} playing={ui.playing} label={w.labels.transcript} />
      {w.links.length > 0 && <div className="mw-block"><Links links={w.links} variant="pills" /></div>}
    </div>
  );

  if (!w.media || !isTall) {
    return (
      <div className="mw-card mw-sx is-stacked">
        {w.media && <div ref={ui.mediaRef} className="mw-sx-wide">{ui.renderMedia()}</div>}
        {w.chapters.length > 0 && <div className="mw-sx-chips"><Chapters w={w} active={ui.chapterIndex} variant="chips" /></div>}
        {body}
      </div>
    );
  }
  return (
    <div className="mw-card mw-sx">
      <div className="mw-sx-media">
        <div ref={ui.mediaRef}>{ui.renderMedia()}</div>
        <Chapters w={w} active={ui.chapterIndex} variant="compact" showDescriptions={false} />
      </div>
      {body}
    </div>
  );
};

// 4. article: title, intro, media, then the text with sections tied to the video; chapters in a
//    sticky aside; transcript folded at the end
const ArticleLayout = ({ w, ui }) => (
  <div className="mw-card mw-article">
    <Head w={w} />
    <Intro w={w} />
    {w.media && <div className="mw-article-media" ref={ui.mediaRef}>{ui.renderMedia()}</div>}
    <div className={`mw-article-grid ${w.chapters.length ? '' : 'is-single'}`}>
      <div className="mw-article-main">
        <Explanation w={w} />
        <Sections w={w} />
        {w.formulas.length > 0 && <div className="mw-block"><h3 className="mw-sec-title">{w.labels.formulas}</h3><Formulas w={w} /></div>}
        {w.notes.length > 0 && <div className="mw-block"><h3 className="mw-sec-title">{w.labels.notes}</h3><Notes w={w} active={ui.noteIndex} /></div>}
        {w.tabs.map((t, i) => <div key={i} className="mw-block"><h3 className="mw-sec-title">{t.label}</h3><Text>{t.content}</Text></div>)}
      </div>
      {w.chapters.length > 0 && (
        <aside className="mw-article-aside">
          <Label>{w.labels.chapters}</Label>
          <Chapters w={w} active={ui.chapterIndex} variant="compact" showDescriptions={false} />
        </aside>
      )}
    </div>
    <Transcript_details w={w} active={ui.lineIndex} playing={ui.playing} label={w.labels.transcript} />
    {w.links.length > 0 && <div className="mw-block"><Links links={w.links} variant="pills" /></div>}
  </div>
);

// 5. compact: one bar in the text; opens into the media, chapters, notes and the rest
const CompactLayout = ({ w, ui }) => {
  const summary = [
    w.chapters.length ? `${w.chapters.length} chapters` : '',
    w.notes.length ? `${w.notes.length} notes` : '',
    w.transcript.length ? w.labels.transcript.toLowerCase() : '',
  ].filter(Boolean).join(' · ');
  const hasMore = Boolean(w.media) || w.chapters.length || w.notes.length || has(w.explanation)
    || w.sections.length || w.formulas.length || w.transcript.length || w.tabs.length || w.links.length;
  const thumb = w.media && isPlayable(w.media) ? posterUrls(w.media)[0] : null;

  return (
    <div className={`mw-compact ${ui.open ? 'is-open' : ''}`}>
      <div className="mw-cbar">
        {w.media && (
          <button type="button" className="mw-thumb" onClick={ui.openAndPlay} aria-label="Play">
            {thumb && <img src={thumb} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none'; }} />}
            {w.media.duration && <span>{w.media.duration}</span>}
          </button>
        )}
        <div className="mw-ctext">
          {has(w.kicker) && <div className="mw-kicker">{rich(w.kicker)}</div>}
          <h3 className="mw-ctitle">{rich(w.title)}</h3>
          {summary && <div className="mw-cmeta">{summary}</div>}
        </div>
        {hasMore && (
          <button type="button" className="mw-cbtn" onClick={ui.toggle} aria-expanded={ui.open}>
            {w.labels.notes} <span className="mw-chev">&#9662;</span>
          </button>
        )}
      </div>
      {hasMore && (
        <div className="mw-drawer" aria-hidden={!ui.open}>
          <div>
            {(w.media || w.chapters.length > 0) && (
              <div className={`mw-cinner ${w.media && w.chapters.length ? '' : 'is-single'} ${w.media && w.media.shape === 'tall' ? 'is-tall' : ''}`}>
                {w.media && <div ref={ui.mediaRef}>{ui.renderMedia()}</div>}
                {w.chapters.length > 0 && <div><Label>{w.labels.chapters}</Label><Chapters w={w} active={ui.chapterIndex} variant="compact" showDescriptions={false} /></div>}
              </div>
            )}
            <div className="mw-crest">
              <Intro w={w} />
              {w.notes.length > 0 && <div className="mw-block"><Label>{w.labels.notes}</Label><Notes w={w} active={ui.noteIndex} /></div>}
              {(has(w.explanation) || w.sections.length > 0) && (
                <div className="mw-block">
                  {has(w.explanation) && <Label>{w.labels.explanation}</Label>}
                  <Explanation w={w} />
                  <Sections w={w} />
                </div>
              )}
              {w.formulas.length > 0 && <div className="mw-block"><Label>{w.labels.formulas}</Label><Formulas w={w} /></div>}
              {w.tabs.map((t, i) => <div key={i} className="mw-block"><Label>{t.label}</Label><Text>{t.content}</Text></div>)}
              <Transcript_details w={w} active={ui.lineIndex} playing={ui.playing} label={w.labels.transcript} />
              {w.links.length > 0 && <div className="mw-block"><Links links={w.links} variant="pills" /></div>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const LAYOUTS = {
  lesson: LessonLayout,
  split: SplitLayout,
  sections: SectionsLayout,
  article: ArticleLayout,
  compact: CompactLayout,
};

/* ───────────── MediaWidget ───────────── */

const MediaWidget = ({
  layout = 'lesson',
  id,
  kicker = null,
  title,
  intro = null,
  meta = null,
  media = null,
  chapters = [],
  notes = [],
  explanation = null,
  formulas = [],
  transcript = [],
  sections = [],
  tabs = [],
  links = null,
  labels = {},
  embed = false,
  expandable = true,
  autoScroll = true,
  defaultOpen = false,
}) => {
  const controller = useMediaController();
  const { time, playing, started } = useMediaTime(controller);
  const [modalOpen, setModalOpen] = useState(false);
  const [open, setOpen] = useState(defaultOpen);
  const mediaRef = useRef(null);

  const m = useMemo(() => resolveMedia(media), [media]);

  const w = useMemo(() => {
    const ch = timed(chapters, 'title').filter((c) => c.t !== null).sort((a, b) => a.t - b.t);
    const nt = timed(notes, 'content');
    const tr = timed(transcript, 'text');
    const sx = timed(sections, 'content');
    const fm = (Array.isArray(formulas) ? formulas : []).filter((f) => f && has(f.formula));
    const tb = (Array.isArray(tabs) ? tabs : []).filter((t) => t && has(t.label) && has(t.content));
    const autoMeta = [];
    if (m && m.duration) autoMeta.push(`${m.duration} ${m.type === 'youtube' && m.shape === 'tall' ? 'Short' : isPlayable(m) ? 'video' : ''}`.trim());
    if (ch.length) autoMeta.push(`${ch.length} chapters`);
    const metaList = meta === false ? [] : [...autoMeta, ...(Array.isArray(meta) ? meta.filter(has) : [])];
    return {
      kicker: kicker !== null ? kicker : (m && m.type === 'youtube' && m.shape === 'tall' ? 'Short' : 'Lesson'),
      title,
      intro,
      meta: metaList,
      media: m,
      chapters: ch,
      notes: nt,
      explanation,
      formulas: fm,
      transcript: tr,
      sections: sx,
      tabs: tb,
      links: resolveLinks(links || {}, m, { watchText: 'Open on YouTube' }),
      labels: { ...DEFAULT_LABELS, ...labels },
      autoScroll,
    };
  }, [kicker, title, intro, meta, m, chapters, notes, explanation, formulas, transcript, sections, tabs, links, labels, autoScroll]);

  const chapterIndex = currentIndex(w.chapters.map((c) => c.t), time, started);
  const noteIndex = currentIndex(w.notes.map((n) => n.t), time, started);
  const lineIndex = currentIndex(w.transcript.map((l) => l.t), time, started);

  // Any timestamp: open the compact drawer, jump, and bring the player into view.
  const seek = useCallback((t) => {
    setOpen(true);
    controller.seek(t);
    if (modalOpen) return;
    const el = mediaRef.current;
    if (!el || typeof window === 'undefined') return;
    requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 80 || r.top > window.innerHeight - 80) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }, [controller, modalOpen]);

  // Timestamps written in text are links to #t=seconds.
  const onClick = (e) => {
    const a = e.target.closest && e.target.closest('a[href^="#t="]');
    if (!a) return;
    e.preventDefault();
    seek(Number(a.getAttribute('href').slice(3)) || 0);
  };

  const openModal = useCallback(() => setModalOpen(true), []);
  const closeModal = useCallback(() => setModalOpen(false), []);

  const renderMedia = () => (
    <MediaView media={m} controller={controller} onExpand={expandable ? openModal : null} />
  );

  const ui = {
    mediaRef,
    renderMedia,
    chapterIndex,
    noteIndex,
    lineIndex,
    playing,
    open,
    toggle: () => setOpen((o) => !o),
    openAndPlay: () => { setOpen(true); seek(time || 0); },
  };

  const anchor = id || factSlug(typeof title === 'string' ? title : '') || undefined;
  const Layout = LAYOUTS[layout] || LessonLayout;

  const modalSide = (
    <SeekContext.Provider value={seek}>
      <Head w={w} dark />
      {w.chapters.length > 0 && <><Label>{w.labels.chapters}</Label><Chapters w={w} active={chapterIndex} variant="compact" showDescriptions={false} /></>}
      {w.links.length > 0 && <><Label>{w.labels.links}</Label><Links links={w.links} variant="dark" /></>}
    </SeekContext.Provider>
  );

  return (
    <section id={anchor} data-media-widget={layout} className="mw-root" onClick={onClick}>
      <StylesOnce id="lw-media-widget" css={SHARED_WIDGET_CSS + MEDIA_WIDGET_CSS} />
      <SeekContext.Provider value={seek}>
        <Layout w={w} ui={ui} />
      </SeekContext.Provider>
      {m && expandable && (
        <MediaModal
          open={modalOpen}
          onClose={closeModal}
          media={m}
          side={modalSide}
          controller={controller}
          embed={embed}
        />
      )}
    </section>
  );
};

export default MediaWidget;
