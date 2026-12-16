import React from 'react';
import AreaSection from '../AreaSection/AreaSection';
import AshraSection from '../AshraSection/AshraSection';
import DuaSection from '../Duas/DuaSection';
import { Ashra, Dua, ScheduleDay } from '@/types';

interface MainBodyProps {
  schedule: ScheduleDay[];
  duas: Dua[];
  todayIso: string | null;
}

const ASHRAS: Ashra[] = ['rahmat', 'magfirat', 'najat'];

const MainBody: React.FC<MainBodyProps> = ({ schedule, duas, todayIso }) => {
  return (
    <div className='main-body'>
      <div className="left-section">
        {/* Shown above the timetable on small screens only (see .location-single-column) */}
        <div className="location-single-column">
          <AreaSection />
        </div>
        {ASHRAS.map((ashra) => (
          <AshraSection
            key={ashra}
            ashra={ashra}
            days={schedule.filter((d) => d.ashra === ashra)}
            todayIso={todayIso}
          />
        ))}
      </div>

      <div className="right-section">
        <div className="location-double-column">
          <AreaSection />
        </div>

        <div className="doa-section">
          <DuaSection duas={duas} />
        </div>
      </div>
    </div>
  );
};

export default MainBody;
