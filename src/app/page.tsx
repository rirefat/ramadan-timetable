'use client';

import React, { useMemo } from 'react';
import TopBanner from '@/components/TopBanner/TopBanner';
import MainBody from '@/components/MainBody/MainBody';
import Footer from '@/components/Footer/Footer';
import ScrollToTop from '@/components/ScrollToTop/ScrollToTop';
import ScrollProgressChaser from '@/components/Animations/ScrollProgressChaser';
import CalligraphyBackground from '@/components/IslamicCalligraphy/CalligraphyBackground';
import { getScheduleForDistrict } from '@/data/districtSchedules2027';
import { DOA_DATA } from '@/data/doaData';
import { useLocation } from '@/context/LocationContext';

export default function Home() {
  const { currentDistrict } = useLocation();

  const calibratedSchedule = useMemo(() => {
    return getScheduleForDistrict(currentDistrict.id);
  }, [currentDistrict.id]);

  return (
    <div className='main-container'>
      <CalligraphyBackground />
      <ScrollProgressChaser />
      <TopBanner scheduleData={calibratedSchedule} />
      <MainBody scheduleData={calibratedSchedule} doaData={DOA_DATA} />
      <Footer />
      
      <ScrollToTop />
    </div>
  );
}
