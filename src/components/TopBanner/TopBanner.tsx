'use client';

import React from 'react';
import { ScheduleDay } from '@/types';
import { useLocation } from '@/context/LocationContext';
import { useNow } from '@/hooks/useNow';
import { dhakaClock, dhakaDateKey } from '@/utils/dhakaTime';
import { findNextEvent, formatCountdown } from '@/utils/nextEvent';
import CelestialCanvas from '@/components/Animations/CelestialCanvas';

const DAY_MS = 24 * 60 * 60 * 1000;

const TopBanner: React.FC<{ schedule: ScheduleDay[] }> = ({ schedule }) => {
  const { currentDistrict } = useLocation();
  const now = useNow();

  const first = schedule[0];
  const last = schedule[schedule.length - 1];
  const todayKey = now ? dhakaDateKey(now) : null;
  const today = schedule.find((d) => d.isoDate === todayKey);
  const before = todayKey !== null && todayKey < first.isoDate;
  const after = todayKey !== null && todayKey > last.isoDate;

  // Outside Ramadan the card shows the nearest end of the month instead.
  const shown = today ?? (after ? last : first);

  const next = now ? findNextEvent(schedule, now.getTime()) : null;
  const msLeft = next && now ? next.at - now.getTime() : 0;

  let countdownLabel = '';
  if (next) {
    if (before) countdownLabel = msLeft > DAY_MS ? 'Ramadan starts in' : 'First Sehri ends in';
    else countdownLabel = next.kind === 'sehri' ? 'Sehri ends in' : 'Iftar in';
  }

  let badge = '';
  if (today) badge = `Ramadan ${today.day}`;
  else if (before) badge = 'Not started';
  else if (after) badge = 'Ended';

  const highlight = next && next.day.day === shown.day ? next.kind : null;

  return (
    <header className="top-banner">
      <CelestialCanvas />

      <div className="banner-intro">
        <p className="clock" aria-label="Current time in Bangladesh">
          <span className="clock-dot" aria-hidden="true" />
          {now ? dhakaClock(now) : ' '}
        </p>
        <p className="banner-arabic" lang="ar" dir="rtl">رَمَضَانُ كَرِيمْ</p>
        <h1>Ramadan Kareem</h1>
        <p className="banner-subtitle">Sehri &amp; Iftar times for Bangladesh · 1448 AH / 2027</p>
        <blockquote>
          “O you who have believed, decreed upon you is fasting as it was decreed upon those before you that
          you may become righteous.” <cite>Al-Baqarah 2:183</cite>
        </blockquote>
      </div>

      <div className="today-card">
        <div className="today-card-head">
          <h2>{today ? 'Today' : before ? 'First day' : 'Last day'}</h2>
          {badge && <span className={`today-badge ${today ? 'live' : ''}`}>{badge}</span>}
        </div>
        <p className="today-meta">
          {shown.dateLabel} · {shown.weekday} · {currentDistrict.name}
        </p>

        <dl className="today-times">
          <div className={highlight === 'sehri' ? 'next' : ''}>
            <dt>Sehri ends</dt>
            <dd>{shown.sehri}</dd>
          </div>
          <div>
            <dt>Fajr</dt>
            <dd>{shown.fajr}</dd>
          </div>
          <div className={highlight === 'iftar' ? 'next' : ''}>
            <dt>Iftar</dt>
            <dd>{shown.iftar}</dd>
          </div>
        </dl>

        {next && (
          <p className="countdown" aria-live="off">
            {countdownLabel} <strong>{formatCountdown(msLeft)}</strong>
          </p>
        )}
      </div>
    </header>
  );
};

export default TopBanner;
