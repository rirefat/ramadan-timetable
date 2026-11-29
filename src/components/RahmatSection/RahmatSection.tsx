import React from 'react';
import Schedule from '../Schedule/Schedule';
import { ScheduleItem } from '@/types';

interface SectionProps {
  scheduleData: ScheduleItem[];
}

const RahmatSection: React.FC<SectionProps> = ({ scheduleData }) => {
  const rahmat = scheduleData.filter((singleData) => {
    return singleData.category === "rahmat";
  });

  return (
    <div className='main-div'>
      <div className="section-header-wrap">
        <div className="section-title-box">
          <h2>10 Days Of Rahmat</h2>
          <span className="section-arabic-calligraphy" dir="rtl" lang="ar">
            عَشْرَةُ الرَّحْمَةِ
          </span>
        </div>
        <span className="section-ashra-badge">1st Ashra • Days 1–10</span>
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
          {
            rahmat.map(schedule => <Schedule key={schedule.serial} schedule={schedule} />)
          }
        </div>
      </div>
    </div>
  );
};

export default RahmatSection;
