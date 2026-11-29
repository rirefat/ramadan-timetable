'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { ScheduleItem } from '@/types';
import { Sparkles, Moon, Sun, Clock } from 'lucide-react';

interface LiveCountdownChaserProps {
  scheduleData: ScheduleItem[];
  districtName?: string;
}

interface CountdownState {
  label: string;
  subLabel: string;
  type: 'iftar' | 'sehri' | 'upcoming';
  hours: number;
  minutes: number;
  seconds: number;
  days?: number;
  targetTimeFormatted: string;
  progressPercent: number; // 0 to 100
}

function parseTimeToDate(timeStr: string, referenceDate: Date): Date | null {
  if (!timeStr) return null;
  const clean = timeStr.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!clean) return null;

  let hours = parseInt(clean[1], 10);
  const minutes = parseInt(clean[2], 10);
  const meridian = clean[3].toUpperCase();

  if (meridian === 'PM' && hours < 12) hours += 12;
  if (meridian === 'AM' && hours === 12) hours = 0;

  const result = new Date(referenceDate);
  result.setHours(hours, minutes, 0, 0);
  return result;
}

const LiveCountdownChaser: React.FC<LiveCountdownChaserProps> = ({ scheduleData, districtName }) => {
  const [now, setNow] = useState<Date>(new Date());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const countdown = useMemo<CountdownState>(() => {
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const date = now.getDate();
    const todayISO = `${year}-${String(month).padStart(2, '0')}-${String(date).padStart(2, '0')}`;
    const shortDateM_D_Y = `${month}/${date}/${year}`;

    // Find today in schedule
    const todayIndex = scheduleData.findIndex(
      (item) => item.shortDate === shortDateM_D_Y || item.shortDate === todayISO
    );

    if (todayIndex !== -1) {
      const todayItem = scheduleData[todayIndex];
      const todaySehri = parseTimeToDate(todayItem.sehri, now);
      const todayIfter = parseTimeToDate(todayItem.ifter, now);

      if (todaySehri && todayIfter) {
        // 1. Before today's Sehri (early morning before dawn)
        if (now < todaySehri) {
          const diffMs = todaySehri.getTime() - now.getTime();
          const totalDuration = 5 * 3600 * 1000; // estimated 5 hours night window
          const progress = Math.min(100, Math.max(0, 100 - (diffMs / totalDuration) * 100));

          return {
            label: "Sehri Closes In",
            subLabel: `Day ${todayItem.serial} • Fasting starts soon`,
            type: 'sehri',
            hours: Math.floor((diffMs / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((diffMs / (1000 * 60)) % 60),
            seconds: Math.floor((diffMs / 1000) % 60),
            targetTimeFormatted: todayItem.sehri,
            progressPercent: progress,
          };
        }

        // 2. Active Fasting Time (between Sehri and Iftar)
        if (now >= todaySehri && now < todayIfter) {
          const diffMs = todayIfter.getTime() - now.getTime();
          const totalFastingMs = todayIfter.getTime() - todaySehri.getTime();
          const elapsedMs = now.getTime() - todaySehri.getTime();
          const progress = Math.min(100, Math.max(0, (elapsedMs / totalFastingMs) * 100));

          return {
            label: "Iftar In",
            subLabel: `Day ${todayItem.serial} • Fasting in progress`,
            type: 'iftar',
            hours: Math.floor((diffMs / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((diffMs / (1000 * 60)) % 60),
            seconds: Math.floor((diffMs / 1000) % 60),
            targetTimeFormatted: todayItem.ifter,
            progressPercent: progress,
          };
        }

        // 3. After today's Iftar -> Count down to tomorrow's Sehri
        const tomorrowIndex = todayIndex + 1;
        const tomorrowItem = scheduleData[tomorrowIndex];
        if (tomorrowItem) {
          const tomorrow = new Date(now);
          tomorrow.setDate(tomorrow.getDate() + 1);
          const tomorrowSehri = parseTimeToDate(tomorrowItem.sehri, tomorrow);

          if (tomorrowSehri) {
            const diffMs = tomorrowSehri.getTime() - now.getTime();
            const totalNightMs = tomorrowSehri.getTime() - todayIfter.getTime();
            const elapsedNightMs = now.getTime() - todayIfter.getTime();
            const progress = Math.min(100, Math.max(0, (elapsedNightMs / totalNightMs) * 100));

            return {
              label: "Next Sehri In",
              subLabel: `Taraweeh & Night • Day ${tomorrowItem.serial}`,
              type: 'sehri',
              hours: Math.floor((diffMs / (1000 * 60 * 60)) % 24),
              minutes: Math.floor((diffMs / (1000 * 60)) % 60),
              seconds: Math.floor((diffMs / 1000) % 60),
              targetTimeFormatted: tomorrowItem.sehri,
              progressPercent: progress,
            };
          }
        }
      }
    }

    // Default: Outside Ramadan (Countdown to 1st Ramadan 2026: 19 Feb 2026, 05:12 AM)
    const ramadanStart = new Date(2026, 1, 19, 5, 12, 0); // Month is 0-indexed: 1 = February
    const diffMs = ramadanStart.getTime() - now.getTime();

    if (diffMs > 0) {
      const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diffMs / (1000 * 60)) % 60);
      const seconds = Math.floor((diffMs / 1000) % 60);

      return {
        label: "Ramadan 2026 Begins In",
        subLabel: "1st Ramadan (1447 AH)",
        type: 'upcoming',
        days,
        hours,
        minutes,
        seconds,
        targetTimeFormatted: "19 Feb 2026, 5:12 AM",
        progressPercent: Math.min(100, Math.max(10, 100 - (days / 90) * 100)),
      };
    }

    // If past 2026 Ramadan, display 1st Ramadan preview
    const firstItem = scheduleData[0] || { sehri: "5:12 AM", ifter: "5:58 PM" };
    return {
      label: "Next Iftar Schedule",
      subLabel: "Ramadan Kareem",
      type: 'iftar',
      hours: 0,
      minutes: 0,
      seconds: 0,
      targetTimeFormatted: firstItem.ifter,
      progressPercent: 100,
    };
  }, [now, scheduleData]);

  if (!mounted) {
    return null;
  }

  const isIftar = countdown.type === 'iftar';
  const isUpcoming = countdown.type === 'upcoming';

  return (
    <div className={`countdown-chaser-card ${countdown.type}`}>
      {/* Animated Light Chaser Ring Border */}
      <div className="chaser-orbit-track" aria-hidden="true">
        <div className="chaser-orbit-spark" />
      </div>

      <div className="countdown-card-inner">
        {/* Header row: Live status badge & District */}
        <div className="countdown-header-row">
          <div className="live-status-badge">
            <span className="live-ping-dot" />
            <span className="live-badge-text">
              {isIftar ? 'Fasting Active' : isUpcoming ? 'Countdown' : 'Night Period'}
            </span>
          </div>

          {districtName && (
            <span className="countdown-district-tag" title={`Times adjusted for ${districtName}`}>
              {districtName}
            </span>
          )}
        </div>

        {/* Main Countdown Display */}
        <div className="countdown-main-content">
          <div className="countdown-title-area">
            <div className="countdown-icon-wrap">
              {isIftar ? (
                <Sun size={18} className="countdown-icon icon-sun" />
              ) : isUpcoming ? (
                <Sparkles size={18} className="countdown-icon icon-sparkle" />
              ) : (
                <Moon size={18} className="countdown-icon icon-moon" />
              )}
            </div>
            <div>
              <h4 className="countdown-label">{countdown.label}</h4>
              <p className="countdown-sublabel">{countdown.subLabel}</p>
            </div>
          </div>

          {/* Time Digits Counter */}
          <div className="countdown-digits-wrapper" aria-live="polite">
            {countdown.days !== undefined && countdown.days > 0 && (
              <>
                <div className="digit-box">
                  <span className="digit-value">{String(countdown.days).padStart(2, '0')}</span>
                  <span className="digit-unit">Days</span>
                </div>
                <span className="digit-separator">:</span>
              </>
            )}

            <div className="digit-box">
              <span className="digit-value">{String(countdown.hours).padStart(2, '0')}</span>
              <span className="digit-unit">Hours</span>
            </div>

            <span className="digit-separator">:</span>

            <div className="digit-box">
              <span className="digit-value">{String(countdown.minutes).padStart(2, '0')}</span>
              <span className="digit-unit">Mins</span>
            </div>

            <span className="digit-separator">:</span>

            <div className="digit-box">
              <span className="digit-value active-pulse">{String(countdown.seconds).padStart(2, '0')}</span>
              <span className="digit-unit">Secs</span>
            </div>
          </div>
        </div>

        {/* Dynamic Progress Bar with Chasing Light head */}
        <div className="countdown-progress-track" title={`${Math.round(countdown.progressPercent)}% elapsed`}>
          <div
            className="countdown-progress-fill"
            style={{ width: `${Math.max(5, countdown.progressPercent)}%` }}
          >
            <span className="chasing-lead-spark" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveCountdownChaser;
