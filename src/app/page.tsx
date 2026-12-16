'use client';

import React, { useMemo } from 'react';
import TopBanner from '@/components/TopBanner/TopBanner';
import MainBody from '@/components/MainBody/MainBody';
import Footer from '@/components/Footer/Footer';
import ScrollToTop from '@/components/ScrollToTop/ScrollToTop';
import QuickMenu from '@/components/QuickMenu/QuickMenu';
import ScrollProgressChaser from '@/components/Animations/ScrollProgressChaser';
import CalligraphyBackground from '@/components/IslamicCalligraphy/CalligraphyBackground';
import { getScheduleForDistrict } from '@/data/schedule2027';
import { DUAS } from '@/data/duas';
import { useLocation } from '@/context/LocationContext';
import { useNow } from '@/hooks/useNow';
import { dhakaDateKey } from '@/utils/dhakaTime';

export default function Home() {
  const { currentDistrict } = useLocation();
  const schedule = useMemo(() => getScheduleForDistrict(currentDistrict.id), [currentDistrict.id]);

  // Only used to highlight today's row, so once a minute is plenty.
  const now = useNow(60_000);
  const todayIso = now ? dhakaDateKey(now) : null;

  return (
    <div className='main-container'>
      <CalligraphyBackground />
      <ScrollProgressChaser />
      <TopBanner schedule={schedule} district={currentDistrict} />
      <MainBody schedule={schedule} duas={DUAS} todayIso={todayIso} />
      <Footer />

      <ScrollToTop />
      <QuickMenu />
    </div>
  );
}
