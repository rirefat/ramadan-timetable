'use client';

import { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

export type Theme = 'light' | 'dark';

// Keep the storage key and colours in sync with the inline script in layout.tsx.
const STORAGE_KEY = 'ramadan_timetable_theme';
const META_COLORS: Record<Theme, string> = { light: '#6a74c9', dark: '#060a1c' };

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', META_COLORS[theme]);
}

/**
 * Current theme (null until mounted) and a toggle that reveals the new theme
 * as a circle growing out of `origin`.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme | null>(null);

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

  const toggleTheme = useCallback((origin?: HTMLElement | null) => {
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

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      switchTheme();
      return;
    }

    // Browsers without view transitions get a plain colour cross-fade.
    if (!document.startViewTransition || !origin) {
      const root = document.documentElement;
      root.classList.add('theme-fading');
      switchTheme();
      window.setTimeout(() => root.classList.remove('theme-fading'), 600);
      return;
    }

    const rect = origin.getBoundingClientRect();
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
  }, []);

  return { theme, toggleTheme };
}
