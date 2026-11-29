'use client';

import React from 'react';

const CalligraphyBackground: React.FC = () => {
  return (
    <div className="calligraphy-ambient-backdrop" aria-hidden="true">
      <div className="calligraphy-flank flank-left" />
      <div className="calligraphy-flank flank-right" />
    </div>
  );
};

export default CalligraphyBackground;
