// Everything time-related is done in Bangladesh time, not the device's time zone,
// so "today" is correct even if someone's phone is set to another zone.
// Bangladesh is UTC+6 and has no daylight saving.

const DHAKA_UTC_OFFSET_HOURS = 6;
const DAY_MS = 24 * 60 * 60 * 1000;

const dateKeyFmt = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Dhaka',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

const dateLabelFmt = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Dhaka',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const weekdayFmt = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Dhaka',
  weekday: 'long',
});

const hijriFmt = new Intl.DateTimeFormat('en-GB-u-ca-islamic-umalqura', {
  timeZone: 'Asia/Dhaka',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const clockFmt = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Dhaka',
  hour: 'numeric',
  minute: '2-digit',
  second: '2-digit',
});

/** "2027-02-09" for the given moment, in Dhaka. */
export function dhakaDateKey(date: Date): string {
  return dateKeyFmt.format(date);
}

/** "16 December 2026" for the given moment, in Dhaka. */
export function dhakaDateLabel(date: Date): string {
  return dateLabelFmt.format(date);
}

/** "Wednesday" for the given moment, in Dhaka. */
export function dhakaWeekday(date: Date): string {
  return weekdayFmt.format(date);
}

/**
 * Current Hijri date in Bangladesh (e.g. "6 Rajab 1448"), in Dhaka time.
 * Shifted by -1 day from Umm al-Qura to align with Bangladesh's local crescent sighting.
 */
export function dhakaHijriDate(date: Date): string {
  const shifted = new Date(date.getTime() - DAY_MS);
  const parts = hijriFmt.formatToParts(shifted);
  const day = parts.find((p) => p.type === 'day')?.value ?? '';
  const month = parts.find((p) => p.type === 'month')?.value ?? '';
  const year = parts.find((p) => p.type === 'year')?.value ?? '';
  return day && month && year ? `${day} ${month} ${year}` : '';
}

/** "8:41:07 PM" in Dhaka. */
export function dhakaClock(date: Date): string {
  return clockFmt.format(date);
}

/** Epoch ms for a schedule time like "5:18 AM" on an ISO date, in Dhaka. */
export function dhakaTimeToEpoch(isoDate: string, time: string): number {
  const match = time.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) throw new Error(`Unexpected time format: ${time}`);
  let hours = Number(match[1]) % 12;
  if (match[3].toUpperCase() === 'PM') hours += 12;
  const [y, m, d] = isoDate.split('-').map(Number);
  return Date.UTC(y, m - 1, d, hours - DHAKA_UTC_OFFSET_HOURS, Number(match[2]));
}
