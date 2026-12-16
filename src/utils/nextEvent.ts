import { ScheduleDay } from '@/types';
import { dhakaTimeToEpoch } from './dhakaTime';

export interface NextEvent {
  kind: 'sehri' | 'iftar';
  day: ScheduleDay;
  at: number; // epoch ms
}

/** The next Sehri end or Iftar after `now`, or null once Ramadan is over. */
export function findNextEvent(schedule: ScheduleDay[], now: number): NextEvent | null {
  for (const day of schedule) {
    const sehriAt = dhakaTimeToEpoch(day.isoDate, day.sehri);
    if (sehriAt > now) return { kind: 'sehri', day, at: sehriAt };
    const iftarAt = dhakaTimeToEpoch(day.isoDate, day.iftar);
    if (iftarAt > now) return { kind: 'iftar', day, at: iftarAt };
  }
  return null;
}

export interface CountdownPart {
  value: string;
  unit?: string;
}

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Within a day: a single "02:14:09" part.
 * Further away: "54d 11h 32m 08s" as separate parts so the units can be styled.
 */
export function countdownParts(ms: number): CountdownPart[] {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const d = Math.floor(totalSeconds / 86400);
  const h = Math.floor((totalSeconds % 86400) / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;

  if (d === 0) return [{ value: `${pad(h)}:${pad(m)}:${pad(s)}` }];
  return [
    { value: String(d), unit: 'd' },
    { value: pad(h), unit: 'h' },
    { value: pad(m), unit: 'm' },
    { value: pad(s), unit: 's' },
  ];
}

/** Plain-text version, e.g. for screen readers: "54 days 11 hours 32 minutes". */
export function countdownLabel(ms: number): string {
  const totalMinutes = Math.max(0, Math.floor(ms / 60000));
  const d = Math.floor(totalMinutes / 1440);
  const h = Math.floor((totalMinutes % 1440) / 60);
  const m = totalMinutes % 60;
  const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;
  return [d && plural(d, 'day'), (d || h) && plural(h, 'hour'), plural(m, 'minute')].filter(Boolean).join(' ');
}

export type FastPhase = 'upcoming' | 'fasting' | 'completed';

export interface FastProgress {
  phase: FastPhase;
  /** Smooth 0–100 progress value for `<progress value>`. */
  percent: number;
  /** Integer 0–100 for display; capped at 99% until exact Iftar so 100% never appears early. */
  displayPercent: number;
  /** Formatted total fast length, e.g. "12h 34m". */
  durationLabel: string;
}

/**
 * Computes how much of `day`'s fast (Sehri end -> Iftar) has elapsed at `nowMs` in Dhaka time.
 */
export function getFastProgress(day: ScheduleDay, nowMs: number | null): FastProgress {
  const sehriAt = dhakaTimeToEpoch(day.isoDate, day.sehri);
  const iftarAt = dhakaTimeToEpoch(day.isoDate, day.iftar);
  const totalMs = Math.max(1, iftarAt - sehriAt);
  const totalMinutes = Math.round(totalMs / 60_000);
  const durationLabel = `${Math.floor(totalMinutes / 60)}h ${pad(totalMinutes % 60)}m`;

  if (nowMs === null || nowMs < sehriAt) {
    return { phase: 'upcoming', percent: 0, displayPercent: 0, durationLabel };
  }
  if (nowMs >= iftarAt) {
    return { phase: 'completed', percent: 100, displayPercent: 100, durationLabel };
  }

  const rawPercent = ((nowMs - sehriAt) / totalMs) * 100;
  const percent = Math.min(99.9, Math.max(0, rawPercent));
  const displayPercent = Math.min(99, Math.floor(percent));
  return { phase: 'fasting', percent, displayPercent, durationLabel };
}

/** Odd nights of the last ten days of Ramadan (21, 23, 25, 27, 29) — Laylat al-Qadr. */
export function isQadrNight(ramadanDay: number): boolean {
  return ramadanDay >= 21 && ramadanDay <= 29 && ramadanDay % 2 === 1;
}

export type EidStatus =
  | { phase: 'none' }
  | { phase: 'countdown'; msUntilEid: number }
  | { phase: 'eid' };

function nextIsoDate(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + 1)).toISOString().slice(0, 10);
}

/**
 * Post-Ramadan state in Dhaka time:
 * - Between Day 30's Iftar and midnight before Eid (Chand Raat): live Eid countdown.
 * - From 00:00 on 1 Shawwal (the day after Day 30) onward: Eid Mubarak.
 */
export function getEidStatus(schedule: ScheduleDay[], nowMs: number | null): EidStatus {
  if (nowMs === null || schedule.length === 0) return { phase: 'none' };
  const last = schedule[schedule.length - 1];
  const lastIftarAt = dhakaTimeToEpoch(last.isoDate, last.iftar);
  if (nowMs < lastIftarAt) return { phase: 'none' };

  const eidIsoDate = nextIsoDate(last.isoDate);
  const eidStartAt = dhakaTimeToEpoch(eidIsoDate, '12:00 AM');
  if (nowMs < eidStartAt) {
    return { phase: 'countdown', msUntilEid: eidStartAt - nowMs };
  }
  return { phase: 'eid' };
}
