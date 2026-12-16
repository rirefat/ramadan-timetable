'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

type Theme = 'light' | 'dark';

const STORAGE_KEY = 'ramadan_timetable_theme';
const META_COLORS: Record<Theme, string> = { light: '#6a74c9', dark: '#060a1c' };

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', META_COLORS[theme]);
}

const ThemeToggle: React.FC = () => {
  const [theme, setTheme] = useState<Theme | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const maskId = useId();

  useEffect(() => {
    // The inline script in layout.tsx has already set the theme before paint.
    // Apply it again so the browser-bar colour (theme-color meta) matches too.
    const current: Theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    applyTheme(current);
    setTheme(current);

    // Until the user picks a theme, follow the phone/computer setting.
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onSystemChange = (e: MediaQueryListEvent) => {
      if (localStorage.getItem(STORAGE_KEY)) return;
      const next: Theme = e.matches ? 'dark' : 'light';
      applyTheme(next);
      setTheme(next);
    };
    media.addEventListener('change', onSystemChange);
    return () => media.removeEventListener('change', onSystemChange);
  }, []);

  const toggle = () => {
    const next: Theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // storage disabled: the choice just won't be remembered
    }

    const switchTheme = () => {
      applyTheme(next);
      flushSync(() => setTheme(next));
    };

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      switchTheme();
      return;
    }

    // Browsers without view transitions get a plain colour cross-fade.
    if (!document.startViewTransition) {
      const root = document.documentElement;
      root.classList.add('theme-fading');
      switchTheme();
      window.setTimeout(() => root.classList.remove('theme-fading'), 600);
      return;
    }

    // Reveal the new theme as a circle growing out of the button.
    const rect = buttonRef.current!.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const transition = document.startViewTransition(switchTheme);
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 800, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' }
      );
    });
  };

  const label = theme === 'dark' ? 'Switch to light mode' : theme === 'light' ? 'Switch to dark mode' : 'Toggle theme';

  return (
    <button ref={buttonRef} type="button" className="theme-toggle" onClick={toggle} aria-label={label} title={label}>
      {/* One shape for both: in dark mode the sun grows, a circle slides over it to
          cut out a crescent, and the rays spin away. */}
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <mask id={maskId}>
          <rect x="0" y="0" width="24" height="24" fill="#fff" />
          <circle className="theme-toggle-cutout" cx="24" cy="10" r="6" fill="#000" />
        </mask>
        <circle className="theme-toggle-core" cx="12" cy="12" r="5" fill="currentColor" mask={`url(#${maskId})`} />
        <g className="theme-toggle-rays" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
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
    </button>
  );
};

export default ThemeToggle;
