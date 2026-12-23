'use client';
// FactCard.jsx
// One fact on a facts page (e.g. /linear-algebra/facts), rendered from data.
// Fields: id, name, bridges, surprise, explanation,
//   picture { component, props, caption }   small picture, always open (or a list of them)
//   example                                 worked example, folded
//   details, visual {component, props}, detailsLabel   longer explanation, folded
//                                           (visual may be a list of components)
//   media                                   a video, attached on the server from `video: '<key>'`
//                                           (app/utils/getVideos.mjs); videoDisplay 'thumbnail' | 'button'
//                                           overrides the page setting for this fact
//   tabs [{ title, content }]               optional tab row; content is a string,
//                                           { component, props, caption }, or a list of those.
//                                           A fact without `tabs` shows no tab row.
//   builtOn [{label,url}], rules [{label,url}], similar [{label,url}], lesson {url,label}.
// `components` maps component names to components (picture.component, visual.component).
// `bridgeLabels` maps bridge ids to chip text.
// `topic` { id, label, sub } is the label on the card; onTopic(id) filters by it.
// `videoDisplay` is the page setting for videos on cards: 'button' (default) or 'thumbnail'.
// onJump(id) opens another fact of the same page; `hit` marks the card as the opened one.

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { processContent } from '@/app/utils/contentProcessor';
import { FACT_COLORS } from '@/app/utils/factBlocks.mjs';

// Loaded only when a card has a video.
const FactCardVideo = dynamic(() => import('./FactCardVideo'));

const C = FACT_COLORS;
const AMBER = { text: '#854F0B', line: '#FAC775', bg: '#fffdf8', mark: '#BA7517' };
const linkStyle = { color: C.link, textDecoration: 'none', marginRight: '12px' };
const capsStyle = { fontSize: '11.5px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', fontFamily: 'Arial, sans-serif' };

const LinkRow = ({ label, items, onJump }) => {
  if (!items || !items.length) return null;
  return (
    <div>
      <span style={{ fontWeight: 700, color: '#374151', marginRight: '8px' }}>{label}</span>
      {items.map((l, i) => {
        if (!l.url) return <span key={`${label}-${i}`} style={{ marginRight: '12px' }}>{processContent(l.label)}</span>;
        const local = l.url.charAt(0) === '#';
        return (
          <a
            key={`${label}-${i}`}
            href={l.url}
            style={linkStyle}
            onClick={local && onJump ? (e) => { e.preventDefault(); onJump(l.url.slice(1)); } : undefined}
          >
            {processContent(l.label)}
          </a>
        );
      })}
    </div>
  );
};

const asList = (v) => (Array.isArray(v) ? v : v ? [v] : []);

// Content of a tab: a string, { component, props, caption }, or a list of those.
const renderContent = (content, components) =>
  asList(content).map((item, i) => {
    if (typeof item === 'string') {
      return <div key={i} style={{ margin: i > 0 ? '10px 0 0' : 0 }}>{processContent(item)}</div>;
    }
    const Comp = item && item.component ? components[item.component] : null;
    if (!Comp) return null;
    return (
      <div key={i} style={{ margin: i > 0 ? '12px 0 0' : 0, maxWidth: '100%', overflowX: 'auto', overflowY: 'hidden' }}>
        <Comp {...(item.props || {})} />
        {item.caption && (
          <div style={{ fontSize: '13.5px', lineHeight: 1.45, color: '#4b5563', fontFamily: 'Arial, sans-serif', marginTop: '4px' }}>{processContent(item.caption)}</div>
        )}
      </div>
    );
  });

// Optional tab row. Every panel is in the HTML; the closed ones are hidden.
const FactTabs = ({ tabs, components }) => {
  const [open, setOpen] = useState(0);
  return (
    <div style={{ border: `1px solid ${C.soft}`, borderRadius: '8px', marginBottom: '14px', overflow: 'hidden' }}>
      <div role="tablist" style={{ display: 'flex', flexWrap: 'wrap', background: C.bg, borderBottom: `1px solid ${C.soft}` }}>
        {tabs.map((t, i) => (
          <button
            key={t.title}
            type="button"
            role="tab"
            aria-selected={open === i}
            onClick={() => setOpen(i)}
            style={{
              fontSize: '13.5px',
              fontWeight: 700,
              fontFamily: 'Arial, sans-serif',
              padding: '8px 14px',
              cursor: 'pointer',
              border: 'none',
              borderBottom: `3px solid ${open === i ? C.main : 'transparent'}`,
              background: open === i ? '#ffffff' : 'transparent',
              color: open === i ? C.title : C.link,
            }}
          >
            {t.title}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div key={t.title} role="tabpanel" style={{ display: open === i ? 'block' : 'none', padding: '12px 14px', fontSize: '15.5px', lineHeight: 1.65 }}>
          {renderContent(t.content, components)}
        </div>
      ))}
    </div>
  );
};

// On lesson pages a fact's body opens with the surprise sentence, and
// facts-sync copies that body into `explanation`. The card already shows
// the surprise line above "Why it is true", so the sentence must not be
// said twice:
//   - explanation = surprise sentence + rest  -> show surprise, then the rest
//   - explanation continues the surprise mid-sentence ("..., but ...")
//     -> hide the surprise line, show the explanation whole
const splitSurprise = (surprise, explanation) => {
  const s = (surprise || '').trim();
  const e = (explanation || '').trim();
  if (!s || !e) return { surprise: s, explanation: e };
  if (e.startsWith(s)) {
    const rest = e.slice(s.length).trim();
    if (/[.!?]$/.test(s) && rest) return { surprise: s, explanation: rest };
    return { surprise: '', explanation: e };
  }
  const stem = s.replace(/[.!?]+$/, '');
  if (stem && e.startsWith(stem)) return { surprise: '', explanation: e };
  return { surprise: s, explanation: e };
};

const FactCard = ({ fact, bridgeLabels = {}, components = {}, topic = null, onTopic = null, onJump = null, hit = false, videoDisplay = 'button' }) => {
  const {
    id, name, bridges = [], details = '', visual = null, detailsLabel = 'Explanation',
    picture = null, example = '', tabs = [], media = null, builtOn = [], rules = [], methods = [], similar = [], lesson = null,
  } = fact;
  const { surprise, explanation } = splitSurprise(fact.surprise, fact.explanation);
  const [copied, setCopied] = useState(false);
  const visuals = asList(visual).filter((v) => v && components[v.component]);
  const pictures = asList(picture).filter((v) => v && components[v.component]);
  const hasDetails = Boolean(details) || visuals.length > 0;
  const hasLinks = builtOn.length > 0 || rules.length > 0 || methods.length > 0 || similar.length > 0 || Boolean(lesson);

  const copyLink = () => {
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    try { navigator.clipboard.writeText(url); } catch (err) { /* clipboard not available */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <article
      id={id}
      style={{
        boxSizing: 'border-box',
        margin: '0 0 22px',
        borderRadius: '10px',
        border: `1px solid ${hit ? AMBER.mark : C.main}`,
        boxShadow: hit ? `0 0 0 3px ${AMBER.line}` : 'none',
        background: '#ffffff',
        overflow: 'hidden',
        lineHeight: 1.6,
        scrollMarginTop: '250px',
      }}
    >
      <div style={{ padding: '14px 18px 13px', background: C.bg }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
          <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', color: '#ffffff', background: C.main, borderRadius: '4px', padding: '2px 8px', fontFamily: 'Arial, sans-serif' }}>FACT</span>
          {topic && (
            <button
              type="button"
              onClick={onTopic ? () => onTopic(topic.id) : undefined}
              style={{ fontSize: '12.5px', fontFamily: 'Arial, sans-serif', color: C.title, background: '#ffffff', border: `1px solid ${C.main}`, borderRadius: '999px', padding: '1px 10px', cursor: onTopic ? 'pointer' : 'default' }}
            >
              {topic.label}{topic.sub ? ` · ${topic.sub}` : ''}
            </button>
          )}
          {bridges.map((b) => (
            <span key={b} style={{ fontSize: '11px', background: C.soft, color: C.title, padding: '2px 8px', borderRadius: '10px', fontWeight: 600 }}>
              {bridgeLabels[b] || b}
            </span>
          ))}
          <button
            type="button"
            onClick={copyLink}
            style={{ marginLeft: 'auto', fontSize: '12.5px', fontFamily: 'Arial, sans-serif', color: C.link, background: 'none', border: 'none', cursor: 'pointer', padding: '2px 4px' }}
          >
            {copied ? 'Link copied' : 'Copy link'}
          </button>
        </div>
        <h2 style={{ margin: 0, fontWeight: 700, fontSize: '20px', color: C.title, lineHeight: 1.3 }}>
          {processContent(name)}
        </h2>
        {surprise && (
          <div style={{ marginTop: '9px' }}>
            <div style={{ ...capsStyle, color: AMBER.text, marginBottom: '2px' }}>First impression</div>
            <div style={{ fontStyle: 'italic', color: '#374151', fontSize: '15.5px', lineHeight: 1.5 }}>{processContent(surprise)}</div>
          </div>
        )}
      </div>

      <div style={{ padding: '14px 18px 4px' }}>
        {explanation && (
          <>
            <div style={{ ...capsStyle, color: C.link, marginBottom: '4px' }}>Why it is true</div>
            <div style={{ fontSize: '16px', marginBottom: '14px' }}>{processContent(explanation)}</div>
          </>
        )}
        {media && <FactCardVideo media={media} display={fact.videoDisplay || videoDisplay} />}
        {pictures.map((pic, i) => {
          const Picture = components[pic.component];
          return (
            <div key={`pic-${i}`} style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap', background: '#f8fafc', border: '1px solid #e5e7eb', borderRadius: '8px', padding: '10px 12px', marginBottom: '14px' }}>
              <div style={{ flex: '0 0 auto', maxWidth: '100%', overflowX: 'auto', overflowY: 'hidden' }}>
                <Picture {...(pic.props || {})} />
              </div>
              {pic.caption && (
                <div style={{ flex: '1 1 160px', fontSize: '13.5px', lineHeight: 1.45, color: '#4b5563', fontFamily: 'Arial, sans-serif' }}>{processContent(pic.caption)}</div>
              )}
            </div>
          );
        })}
        {example && (
          <details data-fact-example style={{ border: `1px solid ${AMBER.line}`, borderRadius: '8px', background: AMBER.bg, marginBottom: '14px' }}>
            <summary style={{ cursor: 'pointer', padding: '9px 12px', fontSize: '13.5px', fontWeight: 700, color: AMBER.text, fontFamily: 'Arial, sans-serif' }}>Example</summary>
            <div style={{ padding: '0 14px 12px', fontSize: '15.5px', lineHeight: 1.65 }}>{processContent(example)}</div>
          </details>
        )}
        {hasDetails && (
          <details data-fact-details style={{ border: `1px solid ${C.soft}`, borderRadius: '8px', marginBottom: '14px' }}>
            <summary style={{ cursor: 'pointer', padding: '9px 12px', fontSize: '13.5px', fontWeight: 700, color: C.link, fontFamily: 'Arial, sans-serif' }}>{detailsLabel}</summary>
            <div style={{ padding: '0 14px 10px', fontSize: '15.5px' }}>
              {details && <div>{processContent(details)}</div>}
              {visuals.map((v, i) => {
                const Visual = components[v.component];
                return (
                  <div key={`vis-${i}`} style={{ margin: '10px 0', maxWidth: '100%', overflowX: 'auto', overflowY: 'hidden' }}>
                    <Visual {...(v.props || {})} />
                  </div>
                );
              })}
            </div>
          </details>
        )}
        {tabs.length > 0 && <FactTabs tabs={tabs} components={components} />}
      </div>

      {hasLinks && (
        <div style={{ borderTop: '1px solid #e5e7eb', padding: '11px 18px 13px', fontSize: '13.5px', lineHeight: 1.9, color: '#6b7280', fontFamily: 'Arial, sans-serif' }}>
          {lesson && (
            <div>
              <span style={{ fontWeight: 700, color: '#374151', marginRight: '8px' }}>In the lesson</span>
              <a href={lesson.url} style={linkStyle}>{processContent(lesson.label)} &rarr;</a>
            </div>
          )}
          <LinkRow label="Related definitions" items={builtOn} />
          <LinkRow label="Related rules" items={rules} />
          <LinkRow label="Related methods" items={methods} />
          <LinkRow label="Similar" items={similar} onJump={onJump} />
        </div>
      )}
    </article>
  );
};

export default FactCard;
