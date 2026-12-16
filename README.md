# Ramadan Timetable

Sehri and Iftar times for Ramadan 2027 (1448 AH) for all 64 districts of Bangladesh.

Live: https://ramadan-timetable.netlify.app

![Screenshot](docs/screenshot.jpg)

## What it does

- Shows the full 30-day timetable, split into the three ashras (Rahmat, Magfirat, Najat), with today's row highlighted.
- Picks your district from your location on the first visit. You can change it from the list; the choice is remembered.
- Shows today's Sehri, Fajr and Iftar times with a countdown to the next one.
- A few common duas with Arabic, transliteration, and English and Bangla meanings.

All times are in Bangladesh time, whatever time zone your device is set to.

## Where the times come from

The times are from the official [Islamic Foundation Bangladesh](https://islamicfoundation.gov.bd) schedule for 1448 AH, which has a separate table for each district. They're copied into `src/data/schedule2027.ts` as they were published. The only changes are a few obvious hour typos in the Thakurgaon and Dinajpur PDFs, noted at the top of that file.

The first day of Ramadan depends on the moon sighting. If it moves, change `FIRST_DAY` in that file.

## Running it locally

Needs Node 18 or newer.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

It's a Next.js 14 app (App Router, TypeScript), plain CSS in `src/app/globals.css`, and no backend.

## Updating for a new year

1. Get the new district PDFs from the Islamic Foundation.
2. Replace the tables in `src/data/schedule2027.ts` (rename the file for the new year) and update `FIRST_DAY`.
3. Update the year in the page title (`src/app/layout.tsx`), the banner and `public/manifest.json`.

## Project layout

```
src/
  app/          layout, page, global styles
  components/   UI pieces (banner, timetable, district picker, duas, footer)
  context/      selected district (saved in localStorage)
  data/         timetable, districts, duas
  hooks/        useNow (a clock that only runs in the browser)
  utils/        Bangladesh-time helpers, next Sehri/Iftar, nearest district
```

## License

MIT. See [LICENSE](LICENSE).

Made by [Rafiul Refat](https://rafiulrefat.vercel.app).
