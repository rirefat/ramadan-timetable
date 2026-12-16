# Feature ideas

A list of things that could be added to the timetable. Nothing here is decided yet;
tick an item once it's picked or done.

Size is a rough guess: **S** = a few hours, **M** = about a day, **L** = several days.

Anything new should follow the existing design (card styles, colours, fonts) rather
than introduce a new look.

## Reach more people

- [ ] **1. Bangla language toggle (বাংলা / English)** · M
  Switch labels, dates and numbers to Bangla (৫:১৮ AM). Most visitors read Bangla
  first, so this is probably the most useful one.
  _Notes:_ needs a small translation file for every label; dua translations are
  already in Bangla. Remember the choice in localStorage.

- [ ] **2. A page per district (`/sylhet`, `/chattogram`, …)** · M
  Each district gets its own link that can be shared, and its own page in Google
  ("Sylhet Sehri Iftar time 2027"). Probably the biggest traffic gain.
  _Notes:_ generate the 64 pages at build time; picking a district in the dropdown
  should move to its page. Each page needs its own title and description.

- [x] **3. Share today's times** · S
  A share button on the Today's Schedule card: "Iftar in Sylhet today: 5:45 PM,
  Sehri ends 5:10 AM". Opens WhatsApp / Messenger through the phone's share sheet.
  _Notes:_ Web Share API, with "copy to clipboard" on desktop browsers that lack it.

- [ ] **4. Print / download the timetable** · S–M
  A clean one-page version of the selected district's 30 days, for printing or
  saving as PDF. People still stick these on the fridge or the mosque notice board.
  _Notes:_ a print stylesheet is enough to start with.

## Reminders and the daily routine

- [ ] **5. Add to calendar (.ics)** · S
  One button that adds all 30 Sehri and Iftar times for the selected district to
  Google / Apple Calendar, with alarms. The most reliable kind of reminder, and it
  works on iPhone without any setup.

- [ ] **6. Browser notifications before Sehri and Iftar** · L
  For example 15 minutes before Sehri ends, and at Iftar.
  _Notes:_ needs a service worker (see #7). On iPhone it only works after the site
  is added to the home screen. Do #5 first; it covers most of the need.

- [ ] **7. Works offline and installs like an app** · M
  After one visit the timetable works without internet, and it can be added to the
  home screen. Matters at 4 AM on patchy mobile data. Also unlocks #6.

- [ ] **8. Fasting progress bar** · S
  A thin bar in the card showing how much of today's fast has passed
  (Sehri → Iftar), next to the countdown.

- [ ] **9. Iftar sound** · S
  An optional gentle chime or adhan when the countdown reaches zero, if the page is
  open.
  _Notes:_ must be off by default; browsers block sound until the user has
  interacted with the page.

## More Islamic content

- [ ] **10. All five daily prayer times** · M
  Fajr, Dhuhr, Asr, Maghrib and Isha for each district, calculated the way
  Bangladesh does it (Karachi method, Hanafi Asr). Gives people a reason to come
  back after Ramadan.
  _Notes:_ check the calculated times against the Islamic Foundation's published
  prayer times before shipping.

- [ ] **11. Hijri date** · S
  "12 Ramadan 1448" in the card, maybe with the Bangla calendar date (বঙ্গাব্দ)
  as well.

- [ ] **12. Laylat al-Qadr and Eid** · S
  Mark the odd nights of the last ten days in the timetable. After Ramadan ends,
  the card switches to an Eid countdown / "Eid Mubarak" instead of
  "Ramadan Ended".

- [ ] **13. More duas, with audio** · M
  Dua for Laylat al-Qadr, after Taraweeh, after Sehri, and so on, with a play button
  for pronunciation.
  _Notes:_ mostly content work. Have the text checked by someone knowledgeable
  before adding it.

- [ ] **14. Qibla compass** · M
  Uses the phone's compass to point towards the Qibla from the user's location.
  _Notes:_ iPhone asks for motion-sensor permission first; desktop has no compass,
  so show the bearing in degrees there.

## Personal trackers (saved on the device, no login)

- [ ] **15. Fasting tracker** · S–M
  Tick each day fasted. Missed days are counted so it's clear how many to make up
  later.

- [ ] **16. Quran khatam planner** · S–M
  Track one juz a day (or a custom target) through the month.

- [ ] **17. Tasbih counter** · S
  A big tap target with a counter and presets (33×, 100×).

- [ ] **18. Fitra calculator** · M
  Uses the Islamic Foundation's yearly Fitra amounts (wheat, dates, raisins, …)
  multiplied by the number of people in the family.
  _Notes:_ the amounts are announced each year, so they need updating along with the
  timetable.

## Comfort and accessibility

- [ ] **19. Dark mode** · M
  The app is used most at Sehri, in a dark room at 4 AM. Could follow the phone's
  setting automatically, with a manual toggle.

- [ ] **20. Larger text option** · S
  One toggle to enlarge the times and dua text, for older family members.

- [ ] **21. Full-screen countdown ("mosque mode")** · S–M
  A huge clock and countdown for showing on a TV or projector at a mosque or iftar
  gathering.

## Suggested order

**Most useful first:**

1. #1 Bangla toggle: most visitors read Bangla first.
2. #2 District pages: how new people would find the site.
3. #5 Add to calendar: cheap, reliable reminders that work everywhere.
4. #7 Offline / installable: has to work at Sehri on bad mobile data.
5. #19 Dark mode: a 4 AM app should be easy on the eyes.

**Quick wins** (all small, could be done in one sitting):
#3 share, #8 progress bar, #11 Hijri date, #12 Laylat al-Qadr / Eid, #17 tasbih.

## Not planned for now

- Upazila-level times: the Islamic Foundation only publishes district-level tables.
- Accounts / login: everything personal stays on the device instead.
