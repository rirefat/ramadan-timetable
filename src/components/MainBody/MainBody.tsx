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

// On wide screens the timetable sits on the left and the district picker + duas
// stick on the right. On narrow screens .side becomes display: contents so the
// picker can move above the timetable without being rendered twice.
const MainBody: React.FC<MainBodyProps> = ({ schedule, duas, todayIso }) => {
  return (
    <main className="main-body">
      <div className="timetables">
        {ASHRAS.map((ashra) => (
          <AshraSection key={ashra} ashra={ashra} days={schedule.filter((d) => d.ashra === ashra)} todayIso={todayIso} />
        ))}
      </div>

      <aside className="side">
        <AreaSection />
        <DuaSection duas={duas} />
      </aside>
    </main>
  );
};

export default MainBody;
