'use client';

import React from 'react';
import { useLocation } from '@/context/LocationContext';
import DistrictDropdown from './DistrictDropdown';

const AreaSection: React.FC = () => {
  const { currentDistrict, detectError } = useLocation();

  return (
    <>
      <div className="area-section">
        <div className="location">
          <img src="/img/location.webp" alt="Current Location" width={96} height={96} decoding="async" />
          <h3>{currentDistrict.name}</h3>
        </div>
        <div className="area-selection">
          <DistrictDropdown />
        </div>
      </div>
      {detectError && (
        <p className="area-detect-note" role="status">
          {detectError}
        </p>
      )}
    </>
  );
};

export default AreaSection;
