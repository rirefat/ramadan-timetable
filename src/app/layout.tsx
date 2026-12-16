import type { Metadata, Viewport } from 'next';
import { Amiri, Quicksand } from 'next/font/google';
import './globals.css';
import { LocationProvider } from '@/context/LocationContext';

const quicksand = Quicksand({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-sans' });
const amiri = Amiri({ subsets: ['arabic'], weight: ['400', '700'], variable: '--font-arabic' });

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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${quicksand.variable} ${amiri.variable}`}>
      <body>
        <LocationProvider>
          <div id="root">{children}</div>
        </LocationProvider>
      </body>
    </html>
  );
}
