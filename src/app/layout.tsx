import type { Metadata, Viewport } from 'next';
import { Amiri, Quicksand } from 'next/font/google';
import './globals.css';
import './theme-dark.css';
import { LocationProvider } from '@/context/LocationContext';

// Quicksand is a variable font: one file covers every weight.
const quicksand = Quicksand({ subsets: ['latin'], variable: '--font-sans' });
// Amiri is only used for the Arabic headings and duas, all at weight 700, so only that
// weight is loaded. Keep it preloaded: otherwise the browser finds it only after parsing
// the CSS, and it lands on the critical path (first paint went from 1.1 s to 1.7 s).
const amiri = Amiri({ subsets: ['arabic'], weight: '700', variable: '--font-arabic' });

export const metadata: Metadata = {
  title: 'Ramadan Timetable 2027 – Sehri & Iftar times for Bangladesh',
  description:
    'Sehri and Iftar times for Ramadan 2027 (1448 AH) for all 64 districts of Bangladesh, from the Islamic Foundation schedule. Includes a countdown and common duas.',
  icons: { icon: '/favicon.ico', apple: '/logo.png' },
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#6a74c9',
};

// Runs before the first paint so a dark-mode visitor never sees a flash of the
// light theme. Uses the saved choice, otherwise the device setting.
// Keep the storage key and colours in sync with src/hooks/useTheme.ts.
const themeScript = `(function () {
  try {
    var t = localStorage.getItem('ramadan_timetable_theme');
    if (t !== 'light' && t !== 'dark') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    var r = document.documentElement;
    r.dataset.theme = t;
    r.style.colorScheme = t;
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', t === 'dark' ? '#060a1c' : '#6a74c9');
  } catch (e) {}
})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the theme script changes <html> attributes before React loads.
    <html lang="en" className={`${quicksand.variable} ${amiri.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* The banner background is the largest thing on screen; start fetching it before the CSS is parsed. */}
        <link rel="preload" href="/img/bg.jpg" as="image" fetchPriority="high" />
      </head>
      <body>
        <LocationProvider>
          <div id="root">{children}</div>
        </LocationProvider>
      </body>
    </html>
  );
}
