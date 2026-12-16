import React from 'react';
import { Ashra, ScheduleDay } from '@/types';

const ASHRA_INFO: Record<Ashra, { title: string; arabic: string; range: string }> = {
  rahmat: { title: 'Rahmat', arabic: 'عَشْرَةُ الرَّحْمَةِ', range: 'Days 1–10' },
  magfirat: { title: 'Magfirat', arabic: 'عَشْرَةُ الْمَغْفِرَةِ', range: 'Days 11–20' },
  najat: { title: 'Najat', arabic: 'عَشْرَةُ النَّجَاةِ', range: 'Days 21–30' },
};

// "9 February 2027" -> "9 Feb"
const shortDate = (label: string) => {
  const [day, month] = label.split(' ');
  return `${day} ${month.slice(0, 3)}`;
};

interface AshraSectionProps {
  ashra: Ashra;
  days: ScheduleDay[];
  todayIso: string | null;
}

const AshraSection: React.FC<AshraSectionProps> = ({ ashra, days, todayIso }) => {
  const info = ASHRA_INFO[ashra];

  return (
    <section className="ashra-section" aria-labelledby={`ashra-${ashra}`}>
      <header className="ashra-header">
        <h2 id={`ashra-${ashra}`}>
          {info.title} <span className="ashra-arabic" lang="ar" dir="rtl">{info.arabic}</span>
        </h2>
        <span className="ashra-range">{info.range}</span>
      </header>

      <div className="timetable-scroll">
        <table className="timetable">
          <thead>
            <tr>
              <th scope="col">Day</th>
              <th scope="col">Date</th>
              <th scope="col">Weekday</th>
              <th scope="col">Sehri</th>
              <th scope="col">Iftar</th>
            </tr>
          </thead>
          <tbody>
            {days.map((d) => (
              <tr
                key={d.day}
                className={d.isoDate === todayIso ? 'today' : undefined}
                aria-current={d.isoDate === todayIso ? 'date' : undefined}
              >
                <td>{d.day}</td>
                <td>
                  <span className="long">{d.dateLabel}</span>
                  <span className="short">{shortDate(d.dateLabel)}</span>
                </td>
                <td>
                  <span className="long">{d.weekday}</span>
                  <span className="short">{d.weekday.slice(0, 3)}</span>
                </td>
                <td>{d.sehri}</td>
                <td>{d.iftar}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default AshraSection;
