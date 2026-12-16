import { District } from '@/data/districtsData';
import { Ashra, ScheduleDay } from '@/types';

export type ShareOutcome = 'shared' | 'copied' | 'cancelled' | 'failed';

const DIVIDER = '━━━━━━━━━━━━━━━━━━━━━━━';

const ASHRA_LABELS: Record<Ashra, string> = {
  rahmat: '1st Ashra (Rahmat)',
  magfirat: '2nd Ashra (Magfirat)',
  najat: '3rd Ashra (Najat)',
};

/**
 * Formats a district's daily timings into a warm, executive, universally aligned message.
 *
 * - Arabic calligraphy sits on its own line to prevent BiDi reordering in chat apps.
 * - Single-codepoint emojis + uniform-width times (always H:MM AM/PM) keep the vertical
 *   separator and labels aligned to the pixel in both proportional and monospace fonts.
 */
export function formatScheduleShareText(day: ScheduleDay, district: District, url?: string): string {
  const lines = [
    'رَمَضَانُ كَرِيمْ',
    '🌙 Ramadan Kareem 2027',
    '',
    `📍 ${district.name} (${district.bnName})`,
    `📅 ${day.weekday}, ${day.dateLabel}`,
    `✨ ${day.day} Ramadan 1448 AH • ${ASHRA_LABELS[day.ashra]}`,
    '',
    DIVIDER,
    `🌙  ${day.sehri}  │  Sehri Ends`,
    `🕌  ${day.fajr}  │  Fajr Azan`,
    `🌅  ${day.iftar}  │  Iftar Time`,
    DIVIDER,
    '',
    '🤲 May Allah accept our fasts & prayers.',
    'Source • Islamic Foundation Bangladesh',
  ];

  if (url) {
    lines.push(`🔗 ${url}`);
  }

  return lines.join('\n');
}

function getShareUrl(): string | undefined {
  if (typeof window === 'undefined') return undefined;
  const { protocol, hostname, origin, pathname } = window.location;
  if (protocol !== 'http:' && protocol !== 'https:') return undefined;
  if (hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '::1') return undefined;
  return `${origin}${pathname}`;
}

function legacyCopy(text: string): boolean {
  const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const field = Object.assign(document.createElement('textarea'), { value: text });
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

async function copyText(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to synchronous legacy fallback when clipboard permission is denied or unavailable.
    }
  }
  return legacyCopy(text);
}

/**
 * Shares the given day's schedule through the native Web Share sheet when available,
 * falling back to copying the formatted message to the clipboard on desktop browsers.
 */
export async function shareTodaySchedule(day: ScheduleDay, district: District): Promise<ShareOutcome> {
  const url = getShareUrl();
  const title = `Ramadan Kareem 2027 — ${district.name} (${day.dateLabel})`;
  // Keep any public URL neatly at the bottom of `text` rather than in `shareData.url`,
  // since macOS/iOS share sheets prepend `shareData.url` above the greeting line.
  const text = formatScheduleShareText(day, district, url);

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    const shareData: ShareData = { title, text };
    try {
      if (!navigator.canShare || navigator.canShare(shareData)) {
        await navigator.share(shareData);
        return 'shared';
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return 'cancelled';
      }
      // If Web Share fails for any non-cancel reason, fall through to clipboard copy.
    }
  }

  const ok = await copyText(text);
  return ok ? 'copied' : 'failed';
}
