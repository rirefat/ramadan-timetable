'use client';

import React from 'react';
import { useLocation } from '@/context/LocationContext';
import DistrictDropdown from './DistrictDropdown';

const AreaSection: React.FC = () => {
  const { detectError } = useLocation();

  return (
    <section className="area-section" aria-label="District">
      <p className="area-label">Showing times for</p>
      <DistrictDropdown />
      {detectError && <p className="area-error" role="status">{detectError}</p>}
    </section>
  );
};

export default AreaSection;

