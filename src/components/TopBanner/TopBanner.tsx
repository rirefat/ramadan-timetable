'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { BsFillMoonStarsFill } from 'react-icons/bs';
import { District } from '@/data/districtsData';
import { ScheduleDay } from '@/types';
import { useNow } from '@/hooks/useNow';
import { dhakaClock, dhakaDateKey, dhakaDateLabel, dhakaHijriDate, dhakaWeekday } from '@/utils/dhakaTime';
import { countdownLabel, countdownParts, findNextEvent, getEidStatus, getFastProgress, isQadrNight } from '@/utils/nextEvent';
import { shareTodaySchedule } from '@/utils/shareSchedule';
import CelestialCanvas from '@/components/Animations/CelestialCanvas';

const DAY_MS = 24 * 60 * 60 * 1000;

type ShareVisualState = 'idle' | 'shared' | 'copied' | 'failed';

interface TopBannerProps {
  schedule: ScheduleDay[];
  district: District;
}

const TopBanner: React.FC<TopBannerProps> = ({ schedule, district }) => {
  const now = useNow();
  const fastProgressId = useId();
  const [shareState, setShareState] = useState<ShareVisualState>('idle');
  const [statusText, setStatusText] = useState('');
  const timerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastAnnouncementRef = useRef('');

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const first = schedule[0];
  const last = schedule[schedule.length - 1];
  const todayKey = now ? dhakaDateKey(now) : null;
  const today = schedule.find((d) => d.isoDate === todayKey);
  const before = todayKey !== null && todayKey < first.isoDate;
  const after = todayKey !== null && todayKey > last.isoDate;

  // Outside Ramadan the card previews day 1 (or shows the last day once it's over).
  const shown = today ?? (after ? last : first);

  const nowMs = now ? now.getTime() : null;
  const next = nowMs !== null ? findNextEvent(schedule, nowMs) : null;
  const eidStatus = getEidStatus(schedule, nowMs);
  const msLeft =
    eidStatus.phase === 'countdown'
      ? eidStatus.msUntilEid
      : next && nowMs !== null
        ? next.at - nowMs
        : 0;

  let eventLabel = '';
  if (eidStatus.phase === 'countdown') {
    eventLabel = 'Eid-ul-Fitr in';
  } else if (next) {
    if (before) eventLabel = msLeft > DAY_MS ? 'Ramadan starts in' : 'First Sehri ends in';
    else eventLabel = next.kind === 'sehri' ? 'Sehri ends in' : 'Iftar in';
  }

  let badge = 'Day 1 Preview';
  let badgeTone: 'active' | 'preview' | 'eid' = 'preview';
  if (eidStatus.phase === 'eid') {
    badge = 'Eid Mubarak';
    badgeTone = 'eid';
  } else if (eidStatus.phase === 'countdown') {
    badge = 'Eid Eve';
    badgeTone = 'eid';
  } else if (today) {
    badge = isQadrNight(today.day) ? `✦ Ramadan ${today.day}` : `Ramadan ${today.day}`;
    badgeTone = 'active';
  }

  // Always show today's live Gregorian & Hijri date in Dhaka time; during Ramadan
  // lock the Hijri date to the official Islamic Foundation schedule day.
  const currentDateLabel = now ? dhakaDateLabel(now) : '\u00a0';
  const currentWeekday = now ? dhakaWeekday(now) : '';
  const currentHijriDate = today ? today.hijriDate : now ? dhakaHijriDate(now) : '\u00a0';

  const fastProgress = getFastProgress(shown, nowMs);

  let fastLabel = `Day ${shown.day} fast`;
  if (today) {
    if (fastProgress.phase === 'fasting') fastLabel = 'Fasting progress';
    else if (fastProgress.phase === 'completed') fastLabel = 'Fast completed';
    else fastLabel = "Today's fast";
  }

  const fastSummary =
    fastProgress.phase === 'upcoming'
      ? fastProgress.durationLabel
      : `${fastProgress.displayPercent}% · ${fastProgress.durationLabel}`;

  const announceShare = (state: Exclude<ShareVisualState, 'idle'>, baseMessage: string) => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);

    setShareState('idle');
    setStatusText('');

    // VoiceOver skips identical back-to-back live-region announcements; a trailing NBSP makes repeats distinct.
    let message = baseMessage;
    if (message === lastAnnouncementRef.current) message += '\u00a0';
    lastAnnouncementRef.current = message;

    rafRef.current = window.requestAnimationFrame(() => {
      setShareState(state);
      setStatusText(message);
    });

    timerRef.current = window.setTimeout(() => {
      setShareState('idle');
      setStatusText('');
      timerRef.current = null;
    }, 2200);
  };

  const handleShare = async () => {
    const outcome = await shareTodaySchedule(shown, district);
    if (outcome === 'cancelled') return;
    if (outcome === 'shared') announceShare('shared', 'Shared');
    else if (outcome === 'copied') announceShare('copied', 'Copied');
    else announceShare('failed', 'Copy failed');
  };

  return (
    <div className='top-banner'>
      <CelestialCanvas />
      <div className="banner-calligraphy-texture" aria-hidden="true" />

      <div className="top-left">
        <div className="current-time-section">
          {/* nbsp keeps the box its full height before the clock starts */}
          <h4 className='current-time'>{now ? dhakaClock(now) : '\u00a0'}</h4>
          <img src="/img/red-dot.webp" alt="" width={112} height={112} decoding="async" />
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
          <span className={`schedule-status-badge ${badgeTone}`}>
            <span className="status-dot" />
            <span>{badge}</span>
          </span>
        </div>

        <div className="schedule-date-row">
          <div className="date-info">
            <span className="date-main">{currentDateLabel}</span>
            {currentWeekday && <span className="date-day">• {currentWeekday}</span>}
          </div>
          <div className="ramadan-day-badge" title={currentHijriDate.trim() ? `Hijri date: ${currentHijriDate} AH` : undefined}>
            <BsFillMoonStarsFill size={11} className="moon-star-icon" aria-hidden="true" />
            <span>{currentHijriDate}</span>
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
        {eidStatus.phase === 'eid' ? (
          <div className="schedule-eid-banner" role="status">
            <span className="eid-arabic" dir="rtl" lang="ar">
              عِيدٌ مُبَارَكْ
            </span>
            <p className="eid-title">Eid Mubarak!</p>
            <p className="eid-blessing">Taqabbalallahu minna wa minkum — May Allah accept our fasts and prayers.</p>
          </div>
        ) : (
          <div className={`schedule-countdown-row${fastProgress.phase === 'completed' ? ' is-completed' : ''}`}>
            {(!now || next || eidStatus.phase === 'countdown') && (
              <div className="countdown-top-line">
                <span className="countdown-label">{next || eidStatus.phase === 'countdown' ? eventLabel : 'Next'}</span>
                {next || eidStatus.phase === 'countdown' ? (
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

            <div className="fast-progress-block">
              <div className="fast-progress-meta">
                <label htmlFor={fastProgressId} className="fast-progress-label">
                  {fastLabel}
                </label>
                <span className="fast-progress-pct" data-phase={fastProgress.phase}>
                  {fastSummary}
                </span>
              </div>
              <progress
                id={fastProgressId}
                className="fast-progress-bar"
                max={100}
                value={fastProgress.percent}
                data-phase={fastProgress.phase}
              />
            </div>
          </div>
        )}

        <div className="schedule-card-footer">
          <div className="schedule-district-pill">
            <svg
              className="district-pill-icon"
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span className="district-pill-en">{district.name}</span>
            <span className="district-pill-bn">({district.bnName})</span>
          </div>

          <span className="schedule-share-wrap">
            <button
              type="button"
              className="schedule-share-btn"
              data-copied={shareState === 'copied' || shareState === 'shared' ? '' : undefined}
              data-failed={shareState === 'failed' ? '' : undefined}
              aria-label={`Share ${district.name} times`}
              onClick={handleShare}
            >
              {shareState === 'copied' || shareState === 'shared' ? (
                <svg
                  className="share-btn-icon"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : shareState === 'failed' ? (
                <svg
                  className="share-btn-icon"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              ) : (
                <svg
                  className="share-btn-icon"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                  <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                </svg>
              )}
              <span>Share</span>
            </button>
            <span
              className={`share-status-tip${statusText ? ' visible' : ''}${shareState === 'failed' ? ' failed' : ''}`}
              role="status"
            >
              {statusText}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default TopBanner;
