
'use client'
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import navThemes from './navThemes';
import { mainMenuStructure } from './mainMenu';
import { YOUTUBE_CHANNEL_URL, YOUTUBE_CHANNEL_LABEL } from '@/app/utils/siteLinks';

// mainMenu.js is generated from the sitemap, so the YouTube channel is added here:
// a last column "YouTube" in the Resources megamenu.
const YouTubeMark = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="1.5" y="5" width="21" height="14" rx="4" fill="#e62117" />
    <path d="M10 9.2v5.6l4.8-2.8z" fill="#ffffff" />
  </svg>
);
const withChannelLink = (menu) => menu.map((item) => (
  item.id === 'resources' && Array.isArray(item.columns) && !item.columns.some((c) => c.id === 'youtube')
    ? {
      ...item,
      columns: [
        ...item.columns,
        {
          id: 'youtube',
          title: 'YouTube',
          icon: <YouTubeMark />,
          items: [{ label: YOUTUBE_CHANNEL_LABEL, href: YOUTUBE_CHANNEL_URL, external: true, icon: <YouTubeMark /> }],
        },
      ],
    }
    : item
));
import NavSearchTrigger from '../site-search/NavSearchTrigger';
import { useMediaQuery } from '@/app/hooks/useMediaQuery';
import { mediaQuery } from '@/app/lib/breakpoints';

function ChevronDown({ style = {} }) {
  const { width = 16, height = 16, ...restStyle } = style;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{
        transition: 'transform 0.3s ease',
        ...restStyle
      }}
    >
      <polyline points="6 9 12 15 18 9"></polyline>
    </svg>
  );
}

function ChevronUp() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="6 15 12 9 18 15"></polyline>
    </svg>
  );
}

function MyNavbar3({ 
  menuStructure = mainMenuStructure, 
  themeName = 'white',
  searchComponent = <NavSearchTrigger />
}) {
  const theme = navThemes[themeName] || navThemes.white;
  const isMobile = useMediaQuery(mediaQuery.tabletDown);

  const [isNavActive, setIsNavActive] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState(null);
  const [expandedNested, setExpandedNested] = useState(new Set());
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const timeoutRef = useRef(null);
  const panelRefs = useRef({});
  const triggerRefs = useRef({});
  const hamburgerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsNavActive(window.scrollY > 150);
    };

    const handleClickOutside = (event) => {
      // Skip if click is on the hamburger toggle — its own onClick will handle it
      if (hamburgerRef.current && hamburgerRef.current.contains(event.target)) {
        return;
      }

      // Check if click is outside all panels
      const clickedOutsideAllPanels = Object.values(panelRefs.current).every(
        ref => !ref || !ref.contains(event.target)
      );

      // Check if click is on any menu trigger
      const clickedOnTrigger = Object.values(triggerRefs.current).some(
        ref => ref && ref.contains(event.target)
      );

      // Only close if clicked outside panels AND not on a trigger
      if (clickedOutsideAllPanels && !clickedOnTrigger) {
        closeMegaMenu();
      }
    };

    const handleEscKey = (event) => {
      if (event.key === 'Escape') {
        closeMegaMenu();
      }
    };

    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscKey);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscKey);
    };
  }, []);

  // Click to toggle megamenu
  const handleMenuClick = (menuName) => {
    if (activeMegaMenu === menuName) {
      closeMegaMenu();
    } else {
      setActiveMegaMenu(menuName);
      setHoveredCategory(null);
    }
  };

  // Hover to switch between megamenus (only when one is already open)
  const handleMenuHover = (menuName) => {
    if (activeMegaMenu !== null && activeMegaMenu !== menuName) {
      setActiveMegaMenu(menuName);
      setHoveredCategory(null);
    }
  };

  const closeMegaMenu = () => {
    setActiveMegaMenu(null);
    setExpandedNested(new Set());
    setHoveredCategory(null);
    setIsMobileMenuOpen(false);
  };

  const handleGoBack = () => {
    window.history.back();
  };

  const toggleNested = (itemId) => {
    setExpandedNested(prev => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  };

  const handlePanelClick = (event) => {
    // Check if the click target is a link or button (or inside one)
    const isLink = event.target.closest('a, button');
    
    // If not clicking on a link/button, close the menu
    if (!isLink) {
      closeMegaMenu();
    }
  };

  const renderNestedItems = (nestedItems) => {
    if (!nestedItems || nestedItems.length === 0) return null;

    return (
      <ul style={{
        listStyle: 'none',
        marginTop: '8px',
        paddingLeft: '16px',
        borderLeft: `1px solid ${theme.sectionBorder}`,
      }}>
        {nestedItems.map((nestedItem, idx) => (
          <li key={idx}>
            <Link 
              href={nestedItem.href}
              style={{
                color: theme.itemText,
                textDecoration: 'none',
                padding: '8px 12px',
                fontSize: '13px',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                borderRadius: '4px',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = theme.itemHoverBackground;
                e.currentTarget.style.color = theme.itemHoverText;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = theme.itemText;
              }}
            >
              {nestedItem.icon && <span style={{ display: 'flex', alignItems: 'center' }}>{nestedItem.icon}</span>}
              {nestedItem.label}
            </Link>
          </li>
        ))}
      </ul>
    );
  };

  const renderMegamenuContent = (columns) => {
    const firstCategory = columns.length > 0 ? columns[0] : null;
    const activeCategory = hoveredCategory !== null ? columns[hoveredCategory] : firstCategory;

    return (
      <div style={{
        display: 'flex',
        gap: '40px',
        minHeight: '400px',
      }}>
        <div style={{
          flex: '0 0 250px',
          borderRight: `1px solid ${theme.sectionBorder}`,
          paddingRight: '30px',
          columnCount: 'auto',
          columnWidth: '250px',
          maxHeight: 'calc(90vh - 150px)',
          columnGap: '30px',
        }}>
          {columns.map((column, columnIndex) => {
            const isActive = hoveredCategory === columnIndex || (hoveredCategory === null && columnIndex === 0);
            const hasItems = column.items && column.items.length > 0;
            const hasHref = column.href && column.href !== '';
            
            return (
              <div
                key={columnIndex}
                onMouseEnter={() => setHoveredCategory(columnIndex)}
                style={{
                  padding: '16px 20px',
                  marginBottom: '2px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  backgroundColor: isActive ? theme.itemHoverBackground : 'transparent',
                  borderLeft: `3px solid ${isActive ? theme.itemHoverBorderColor : 'transparent'}`,
                  transition: 'all 0.2s ease',
                  breakInside: 'avoid',
                }}
              >
                {hasHref ? (
                  <a
                    href={column.href}
                    style={{
                      color: isActive ? theme.itemHoverText : theme.sectionTitleText,
                      fontSize: '16px',
                      fontWeight: '700',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      transition: 'color 0.2s ease',
                      textDecoration: 'none',
                    }}
                  >
                    {column.icon && <span style={{ display: 'flex', alignItems: 'center' }}>{column.icon}</span>}
                    {column.title}
                  </a>
                ) : (
                  <div style={{
                    color: isActive ? theme.itemHoverText : theme.sectionTitleText,
                    fontSize: '16px',
                    fontWeight: '700',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    transition: 'color 0.2s ease',
                  }}>
                    {column.icon && <span style={{ display: 'flex', alignItems: 'center' }}>{column.icon}</span>}
                    {column.title}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div style={{
          flex: '1',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: '8px',
        }}>
          {activeCategory && activeCategory.items && activeCategory.items.map((item, itemIndex) => {
            const itemId = `item-${itemIndex}`;
            const hasNested = item.nested && item.nested.length > 0;
            const isExpanded = expandedNested.has(itemId);

            return (
              <div key={itemIndex}>
                {hasNested ? (
                  <button
                    onClick={() => toggleNested(itemId)}
                    style={{
                      color: theme.itemText,
                      textDecoration: 'none',
                      padding: '8px 6px',
                      fontSize: '14px',
                      fontWeight: '500',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      borderRadius: '4px',
                      borderLeft: `1px solid transparent`,
                      backgroundColor: theme.itemBackground,
                      width: '100%',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      textAlign: 'left',
                      minHeight: '40px',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = theme.itemHoverBackground;
                      e.currentTarget.style.color = theme.itemHoverText;
                      e.currentTarget.style.borderLeftColor = theme.itemHoverBorderColor;
                      e.currentTarget.style.transform = 'translateX(4px)';
                    }}
                    onMouseLeave={(e) => {
                      if (!isExpanded) {
                        e.currentTarget.style.backgroundColor = theme.itemBackground;
                        e.currentTarget.style.color = theme.itemText;
                        e.currentTarget.style.borderLeftColor = 'transparent';
                      }
                      e.currentTarget.style.transform = 'translateX(0)';
                    }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {item.icon && <span style={{ display: 'flex', alignItems: 'center' }}>{item.icon}</span>}
                      {item.label}
                    </span>
                    <ChevronDown style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }} />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    style={{
                      color: theme.itemText,
                      textDecoration: 'none',
                      padding: '8px 10px',
                      fontSize: '14px',
                      fontWeight: '500',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      borderRadius: '4px',
                      borderLeft: `1px solid transparent`,
                      backgroundColor: theme.itemBackground,
                      transition: 'all 0.2s ease',
                      minHeight: '40px',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = theme.itemHoverBackground;
                      e.currentTarget.style.color = theme.itemHoverText;
                      e.currentTarget.style.borderLeftColor = theme.itemHoverBorderColor;
                      e.currentTarget.style.transform = 'translateX(4px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = theme.itemBackground;
                      e.currentTarget.style.color = theme.itemText;
                      e.currentTarget.style.borderLeftColor = 'transparent';
                      e.currentTarget.style.transform = 'translateX(0)';
                    }}
                  >
                    {item.icon && <span style={{ display: 'flex', alignItems: 'center' }}>{item.icon}</span>}
                    {item.label}
                  </Link>
                )}
                {hasNested && isExpanded && renderNestedItems(item.nested)}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderMenuItem = (item) => {
    if (item.type === 'link') {
      return (
        <li key={item.id} style={{
          position: 'relative',
          height: '60px',
          display: 'flex',
          alignItems: 'center',
        }}>
          <Link 
            href={item.href}
            style={{
              color: 'white',
              textDecoration: 'none',
              padding: '0 20px',
              fontSize: '18px',
              fontWeight: '500',
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              height: '60px',
              borderBottom: '3px solid transparent',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
              e.currentTarget.style.borderBottomColor = 'white';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.borderBottomColor = 'transparent';
            }}
          >
            {item.icon && <span style={{ display: 'flex', alignItems: 'center' }}>{item.icon}</span>}
            {item.label}
          </Link>
        </li>
      );
    } else if (item.type === 'megamenu') {
      const isActive = activeMegaMenu === item.id;

      return (
        <li
          key={item.id}
          onMouseEnter={() => handleMenuHover(item.id)}
          style={{
            position: 'relative',
            height: '60px',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <div
            ref={(el) => { triggerRefs.current[item.id] = el; }}
            onClick={(e) => {
              e.stopPropagation();
              handleMenuClick(item.id);
            }}
            style={{
              color: 'white',
              textDecoration: 'none',
              padding: '0 20px',
              fontSize: '18px',
              fontWeight: '500',
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              height: '60px',
              cursor: 'pointer',
              borderBottom: '3px solid transparent',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
              e.currentTarget.style.borderBottomColor = 'white';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.borderBottomColor = 'transparent';
            }}
          >
            {item.icon && <span style={{ display: 'flex', alignItems: 'center' }}>{item.icon}</span>}
            {item.label}
            <ChevronDown style={{
              transform: isActive ? 'rotate(180deg)' : 'rotate(0deg)',
              opacity: isActive ? 1 : 0.8,
              width: '24px',
              height: '24px',
            }} />
          </div>

          <div 
            ref={(el) => { panelRefs.current[item.id] = el; }}
            onClick={handlePanelClick}
            style={{
              position: 'fixed',
              left: 0,
              right: 0,
              top: '60px',
              backgroundColor: theme.panelBackground,
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
              borderTop: `1px solid ${theme.panelBorder}`,
              opacity: isActive ? 1 : 0,
              visibility: isActive ? 'visible' : 'hidden',
              transform: isActive ? 'translateY(0)' : 'translateY(-10px)',
              transition: 'all 0.3s ease',
              pointerEvents: isActive ? 'auto' : 'none',
              zIndex: 99999,
              maxHeight: 'calc(120vh - 90px)',
              overflowY: 'auto',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            <style jsx>{`
              div::-webkit-scrollbar {
                display: none;
              }
            `}</style>
            
            {/* Top bar close button */}
            <button
              onClick={closeMegaMenu}
              aria-label="Close menu"
              style={{
                position: 'absolute',
                top: 0,
                left: '50%',
                transform: 'translateX(-50%)',
                width: '280px',
                height: '30px',
                background: theme.panelBackground,
                border: '1px solid white',
                borderTop: 'none',
                borderRadius: '0 0 8px 8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'all 0.3s ease',
                zIndex: 10,
                fontSize: '11px',
                fontWeight: '600',
                color: 'white',
                letterSpacing: '0.5px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#3a4556';
                e.currentTarget.style.height = '34px';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = theme.panelBackground;
                e.currentTarget.style.height = '30px';
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="6 15 12 9 18 15"></polyline>
              </svg>
              CLICK ANYWHERE TO CLOSE
            </button>

            <div style={{
              maxWidth: '1400px',
              margin: '0 auto',
              padding: '40px 40px 50px',
            }}>
              {renderMegamenuContent(item.columns)}
            </div>
          </div>
        </li>
      );
    }
    return null;
  };

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      width: '100%',
      height: '60px',
      backgroundColor: '#4d4dff',
      borderBottom: '1px solid rgba(0, 0, 0, 0.1)',
      zIndex: 10000,
      transition: 'background-color 0.3s ease, box-shadow 0.3s ease',
      boxShadow: isNavActive ? '0 2px 10px rgba(0, 0, 0, 0.15)' : 'none',
    }}>
      <div style={{
        maxWidth: '1400px',
        height: '60px',
        margin: '0 auto',
        padding: isMobile ? '0 16px' : '0 40px',
        display: 'flex',
        justifyContent: isMobile ? 'flex-start' : 'center',
        alignItems: 'center',
        position: 'relative',
      }}>
        <button
          ref={hamburgerRef}
          onClick={() => setIsMobileMenuOpen(prev => !prev)}
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileMenuOpen}
          style={{
            display: isMobile ? 'flex' : 'none',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'none',
            border: 'none',
            fontSize: '24px',
            padding: '10px',
            minWidth: '44px',
            minHeight: '44px',
            cursor: 'pointer',
            color: 'white',
          }}
        >
          {isMobileMenuOpen ? '✕' : '☰'}
        </button>

        <ul style={isMobile ? {
          display: isMobileMenuOpen ? 'flex' : 'none',
          flexDirection: 'column',
          alignItems: 'stretch',
          listStyle: 'none',
          gap: '0',
          position: 'fixed',
          top: '60px',
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: '#4d4dff',
          padding: '8px 0 24px',
          margin: 0,
          overflowY: 'auto',
          height: 'auto',
          zIndex: 100000,
        } : {
          display: 'flex',
          alignItems: 'center',
          listStyle: 'none',
          gap: '4px',
          height: '60px',
        }}>
          {withChannelLink(menuStructure).map(renderMenuItem)}
          <li 
            onClick={handleGoBack} 
            style={{
              cursor: 'pointer',
              position: 'relative',
              height: '60px',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <div style={{
              color: 'white',
              textDecoration: 'none',
              padding: '0 20px',
              fontSize: '16px',
              fontWeight: '500',
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              height: '60px',
              borderBottom: '3px solid transparent',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
              e.currentTarget.style.borderBottomColor = 'white';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.borderBottomColor = 'transparent';
            }}>
              Go Back
            </div>
          </li>
          {searchComponent && !isMobile && (
            <li style={{ marginLeft: '20px', display: 'flex', alignItems: 'center' }}>
              {searchComponent}
            </li>
          )}
        </ul>
        {searchComponent && isMobile && (
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center' }}>
            <NavSearchTrigger variant="icon" />
          </div>
        )}
      </div>
    </nav>
  );
}

export default MyNavbar3;