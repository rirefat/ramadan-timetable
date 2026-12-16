export type Ashra = 'rahmat' | 'magfirat' | 'najat';

export interface ScheduleDay {
  day: number; // 1–30
  ashra: Ashra;
  isoDate: string; // "2027-02-09"
  dateLabel: string; // "9 February 2027"
  hijriDate: string; // "1 Ramadan 1448"
  weekday: string; // "Tuesday"
  sehri: string; // "5:18 AM"
  fajr: string; // "5:21 AM"
  iftar: string; // "5:52 PM"
}

export interface Dua {
  id: number;
  title: string;
  description: string;
  arabic: string;
  transliteration: string;
  translation: string;
  translationBn?: string;
  tag: 'sehri' | 'iftar' | 'istighfar';
}
