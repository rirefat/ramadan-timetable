// Everything time-related is done in Bangladesh time, not the device's time zone,
// so "today" is correct even if someone's phone is set to another zone.
// Bangladesh is UTC+6 and has no daylight saving.

const DHAKA_UTC_OFFSET_HOURS = 6;

const dateKeyFmt = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Dhaka',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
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
