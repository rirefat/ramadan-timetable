'use client';

import React from 'react';
import { BsFillMoonStarsFill } from 'react-icons/bs';
import { ScheduleDay } from '@/types';
import { useNow } from '@/hooks/useNow';
import { dhakaClock, dhakaDateKey } from '@/utils/dhakaTime';
import { countdownLabel, countdownParts, findNextEvent } from '@/utils/nextEvent';
import CelestialCanvas from '@/components/Animations/CelestialCanvas';
import ThemeToggle from '@/components/ThemeToggle/ThemeToggle';

const DAY_MS = 24 * 60 * 60 * 1000;

interface TopBannerProps {
  schedule: ScheduleDay[];
}

const TopBanner: React.FC<TopBannerProps> = ({ schedule }) => {
  const now = useNow();

  const first = schedule[0];
  const last = schedule[schedule.length - 1];
  const todayKey = now ? dhakaDateKey(now) : null;
  const today = schedule.find((d) => d.isoDate === todayKey);
  const before = todayKey !== null && todayKey < first.isoDate;
  const after = todayKey !== null && todayKey > last.isoDate;

  // Outside Ramadan the card previews day 1 (or shows the last day once it's over).
  const shown = today ?? (after ? last : first);

  const next = now ? findNextEvent(schedule, now.getTime()) : null;
  const msLeft = next && now ? next.at - now.getTime() : 0;

  let eventLabel = '';
  if (next) {
    if (before) eventLabel = msLeft > DAY_MS ? 'Ramadan starts in' : 'First Sehri ends in';
    else eventLabel = next.kind === 'sehri' ? 'Sehri ends in' : 'Iftar in';
  }

  let badge = 'Day 1 Preview';
  if (today) badge = `Ramadan ${today.day}`;
  else if (after) badge = 'Ramadan Ended';

  return (
    <div className='top-banner'>
      <CelestialCanvas />
      <div className="banner-calligraphy-texture" aria-hidden="true" />

      <div className="top-left">
        <div className="current-time-section">
          {/* nbsp keeps the box its full height before the clock starts */}
          <h4 className='current-time'>{now ? dhakaClock(now) : '\u00a0'}</h4>
          <img src="/img/red-dot.webp" alt="" width={112} height={112} decoding="async" />
          <ThemeToggle />
        </div>
        <div className="hero-calligraphy-wrap">
          <span className="hero-calligraphy-arabic" dir="rtl" lang="ar">
            رَمَضَانُ كَرِيمْ
          </span>
          <h1>Ramadan Kareem</h1>
        </div>
        <h3>SAHRI AND IFTAR TIME SCHEDULE 2027</h3>
        <p>"O you who have believed, decreed upon you is fasting as it was decreed upon those before you that you may become righteous" <strong>-- Surat Al-Baqarah 2:183</strong></p>
      </div>

      <div className="top-right-card">
        <div className="schedule-card-header">
          <h2 className="schedule-card-title">Today's Schedule</h2>
          <span className={`schedule-status-badge ${today ? 'active' : 'preview'}`}>
            <span className="status-dot" />
            <span>{badge}</span>
          </span>
        </div>

        <div className="schedule-date-row">
          <div className="date-info">
            <span className="date-main">{shown.dateLabel}</span>
            <span className="date-day">• {shown.weekday}</span>
          </div>
          <div className="ramadan-day-badge">
            <BsFillMoonStarsFill size={11} className="moon-star-icon" />
            <span>Day {shown.day}</span>
          </div>
        </div>

        <div className="schedule-timings-grid">
          <div className="timing-slot slot-sehri">
            <div className="slot-label-group">
              <span className="slot-indicator dot-sehri" />
              <span className="slot-name">Sehri Ends</span>
            </div>
            <span className="slot-time">{shown.sehri}</span>
          </div>

          <div className="timing-slot slot-fajar">
            <div className="slot-label-group">
              <span className="slot-indicator dot-fajar" />
              <span className="slot-name">Fajr Azan</span>
            </div>
            <span className="slot-time">{shown.fajr}</span>
          </div>

          <div className="timing-slot slot-ifter">
            <div className="slot-label-group">
              <span className="slot-indicator dot-ifter" />
              <span className="slot-name">Iftar Time</span>
            </div>
            <span className="slot-time highlight-ifter">{shown.iftar}</span>
          </div>
        </div>

        {/* Rendered with a placeholder before the clock starts, so the card (the
            largest element on the page) doesn't change height after loading. */}
        {(!now || next) && (
          <div className="schedule-countdown-row">
            <span className="countdown-label">{next ? eventLabel : 'Next'}</span>
            {next ? (
              <span className="countdown-value" role="timer" aria-label={countdownLabel(msLeft)}>
                {countdownParts(msLeft).map((part) => (
                  <span key={part.unit ?? 'clock'} className="countdown-part">
                    {part.value}
                    {part.unit && <small className="countdown-unit">{part.unit}</small>}
                  </span>
                ))}
              </span>
            ) : (
              <span className="countdown-value">--</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TopBanner;
