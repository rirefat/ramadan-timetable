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

/** "02:14:09", or "54 days" when it's more than a day away. */
export function formatCountdown(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(totalSeconds / 86400);
  if (days >= 1) return `${days} day${days > 1 ? 's' : ''}`;
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return [h, m, s].map((n) => String(n).padStart(2, '0')).join(':');
}
