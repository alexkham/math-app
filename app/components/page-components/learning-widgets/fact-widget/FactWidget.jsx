// FactWidget.jsx
// A fact with the text that leads to it, its explanation, optional media and links to the
// rest of the ecosystem. Five layouts, chosen with `layout`. Every part is optional: a part
// shows only when its prop has content, and a tab, step, column or button that would be
// empty is left out.
//
//   <FactWidget
//     layout="side"
//     title="$A^TA$ and $AA^T$ are always symmetric"
//     surprise="$A$ can be any shape and have no symmetry at all. Both products still mirror across their diagonals."
//     tags={['Transpose', 'Symmetric matrices']}
//     lead="Multiplying a matrix by its own transpose is one of the most common moves…"
//     why="The transpose of a product reverses the order… $$(A^TA)^T = A^T(A^T)^T = A^TA.$$"
//     media="https://www.youtube.com/shorts/XXXXXXXXXXX"
//     links={{ deeper: { url: 'https://linearalgebranotes.com/…', label: 'Gram matrices, from every angle' } }}
//   />
//
// Props (all optional except title)
//   layout       'tabs' (A) | 'side' (B) | 'rail' (C) | 'compact' (D) | 'expanded' (E). Default 'tabs'.
//   id           anchor id; default factSlug(title)
//   title        the claim (string with $math$, or element)
//   surprise     the line under the claim
//   tags         chip labels
//   badge        show the FACT badge (default true)
//   lead         text that leads to the fact
//   example      a worked example; its own step in 'rail', after the lead elsewhere
//   bridge       a short line between the lead and the fact ('tabs')
//   why          why it is true
//   whyLabel     default 'Why it is true'
//   details      [{ label, content }]: more sections. Tabs in 'tabs', collapsible in 'side', stacked elsewhere.
//   media        what the widget shows besides text (see ../shared/mediaUtils.js):
//                  a link (YouTube, video file, image, any page for an iframe), a React element,
//                  or { type, src, content, shape, ratio, title, caption, duration, start, poster, alt, label }
//                shape 'tall' sits beside the text; 'wide', 'square' and 'auto' go full width.
//   mediaLabel   heading on the media ('expanded') and the button in 'rail'/'compact'
//                (default Watch / Look / Try it / Explore, by media type)
//   mediaNote    a line beside tall media in 'expanded'
//   links        { watch, deeper, compute, related }: each { url, label, sub } or a url;
//                related is a list. watch defaults to the YouTube page when the media is a YouTube video.
//   builtOn      [{ label, url }] → "Related definitions"
//   similar      [{ label, url }] → "Similar"
//   embed        show the embed button in the media modal (default true)
//   expandable   show ⤢ on the media (default true)
//   defaultOpen  'compact': start open (default false)
//   railTitle    'rail': heading (default 'Something to notice'; '' hides it)
//   summary, nolist   read by the facts index scripts; not rendered

import React, { useCallback, useMemo, useState } from 'react';
import { factSlug, FACTS_SECTION_ID, FACT_LIST_LINK_ATTR } from '@/app/utils/factBlocks.mjs';
import { SHARED_WIDGET_CSS } from '../shared/widgetStyles';
import { MediaView, MediaModal, IconBulb } from '../shared/Media';
import { mediaActionLabel, resolveMedia } from '../shared/mediaUtils';
import { has, rich, resolveLinks, Links } from '../shared/parts';
import { FACT_WIDGET_CSS } from './factWidgetStyles';
import StylesOnce from '../shared/StylesOnce';

// The media button is red only for a video (YouTube or a video file).
// For an image, a page or a component it takes the site blue.
const isVideoMedia = (m) => Boolean(m) && (m.type === 'youtube' || m.type === 'video');

const cleanDetails = (details) => (Array.isArray(details) ? details : [])
  .filter((d) => d && has(d.content));

const cleanLinkList = (list) => (Array.isArray(list) ? list : [])
  .filter((l) => l && has(l.label));

/* ───────────── shared parts ───────────── */

const FactTags = ({ tags, badge }) => {
  if (!badge && !tags.length) return null;
  return (
    <div className="fw-tags">
      {badge && <span className="fw-badge">FACT</span>}
      {tags.map((t) => <span key={t} className="fw-chip">{rich(t)}</span>)}
    </div>
  );
};

const FactClaim = ({ f }) => (
  <>
    <h3 className="fw-claim">{rich(f.title)}</h3>
    {has(f.surprise) && <p className="fw-surprise">{rich(f.surprise)}</p>}
  </>
);

// mode 'stacked': labelled sections one after another; 'collapsible': why open, the rest in <details>.
const FactWhy = ({ f, mode = 'stacked', itemClassName = '', showWhyLabel = true }) => {
  if (!has(f.why) && !f.details.length) return null;
  const why = has(f.why) && (
    <div className={itemClassName}>
      {showWhyLabel && <div className="fw-label">{rich(f.whyLabel)}</div>}
      <div>{rich(f.why)}</div>
    </div>
  );
  if (mode === 'collapsible') {
    return (
      <div>
        {why}
        {f.details.map((d, i) => (
          <details key={i} className="fw-more">
            <summary>
              <span>{rich(d.label) || 'More'}</span>
              <span className="fw-chev">&#9660;</span>
            </summary>
            <div>{rich(d.content)}</div>
          </details>
        ))}
      </div>
    );
  }
  return (
    <>
      {why}
      {f.details.map((d, i) => (
        <div key={i} className={itemClassName}>
          {has(d.label) && <div className="fw-label">{rich(d.label)}</div>}
          <div>{rich(d.content)}</div>
        </div>
      ))}
    </>
  );
};

const LinkRow = ({ label, items }) => {
  if (!items.length) return null;
  return (
    <div>
      <b>{label}</b>
      {items.map((l, i) => (
        <React.Fragment key={i}>
          {i > 0 && <span> &middot; </span>}
          {l.url ? <a href={l.url}>{rich(l.label)}</a> : <span>{rich(l.label)}</span>}
        </React.Fragment>
      ))}
    </div>
  );
};

// Always rendered so FactsList can reveal "All facts on this page"; with no links it takes no space.
const FactFooter = ({ f }) => {
  const empty = !f.builtOn.length && !f.similar.length;
  return (
    <div className={`fw-foot ${empty ? 'is-listonly' : ''}`}>
      <LinkRow label="Related definitions" items={f.builtOn} />
      <LinkRow label="Similar" items={f.similar} />
      <div {...{ [FACT_LIST_LINK_ATTR]: '' }} style={{ display: 'none' }}>
        <a href={`#${FACTS_SECTION_ID}`}>All facts on this page &darr;</a>
      </div>
    </div>
  );
};

const LeadBlock = ({ f, className }) => {
  if (!has(f.lead) && !has(f.example)) return null;
  return (
    <div className={className}>
      {has(f.lead) && <div>{rich(f.lead)}</div>}
      {has(f.example) && <div style={{ marginTop: has(f.lead) ? '12px' : 0 }}>{rich(f.example)}</div>}
    </div>
  );
};

/* ───────────── A: tabs ───────────── */

const TabsLayout = ({ f, media, links, onExpand }) => {
  const tabs = [];
  if (has(f.why)) tabs.push({ key: 'why', label: f.whyLabel, content: f.why });
  f.details.forEach((d, i) => tabs.push({ key: `d${i}`, label: d.label || 'More', content: d.content }));
  if (links.length) tabs.push({ key: 'further', label: 'Go further', links: true });

  const [active, setActive] = useState(tabs.length ? tabs[0].key : null);
  const current = tabs.find((t) => t.key === active) || tabs[0];
  const hasLead = has(f.lead) || has(f.example);
  const isTall = media && media.shape === 'tall';

  return (
    <div className="fw-a">
      <LeadBlock f={f} className="fw-a-lead" />
      {hasLead && has(f.bridge) && <div className="fw-a-bridge">{rich(f.bridge)}</div>}

      <div className={`fw-a-fact fw-block ${media && !isTall ? 'is-wide' : ''} ${hasLead ? '' : 'is-first'}`}>
        <div className="fw-a-text">
          <FactTags tags={f.tags} badge={f.badge} />
          <FactClaim f={f} />
        </div>
        {media && (
          <div className={`fw-a-media ${isTall ? 'is-tall' : ''}`}>
            <MediaView media={media} onExpand={onExpand} />
          </div>
        )}
      </div>

      {tabs.length > 0 ? (
        <div className="fw-a-tabs">
          {tabs.length > 1 && (
            <div className="fw-a-tabbar" role="tablist">
              {tabs.map((t) => (
                <button key={t.key} type="button" role="tab" className="fw-a-tab" aria-selected={t.key === current.key} onClick={() => setActive(t.key)}>
                  {rich(t.label)}
                </button>
              ))}
            </div>
          )}
          <div className="fw-a-panel" role="tabpanel">
            {tabs.length === 1 && !current.links && <div className="fw-label">{rich(current.label)}</div>}
            {current.links ? <Links links={links} variant="cards" /> : rich(current.content)}
          </div>
        </div>
      ) : (
        <div style={{ height: '16px' }} />
      )}

      <FactFooter f={f} />
    </div>
  );
};

/* ───────────── B: side column ───────────── */

const SideLayout = ({ f, media, links, onExpand }) => {
  const isTall = media && media.shape === 'tall';
  const hasSide = Boolean(isTall || links.length);
  const hasWhy = has(f.why) || f.details.length > 0;

  return (
    <div className={`fw-b ${hasSide ? '' : 'no-side'}`}>
      <div className="fw-b-main">
        <LeadBlock f={f} className="fw-b-lead" />
        <div className="fw-block">
          <FactTags tags={f.tags} badge={f.badge} />
          <FactClaim f={f} />
        </div>
        {media && !isTall && (
          <div className="fw-b-video">
            <MediaView media={media} onExpand={onExpand} />
          </div>
        )}
        {hasWhy && (
          <div className="fw-b-why">
            <FactWhy f={f} mode="collapsible" />
          </div>
        )}
        <FactFooter f={f} />
      </div>

      {hasSide && (
        <aside className="fw-b-side">
          {isTall && <MediaView media={media} onExpand={onExpand} />}
          {links.length > 0 && (
            <>
              <div className="fw-b-side-label">This fact elsewhere</div>
              <Links links={links} variant="list" />
            </>
          )}
        </aside>
      )}
    </div>
  );
};

/* ───────────── C: story rail ───────────── */

const Step = ({ dot, label, isFact = false, children }) => (
  <div className={`fw-c-step ${isFact ? 'is-fact' : ''}`}>
    <div className="fw-c-dot">{dot}</div>
    <div style={{ minWidth: 0 }}>
      <div className="fw-c-label">{label}</div>
      {children}
    </div>
  </div>
);

const RailLayout = ({ f, media, links, onExpand }) => {
  const [showing, setShowing] = useState(false);
  let n = 0;

  return (
    <div className="fw-c">
      {has(f.railTitle) && <div className="fw-c-head">{rich(f.railTitle)}</div>}

      {has(f.lead) && (
        <Step dot={++n} label="Context">
          <div className="fw-c-body">{rich(f.lead)}</div>
        </Step>
      )}

      {has(f.example) && (
        <Step dot={++n} label="Look at an example">
          <div className="fw-c-body fw-c-example">{rich(f.example)}</div>
        </Step>
      )}

      <Step dot="!" label="The fact" isFact>
        <div className="fw-c-fact fw-block">
          <div className="fw-c-factrow">
            <div>
              <FactTags tags={f.tags} badge={f.badge} />
              <FactClaim f={f} />
            </div>
            {media && (
              <button type="button" className={`fw-c-watch${isVideoMedia(media) ? '' : ' is-plain'}`} aria-expanded={showing} onClick={() => setShowing((s) => !s)}>
                <span className="fw-c-pl" />
                {showing ? 'Hide' : f.mediaLabel}
                {media.duration && <span className="fw-c-dur">{media.duration}</span>}
              </button>
            )}
          </div>
          {media && showing && (
            <div className="fw-c-stage">
              <MediaView media={media} onExpand={onExpand} />
            </div>
          )}
        </div>
      </Step>

      {(has(f.why) || f.details.length > 0) && (
        <Step dot="?" label={has(f.why) ? f.whyLabel : 'More'}>
          <div className="fw-c-body">
            {has(f.why) && <div>{rich(f.why)}</div>}
            <FactWhy f={{ ...f, why: null }} itemClassName="fw-c-sub" />
          </div>
        </Step>
      )}

      {links.length > 0 && (
        <Step dot={'→'} label="Continue">
          <Links links={links} variant="stripes" />
        </Step>
      )}

      <FactFooter f={f} />
    </div>
  );
};

/* ───────────── D: compact ───────────── */

const CompactLayout = ({ f, media, links, onExpand }) => {
  const [open, setOpen] = useState(f.defaultOpen);
  const isTall = media && media.shape === 'tall';
  const hasText = has(f.surprise) || has(f.why) || f.details.length > 0;
  const hasFoot = f.builtOn.length > 0 || f.similar.length > 0;
  const hasDrawer = hasText || Boolean(media) || links.length > 0 || hasFoot;

  const text = (
    <>
      {has(f.surprise) && <p className="fw-surprise">{rich(f.surprise)}</p>}
      <FactWhy f={f} itemClassName="fw-de-why" />
    </>
  );

  return (
    <>
      {has(f.lead) && <div className="fw-de-lead">{rich(f.lead)}</div>}
      <div className={`fw-de ${open && hasDrawer ? 'is-open' : ''}`}>
        <div className="fw-de-bar">
          <span className="fw-de-bulb"><IconBulb /></span>
          <h3 className="fw-de-claim">
            <span className="fw-de-kick">Fact</span>
            {rich(f.title)}
          </h3>
          {hasDrawer && (
            <div className="fw-de-actions">
              {media && (
                <button type="button" className={`fw-de-btn ${isVideoMedia(media) ? 'is-watch' : 'is-media'}`} onClick={() => setOpen(true)}>
                  <i />{media.duration || f.mediaLabel}
                </button>
              )}
              <button type="button" className="fw-de-btn" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
                {hasText ? 'Why' : 'More'} <span className="fw-chev">&#9662;</span>
              </button>
            </div>
          )}
        </div>

        {hasDrawer && (
          <div className="fw-d-drawer" aria-hidden={!open}>
            <div>
              {(hasText || media) && (
                isTall ? (
                  <div className="fw-d-inner is-tall">
                    <div>{text}</div>
                    <MediaView media={media} onExpand={onExpand} />
                  </div>
                ) : (
                  <div className="fw-d-inner is-full">
                    {has(f.surprise) && <p className="fw-surprise">{rich(f.surprise)}</p>}
                    {media && <MediaView media={media} onExpand={onExpand} />}
                    <FactWhy f={f} itemClassName="fw-de-why" />
                  </div>
                )
              )}
              <Links links={links} variant="pills" />
              <FactFooter f={f} />
            </div>
          </div>
        )}
        {!hasDrawer && <FactFooter f={f} />}
      </div>
    </>
  );
};

/* ───────────── E: expanded ───────────── */

const ExpandedLayout = ({ f, media, links, onExpand }) => {
  const isTall = media && media.shape === 'tall';
  const hasBody = has(f.surprise) || has(f.why) || f.details.length > 0;
  const kicker = ['Fact', ...f.tags].join(' · ');

  return (
    <>
      {has(f.lead) && <div className="fw-de-lead">{rich(f.lead)}</div>}
      <div className="fw-de is-open">
        <div className="fw-de-bar">
          <span className="fw-de-bulb"><IconBulb /></span>
          <h3 className="fw-de-claim">
            <span className="fw-de-kick">{kicker}</span>
            {rich(f.title)}
          </h3>
        </div>

        {hasBody && (
          <div className="fw-e-body">
            {has(f.surprise) && <p className="fw-surprise">{rich(f.surprise)}</p>}
            {(has(f.why) || f.details.length > 0) && (
              <div className="fw-e-grid">
                <FactWhy f={f} itemClassName="fw-de-why" />
              </div>
            )}
          </div>
        )}

        {media && (
          <div className="fw-e-video">
            <div className="fw-e-vlabel">{f.mediaLabel}{media.duration ? ` · ${media.duration}` : ''}</div>
            {isTall ? (
              <div className="fw-e-row">
                <div className="fw-e-media">
                  <MediaView media={media} onExpand={onExpand} />
                </div>
                {(has(media.title) || has(f.mediaNote) || links.length > 0) && (
                  <div className="fw-e-vtext">
                    {has(media.title) && <h4>{media.title}</h4>}
                    {has(f.mediaNote) && <p>{rich(f.mediaNote)}</p>}
                    <Links links={links} variant="pills" />
                  </div>
                )}
              </div>
            ) : (
              <MediaView media={media} onExpand={onExpand} />
            )}
          </div>
        )}

        {!isTall && <Links links={links} variant="pills" />}
        <FactFooter f={f} />
      </div>
    </>
  );
};

/* ───────────── FactWidget ───────────── */

const LAYOUTS = {
  tabs: TabsLayout,
  side: SideLayout,
  rail: RailLayout,
  compact: CompactLayout,
  expanded: ExpandedLayout,
};

const FactWidget = ({
  layout = 'tabs',
  id,
  title,
  surprise = null,
  tags = [],
  badge = true,
  lead = null,
  example = null,
  bridge = null,
  why = null,
  whyLabel = 'Why it is true',
  details = [],
  media = null,
  video = null,
  mediaLabel = null,
  mediaNote = null,
  links = null,
  builtOn = [],
  similar = [],
  embed = false,
  expandable = true,
  defaultOpen = false,
  railTitle = 'Something to notice',
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const openModal = useCallback(() => setModalOpen(true), []);
  const closeModal = useCallback(() => setModalOpen(false), []);

  // `video` is accepted as another name for `media`.
  const m = useMemo(() => resolveMedia(media || video), [media, video]);
  const resolvedLinks = useMemo(() => resolveLinks(links || {}, m), [links, m]);

  const anchor = id || factSlug(typeof title === 'string' ? title : '');
  const Layout = LAYOUTS[layout] || TabsLayout;

  const f = {
    title,
    surprise,
    tags: (Array.isArray(tags) ? tags : []).filter(has),
    badge,
    lead,
    example,
    bridge,
    why,
    whyLabel,
    details: cleanDetails(details),
    mediaLabel: mediaLabel || mediaActionLabel(m),
    mediaNote,
    builtOn: cleanLinkList(builtOn),
    similar: cleanLinkList(similar),
    defaultOpen,
    railTitle,
  };

  const linksNode = resolvedLinks.length ? <Links links={resolvedLinks} variant="dark" /> : null;

  return (
    <section id={anchor} data-fact={anchor} data-fact-layout={layout} className="fw-root">
      <StylesOnce id="lw-fact-widget" css={SHARED_WIDGET_CSS + FACT_WIDGET_CSS} />
      <Layout f={f} media={m} links={resolvedLinks} onExpand={m && expandable ? openModal : null} />
      {m && expandable && (
        <MediaModal
          open={modalOpen}
          onClose={closeModal}
          media={m}
          title={rich(title)}
          links={linksNode}
          embed={embed}
        />
      )}
    </section>
  );
};

export default FactWidget;
