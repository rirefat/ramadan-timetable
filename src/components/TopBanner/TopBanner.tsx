'use client';

import React, { useState, useEffect } from 'react';
import { BsFillMoonStarsFill } from 'react-icons/bs';
import { ScheduleItem } from '@/types';
import CelestialCanvas from '@/components/Animations/CelestialCanvas';
import CardSpotlightTilt from '@/components/Animations/CardSpotlightTilt';

interface TopBannerProps {
  scheduleData: ScheduleItem[];
}

const TopBanner: React.FC<TopBannerProps> = ({ scheduleData }) => {
  const [time, setTime] = useState('');
  const [day, setDay] = useState('');
  const [date, setDate] = useState<number | string>('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState<number | string>('');

  const dayList = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const monthList = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  useEffect(() => {
    const updateTime = () => {
      const d = new Date();
      setTime(d.toLocaleTimeString());
      setDay(dayList[d.getDay()]);
      setDate(d.getDate());
      setMonth(monthList[d.getMonth()]);
      setYear(d.getFullYear());
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const now = new Date();
  const yearNum = now.getFullYear();
  const monthNum = now.getMonth() + 1;
  const dateNum = now.getDate();
  const todayISO = `${yearNum}-${String(monthNum).padStart(2, '0')}-${String(dateNum).padStart(2, '0')}`;
  const shortDateM_D_Y = `${monthNum}/${dateNum}/${yearNum}`;
  const formattedFullDate = `${dateNum} ${monthList[now.getMonth()]} ${yearNum}`;

  const today = scheduleData.filter((singleData) => {
    return singleData.shortDate === shortDateM_D_Y ||
           singleData.shortDate === todayISO ||
           singleData.date === formattedFullDate ||
           singleData.shortDate === now.toLocaleDateString();
  });

  const isTodayInRamadan = today.length > 0;
  const activeItem = isTodayInRamadan ? today[0] : scheduleData[0];

  const ramadanSerial = activeItem?.serial || 1;
  const sehri = activeItem?.sehri || '5:12 AM';
  const fajar = activeItem?.fajar || '5:13 AM';
  const ifter = activeItem?.ifter || '5:58 PM';
  const displayDate = isTodayInRamadan ? `${date} ${month} ${year}` : (activeItem?.date || '19 February 2026');
  const displayDay = isTodayInRamadan ? day : (activeItem?.day || 'Thursday');

  return (
    <div className='top-banner'>
      {/* Background Interactive Celestial Canvas & Stardust Chaser */}
      <CelestialCanvas />
      {/* Ambient Calligraphic Watermark Texture */}
      <div className="banner-calligraphy-texture" aria-hidden="true" />

      <div className="top-left">
        <div className="current-time-section">
          <h4 className='current-time'>{time}</h4>
          <img src="/img/2-red-dot.gif" alt="" />
        </div>
        <div className="hero-calligraphy-wrap">
          <span className="hero-calligraphy-arabic" dir="rtl" lang="ar">
            رَمَضَانُ كَرِيمْ
          </span>
          <h1>Ramadan Kareem</h1>
        </div>
        <h3>SAHRI AND IFTER TIME SCHEDULE</h3>
        <p>"O you who have believed, decreed upon you is fasting as it was decreed upon those before you that you may become righteous" <strong>-- Surat Al-Baqarah 2:183</strong></p>
      </div>

      {/* Unified, Clean & Minimal Today's Schedule Card */}
      <CardSpotlightTilt className="top-right-card" maxTilt={4} spotlightColor="rgba(106, 116, 201, 0.12)">
        {/* Card Header: Title & Status Badge */}
        <div className="schedule-card-header">
          <div className="schedule-card-title-group">
            <span className="schedule-card-subtitle" dir="rtl" lang="ar">
              جَدْوَلُ الْيَوْمِ
            </span>
            <h2 className="schedule-card-title">Today's Schedule</h2>
          </div>
          <span className={`schedule-status-badge ${isTodayInRamadan ? 'active' : 'preview'}`}>
            <span className="status-dot" />
            <span>{isTodayInRamadan ? `Ramadan ${ramadanSerial}` : 'Day 1 Preview'}</span>
          </span>
        </div>

        {/* Date Row */}
        <div className="schedule-date-row">
          <div className="date-info">
            <span className="date-main">{displayDate}</span>
            <span className="date-day">• {displayDay}</span>
          </div>
          <div className="ramadan-day-badge">
            <BsFillMoonStarsFill size={11} className="moon-star-icon" />
            <span>Day {ramadanSerial}</span>
          </div>
        </div>

        {/* Timings List */}
        <div className="schedule-timings-grid">
          <div className="timing-slot slot-sehri">
            <div className="slot-label-group">
              <span className="slot-indicator dot-sehri" />
              <span className="slot-name">Sehri Ends</span>
            </div>
            <span className="slot-time">{sehri}</span>
          </div>

          <div className="timing-slot slot-fajar">
            <div className="slot-label-group">
              <span className="slot-indicator dot-fajar" />
              <span className="slot-name">Fajar (Dawn)</span>
            </div>
            <span className="slot-time">{fajar}</span>
          </div>

          <div className="timing-slot slot-ifter">
            <div className="slot-label-group">
              <span className="slot-indicator dot-ifter" />
              <span className="slot-name">Iftar Time</span>
            </div>
            <span className="slot-time highlight-ifter">{ifter}</span>
          </div>
        </div>
      </CardSpotlightTilt>
    </div>
  );
};

export default TopBanner;
