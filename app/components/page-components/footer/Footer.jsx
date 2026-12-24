
'use client';
import React from 'react';
import Link from 'next/link';
import { footerThemes } from './footerThemes';
import { mainMenuStructure } from '../../nav-bar3/mainMenu';
import { useMediaQuery } from '@/app/hooks/useMediaQuery';
import { mediaQuery } from '@/app/lib/breakpoints';

// The site's YouTube channel (app/utils/siteLinks.js), linked from the brand block.
import { YOUTUBE_CHANNEL_URL } from '@/app/utils/siteLinks';

function Footer({ themeName = 'darkGray' }) {
  const theme = footerThemes[themeName] || footerThemes.darkGray;
  const isMobile = useMediaQuery(mediaQuery.tabletDown);

  // Extract navigation sections from mainMenuStructure
  const getFooterSections = () => {
    const sections = {
      topics: [],
      tools: [],
      about: []
    };

    mainMenuStructure.forEach(item => {
      if (item.type === 'megamenu') {
        if (item.id === 'featured-topics') {
          // Get topic links from first level columns
          item.columns.forEach(column => {
            if (column.href) {
              sections.topics.push({
                label: column.title,
                href: column.href
              });
            }
          });
        } else if (item.id === 'resources') {
          // Get tool links from first level columns
          item.columns.forEach(column => {
            if (column.href) {
              sections.tools.push({
                label: column.title,
                href: column.href
              });
            }
          });
        }
      }
    });

    // Add static About links
    sections.about = [
      { label: 'About Us', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' }
    ];

    return sections;
  };

  const footerSections = getFooterSections();

  return (
    <footer style={{
      background: theme.background,

      color: theme.textColor,
      padding: isMobile ? '30px 16px 20px' : '50px 40px 30px',
      boxShadow: theme.boxShadow || 'none',
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1fr 2fr',
        gap: isMobile ? '24px' : '60px',
        maxWidth: '1200px',
        margin: '0 auto 30px',
      }}>
        {/* Brand Section */}
        <div style={{
          paddingRight: isMobile ? 0 : '40px',
          paddingLeft: isMobile ? 0 : '100px'
        }}>
          <h2 style={{
            color: theme.brandTitle,
            fontSize: isMobile ? '20px' : '24px',
            margin: '0 0 15px 0',
          }}>
            Learn Math Class
          </h2>
          <p style={{
            color: theme.brandText,
            fontSize: '14px',
            lineHeight: '1.6',
            margin: 0,
          }}>
            Your comprehensive online resource for mathematics education. Interactive calculators, visual tools, and detailed explanations for algebra, calculus, probability, and more.
          </p>
          <a
            href={YOUTUBE_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              marginTop: '18px',
              padding: '7px 14px 7px 7px',
              borderRadius: '999px',
              border: `1px solid ${theme.borderColor}`,
              color: theme.brandTitle,
              textDecoration: 'none',
              fontFamily: 'Arial, sans-serif',
              fontSize: '13px',
              fontWeight: 700,
              lineHeight: 1.3,
              whiteSpace: 'nowrap',
              transition: 'border-color 0.2s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#e62117'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = theme.borderColor; }}
          >
            <span aria-hidden="true" style={{ flex: 'none', width: '30px', height: '21px', borderRadius: '7px', background: '#e62117', display: 'grid', placeItems: 'center' }}>
              <span style={{ width: 0, height: 0, borderLeft: '9px solid #ffffff', borderTop: '6px solid transparent', borderBottom: '6px solid transparent', marginLeft: '2px' }} />
            </span>
            <span>
              Watch us on YouTube
              <span style={{ display: 'block', fontWeight: 400, fontSize: '11.5px', color: theme.copyrightColor }}>Math videos and lessons</span>
            </span>
          </a>
        </div>

        {/* Link Columns !!!*/}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(3, 1fr)',
          gap: isMobile ? '20px' : '30px',
        }}>
          {/* Topics Column */}
          <div>
            <h3 style={{
              color: theme.sectionTitle,
              fontSize: '14px',
              marginBottom: '12px',
              textTransform: 'uppercase',
            }}>
              Topics
            </h3>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
            }}>
              {footerSections.topics.map((link, index) => (
                <li key={index} style={{ marginBottom: '8px' }}>
                  <Link
                    href={link.href}
                    style={{
                      color: theme.linkColor,
                      textDecoration: 'none',
                      fontSize: '13px',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = theme.linkHoverColor;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = theme.linkColor;
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools Column */}
          <div>
            <h3 style={{
              color: theme.sectionTitle,
              fontSize: '14px',
              marginBottom: '12px',
              textTransform: 'uppercase',
            }}>
              Tools
            </h3>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
            }}>
              {footerSections.tools.slice(0, 6).map((link, index) => (
                <li key={index} style={{ marginBottom: '8px' }}>
                  <Link
                    href={link.href}
                    style={{
                      color: theme.linkColor,
                      textDecoration: 'none',
                      fontSize: '13px',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = theme.linkHoverColor;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = theme.linkColor;
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About Column */}
          {/* <div>
            <h3 style={{
              color: theme.sectionTitle,
              fontSize: '14px',
              marginBottom: '12px',
              textTransform: 'uppercase',
            }}>
              About
            </h3>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
            }}>
              {footerSections.about.map((link, index) => (
                <li key={index} style={{ marginBottom: '8px' }}>
                  <Link
                    href={link.href}
                    style={{
                      color: theme.linkColor,
                      textDecoration: 'none',
                      fontSize: '13px',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = theme.linkHoverColor;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = theme.linkColor;
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div> */}
        </div>
      </div>

      {/* Bottom Copyright */}
      <div suppressHydrationWarning style={{
        borderTop: `1px solid ${theme.borderColor}`,
        paddingTop: '20px',
        textAlign: 'center',
        color: theme.copyrightColor,
        fontSize: '13px',
      }}>
        © {new Date().getFullYear()} Learn Math Class. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
