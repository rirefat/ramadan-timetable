'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { useTheme } from '@/hooks/useTheme';
import { useLocation } from '@/context/LocationContext';

/*
 * Floating "constellation" menu: a crescent-moon button in the corner. Opening
 * it sends the options out along a curved line like stars, joined by a faint
 * constellation line. New options only need an entry in `items` below and a
 * star position in STAR_POSITIONS.
 */

// Star centres relative to the moon button's centre, in px: a gentle curve
// rising up and leaning left. Add a point here when adding an option.
const STAR_POSITIONS = [
  { x: -6, y: -74 },
  { x: -26, y: -132 },
  { x: -60, y: -184 },
  { x: -106, y: -226 },
  { x: -162, y: -256 },
];

type Item = {
  key: string;
  label: string;
  icon: React.ReactNode;
  busy?: boolean;
  keepOpen?: boolean;
  onSelect: (button: HTMLButtonElement) => void;
};

/** Smooth-scrolls to the first element matching `selector` that is actually on screen. */
function scrollToVisible(selector: string, block: ScrollLogicalPosition = 'start') {
  const el = Array.from(document.querySelectorAll<HTMLElement>(selector)).find((n) => n.offsetParent !== null);
  if (!el) return false;
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block });
  return true;
}

const SunMoonIcon: React.FC = () => {
  const maskId = useId();
  // One shape for both themes: in dark mode the sun grows, a circle slides over
  // it to cut out a crescent, and the rays spin away.
  return (
    <svg className="sunmoon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <mask id={maskId}>
        <rect x="0" y="0" width="24" height="24" fill="#fff" />
        <circle className="sunmoon-cutout" cx="24" cy="10" r="6" fill="#000" />
      </mask>
      <circle className="sunmoon-core" cx="12" cy="12" r="5" fill="currentColor" mask={`url(#${maskId})`} />
      <g className="sunmoon-rays" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <line x1="12" y1="1.5" x2="12" y2="3.5" />
        <line x1="12" y1="20.5" x2="12" y2="22.5" />
        <line x1="1.5" y1="12" x2="3.5" y2="12" />
        <line x1="20.5" y1="12" x2="22.5" y2="12" />
        <line x1="4.6" y1="4.6" x2="6" y2="6" />
        <line x1="18" y1="18" x2="19.4" y2="19.4" />
        <line x1="4.6" y1="19.4" x2="6" y2="18" />
        <line x1="18" y1="6" x2="19.4" y2="4.6" />
      </g>
    </svg>
  );
};

const strokeIcon = (children: React.ReactNode) => (
  <svg
    viewBox="0 0 24 24"
    width="18"
    height="18"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const QuickMenu: React.FC = () => {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { detectLocation, isDetecting } = useLocation();
  const moonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        moonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const items: Item[] = [
    {
      key: 'theme',
      label: theme === 'dark' ? 'Light mode' : 'Dark mode',
      icon: <SunMoonIcon />,
      keepOpen: true, // stay open so the icon morph and the reveal can be seen
      onSelect: (button) => toggleTheme(button),
    },
    {
      key: 'locate',
      label: isDetecting ? 'Finding you…' : 'Find my district',
      busy: isDetecting,
      icon: strokeIcon(
        <>
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
          <circle cx="12" cy="12" r="7" />
        </>
      ),
      onSelect: () => {
        detectLocation();
        scrollToVisible('.area-section', 'center');
      },
    },
    {
      key: 'today',
      label: 'Jump to today',
      icon: strokeIcon(
        <>
          <rect x="3" y="4.5" width="18" height="16" rx="2.5" />
          <path d="M3 9.5h18M8 2.5v4M16 2.5v4" />
          <circle cx="12" cy="15" r="1.6" fill="currentColor" stroke="none" />
        </>
      ),
      // Before and after Ramadan there is no row for today; the banner card
      // shows the next day's times instead.
      onSelect: () => {
        if (!scrollToVisible('.schedule.today', 'center')) window.scrollTo({ top: 0, behavior: 'smooth' });
      },
    },
    {
      key: 'duas',
      label: 'Duas',
      icon: strokeIcon(
        <>
          <path d="M12 6.5C10.3 5 7.8 4.3 4 4.5v13c3.8-.2 6.3.5 8 2 1.7-1.5 4.2-2.2 8-2v-13c-3.8-.2-6.3.5-8 2z" />
          <path d="M12 6.5v13" />
        </>
      ),
      onSelect: () => scrollToVisible('.doa-section'),
    },
  ];

  const points = items.map((_, i) => STAR_POSITIONS[i]);
  // Constellation line: from the moon through every star in order.
  const linePath = ['M 0 0', ...points.map((p) => `L ${p.x} ${p.y}`)].join(' ');

  return (
    <div className={`quick-menu${open ? ' open' : ''}`}>
      <div className="quick-menu-veil" onClick={() => setOpen(false)} aria-hidden="true" />

      <svg className="quick-menu-lines" width="1" height="1" aria-hidden="true">
        <path d={linePath} pathLength={1} />
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="26" />
        ))}
      </svg>

      <ul id={menuId} className="quick-menu-stars" aria-label="Quick actions">
        {items.map((item, i) => (
          <li
            key={item.key}
            className="quick-star"
            style={{ '--x': `${points[i].x}px`, '--y': `${points[i].y}px`, '--i': i } as React.CSSProperties}
          >
            <span className="quick-star-label" aria-hidden="true">
              {item.label}
            </span>
            <button
              type="button"
              className={`quick-star-btn quick-star-${item.key}${item.busy ? ' busy' : ''}`}
              aria-label={item.label}
              tabIndex={open ? 0 : -1}
              onClick={(e) => {
                item.onSelect(e.currentTarget);
                if (!item.keepOpen) setOpen(false);
              }}
            >
              {item.icon}
            </button>
          </li>
        ))}
      </ul>

      <button
        ref={moonRef}
        type="button"
        className="quick-moon"
        aria-label={open ? 'Close quick actions' : 'Open quick actions'}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="quick-moon-orbit" aria-hidden="true" />
        <svg className="quick-moon-crescent" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path
            fill="currentColor"
            d="M15.5 3.2A9 9 0 1 0 20.8 15 7.2 7.2 0 0 1 15.5 3.2z"
          />
          <path
            className="quick-moon-sparkle"
            fill="currentColor"
            d="M17.5 5.5l.55 1.45 1.45.55-1.45.55-.55 1.45-.55-1.45-1.45-.55 1.45-.55z"
          />
        </svg>
        <svg className="quick-moon-close" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
};

export default QuickMenu;
