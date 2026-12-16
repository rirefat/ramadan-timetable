import React from 'react';
import { Ashra, ScheduleDay } from '@/types';

const ASHRA_INFO: Record<Ashra, { title: string; arabic: string; badge: string }> = {
  rahmat: { title: '10 Days Of Rahmat', arabic: 'عَشْرَةُ الرَّحْمَةِ', badge: '1st Ashra • Days 1–10' },
  magfirat: { title: '10 Days Of Magfirat', arabic: 'عَشْرَةُ الْمَغْفِرَةِ', badge: '2nd Ashra • Days 11–20' },
  najat: { title: '10 Days Of Najat', arabic: 'عَشْرَةُ النَّجَاةِ', badge: '3rd Ashra • Days 21–30' },
};

interface AshraSectionProps {
  ashra: Ashra;
  days: ScheduleDay[];
  todayIso: string | null;
}

const AshraSection: React.FC<AshraSectionProps> = ({ ashra, days, todayIso }) => {
  const info = ASHRA_INFO[ashra];

  return (
    <div className='main-div'>
      <div className="section-header-wrap">
        <div className="section-title-box">
          <h2>{info.title}</h2>
          <span className="section-arabic-calligraphy" dir="rtl" lang="ar">
            {info.arabic}
          </span>
        </div>
        <span className="section-ashra-badge">{info.badge}</span>
      </div>
      <div className="schedule-table-wrap">
        <div className="headings">
          <h3 className="col-roza">
            <span className="heading-full">Ramadan</span>
            <span className="heading-short">Roza</span>
          </h3>
          <h3 className="col-date">Date</h3>
          <h3 className="col-day">Day</h3>
          <h3 className="col-sehri">Sehri</h3>
          <h3 className="col-ifter">Iftar</h3>
        </div>
        <div className="schedules">
          {days.map((d) => (
            <ScheduleRow key={d.day} day={d} isToday={d.isoDate === todayIso} />
          ))}
        </div>
      </div>
    </div>
  );
};

const ScheduleRow: React.FC<{ day: ScheduleDay; isToday: boolean }> = ({ day, isToday }) => {
  // "9 February 2027" -> "9 February" for small screens
  const shortDate = day.dateLabel.split(' ').slice(0, 2).join(' ');

  return (
    <div className={`schedule ${isToday ? 'today' : ''}`} aria-current={isToday ? 'date' : undefined}>
      <p className="col-roza">
        <span className="roza-num">{day.day}</span>
        <span className="roza-suffix"> Ramadan</span>
      </p>
      <p className="col-date">
        <span className="date-full">{day.dateLabel}</span>
        <span className="date-short">{shortDate}</span>
      </p>
      <p className="col-day">
        <span className="day-full">{day.weekday}</span>
        <span className="day-short">{day.weekday.slice(0, 3)}</span>
      </p>
      <p className="col-sehri">{day.sehri}</p>
      <p className="col-ifter">{day.iftar}</p>
    </div>
  );
};

export default AshraSection;
