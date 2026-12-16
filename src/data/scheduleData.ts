import { ScheduleItem } from '@/types';

/**
 * Official Ramadan Schedule 2027 (1448 AH) for Dhaka, Bangladesh
 * Source: Islamic Foundation Bangladesh (published 15 December 2026)
 * Ramadan Day 1: 9 February 2027 (Tuesday) -> Day 30: 10 March 2027 (Wednesday)
 * Note: 1st Ramadan is subject to moon sighting.
 */
export const SCHEDULE_DATA: ScheduleItem[] = [
  // 1st Ashra: 10 Days Of Rahmat (9 Feb - 18 Feb 2027)
  { serial: 1, category: "rahmat", date: "9 February 2027", shortDate: "2/9/2027", day: "Tuesday", sehri: "5:18 AM", fajar: "5:21 AM", ifter: "5:52 PM" },
  { serial: 2, category: "rahmat", date: "10 February 2027", shortDate: "2/10/2027", day: "Wednesday", sehri: "5:17 AM", fajar: "5:20 AM", ifter: "5:52 PM" },
  { serial: 3, category: "rahmat", date: "11 February 2027", shortDate: "2/11/2027", day: "Thursday", sehri: "5:17 AM", fajar: "5:20 AM", ifter: "5:53 PM" },
  { serial: 4, category: "rahmat", date: "12 February 2027", shortDate: "2/12/2027", day: "Friday", sehri: "5:16 AM", fajar: "5:19 AM", ifter: "5:53 PM" },
  { serial: 5, category: "rahmat", date: "13 February 2027", shortDate: "2/13/2027", day: "Saturday", sehri: "5:16 AM", fajar: "5:19 AM", ifter: "5:54 PM" },
  { serial: 6, category: "rahmat", date: "14 February 2027", shortDate: "2/14/2027", day: "Sunday", sehri: "5:15 AM", fajar: "5:18 AM", ifter: "5:55 PM" },
  { serial: 7, category: "rahmat", date: "15 February 2027", shortDate: "2/15/2027", day: "Monday", sehri: "5:15 AM", fajar: "5:18 AM", ifter: "5:55 PM" },
  { serial: 8, category: "rahmat", date: "16 February 2027", shortDate: "2/16/2027", day: "Tuesday", sehri: "5:14 AM", fajar: "5:17 AM", ifter: "5:56 PM" },
  { serial: 9, category: "rahmat", date: "17 February 2027", shortDate: "2/17/2027", day: "Wednesday", sehri: "5:13 AM", fajar: "5:17 AM", ifter: "5:56 PM" },
  { serial: 10, category: "rahmat", date: "18 February 2027", shortDate: "2/18/2027", day: "Thursday", sehri: "5:13 AM", fajar: "5:16 AM", ifter: "5:57 PM" },

  // 2nd Ashra: 10 Days Of Magfirat (19 Feb - 28 Feb 2027)
  { serial: 11, category: "magfirat", date: "19 February 2027", shortDate: "2/19/2027", day: "Friday", sehri: "5:12 AM", fajar: "5:15 AM", ifter: "5:58 PM" },
  { serial: 12, category: "magfirat", date: "20 February 2027", shortDate: "2/20/2027", day: "Saturday", sehri: "5:11 AM", fajar: "5:15 AM", ifter: "5:58 PM" },
  { serial: 13, category: "magfirat", date: "21 February 2027", shortDate: "2/21/2027", day: "Sunday", sehri: "5:11 AM", fajar: "5:14 AM", ifter: "5:59 PM" },
  { serial: 14, category: "magfirat", date: "22 February 2027", shortDate: "2/22/2027", day: "Monday", sehri: "5:10 AM", fajar: "5:13 AM", ifter: "5:59 PM" },
  { serial: 15, category: "magfirat", date: "23 February 2027", shortDate: "2/23/2027", day: "Tuesday", sehri: "5:09 AM", fajar: "5:12 AM", ifter: "6:00 PM" },
  { serial: 16, category: "magfirat", date: "24 February 2027", shortDate: "2/24/2027", day: "Wednesday", sehri: "5:09 AM", fajar: "5:12 AM", ifter: "6:00 PM" },
  { serial: 17, category: "magfirat", date: "25 February 2027", shortDate: "2/25/2027", day: "Thursday", sehri: "5:08 AM", fajar: "5:11 AM", ifter: "6:01 PM" },
  { serial: 18, category: "magfirat", date: "26 February 2027", shortDate: "2/26/2027", day: "Friday", sehri: "5:07 AM", fajar: "5:10 AM", ifter: "6:01 PM" },
  { serial: 19, category: "magfirat", date: "27 February 2027", shortDate: "2/27/2027", day: "Saturday", sehri: "5:06 AM", fajar: "5:09 AM", ifter: "6:02 PM" },
  { serial: 20, category: "magfirat", date: "28 February 2027", shortDate: "2/28/2027", day: "Sunday", sehri: "5:06 AM", fajar: "5:09 AM", ifter: "6:02 PM" },

  // 3rd Ashra: 10 Days Of Nazwat (1 March - 10 March 2027)
  { serial: 21, category: "nazwat", date: "1 March 2027", shortDate: "3/1/2027", day: "Monday", sehri: "5:05 AM", fajar: "5:08 AM", ifter: "6:03 PM" },
  { serial: 22, category: "nazwat", date: "2 March 2027", shortDate: "3/2/2027", day: "Tuesday", sehri: "5:04 AM", fajar: "5:07 AM", ifter: "6:03 PM" },
  { serial: 23, category: "nazwat", date: "3 March 2027", shortDate: "3/3/2027", day: "Wednesday", sehri: "5:03 AM", fajar: "5:06 AM", ifter: "6:04 PM" },
  { serial: 24, category: "nazwat", date: "4 March 2027", shortDate: "3/4/2027", day: "Thursday", sehri: "5:02 AM", fajar: "5:05 AM", ifter: "6:04 PM" },
  { serial: 25, category: "nazwat", date: "5 March 2027", shortDate: "3/5/2027", day: "Friday", sehri: "5:01 AM", fajar: "5:04 AM", ifter: "6:05 PM" },
  { serial: 26, category: "nazwat", date: "6 March 2027", shortDate: "3/6/2027", day: "Saturday", sehri: "5:00 AM", fajar: "5:03 AM", ifter: "6:05 PM" },
  { serial: 27, category: "nazwat", date: "7 March 2027", shortDate: "3/7/2027", day: "Sunday", sehri: "5:00 AM", fajar: "5:02 AM", ifter: "6:06 PM" },
  { serial: 28, category: "nazwat", date: "8 March 2027", shortDate: "3/8/2027", day: "Monday", sehri: "4:59 AM", fajar: "5:02 AM", ifter: "6:06 PM" },
  { serial: 29, category: "nazwat", date: "9 March 2027", shortDate: "3/9/2027", day: "Tuesday", sehri: "4:58 AM", fajar: "5:01 AM", ifter: "6:07 PM" },
  { serial: 30, category: "nazwat", date: "10 March 2027", shortDate: "3/10/2027", day: "Wednesday", sehri: "4:57 AM", fajar: "5:00 AM", ifter: "6:07 PM" }
];
