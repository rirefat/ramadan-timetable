'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef, useState, ReactNode } from 'react';
import { District, BANGLADESH_DISTRICTS, DEFAULT_DISTRICT } from '@/data/districtsData';
import { findNearestDistrict, isInBangladesh } from '@/utils/geo';

interface LocationContextType {
  currentDistrict: District;
  setDistrictById: (districtId: string) => void;
  isDetecting: boolean;
  detectError: string | null;
  detectLocation: () => void;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

const STORAGE_KEY = 'ramadan_timetable_district_id';

function readSaved(): District | undefined {
  try {
    const id = localStorage.getItem(STORAGE_KEY);
    return BANGLADESH_DISTRICTS.find((d) => d.id === id);
  } catch {
    return undefined; // storage disabled (private mode etc.)
  }
}

function save(id: string) {
  try {
    localStorage.setItem(STORAGE_KEY, id);
  } catch {
    // ignore
  }
}

export function LocationProvider({ children }: { children: ReactNode }) {
  const [currentDistrict, setCurrentDistrict] = useState<District>(DEFAULT_DISTRICT);
  const [isDetecting, setIsDetecting] = useState(false);
  const [detectError, setDetectError] = useState<string | null>(null);
  // Bumped whenever the user picks a district by hand, so a slow GPS answer
  // that arrives afterwards doesn't overwrite their choice.
  const pickCount = useRef(0);

  // `quiet` is for the automatic attempt on first visit: if it fails we just stay on Dhaka.
  const runDetection = useCallback((quiet: boolean) => {
    if (!('geolocation' in navigator)) {
      if (!quiet) setDetectError('Location is not available in this browser.');
      return;
    }

    const startedAt = pickCount.current;
    setIsDetecting(true);
    setDetectError(null);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setIsDetecting(false);
        if (pickCount.current !== startedAt) return;
        if (!isInBangladesh(coords.latitude, coords.longitude)) {
          if (!quiet) setDetectError('Your location looks to be outside Bangladesh. Pick a district from the list.');
          return;
        }
        const nearest = findNearestDistrict(coords.latitude, coords.longitude);
        setCurrentDistrict(nearest);
        save(nearest.id);
      },
      (err) => {
        setIsDetecting(false);
        if (quiet) return;
        setDetectError(
          err.code === err.PERMISSION_DENIED
            ? 'Location permission was denied. Pick a district from the list.'
            : 'Could not get your location. Pick a district from the list.'
        );
      },
      { timeout: 8000, maximumAge: 10 * 60 * 1000 }
    );
  }, []);

  const detectLocation = useCallback(() => runDetection(false), [runDetection]);

  useEffect(() => {
    const saved = readSaved();
    if (saved) {
      setCurrentDistrict(saved);
    } else {
      // First visit: try to guess the district. Later visits keep what was saved.
      runDetection(true);
    }
  }, [runDetection]);

  const setDistrictById = useCallback((districtId: string) => {
    const found = BANGLADESH_DISTRICTS.find((d) => d.id === districtId);
    if (!found) return;
    pickCount.current += 1;
    setDetectError(null);
    setCurrentDistrict(found);
    save(found.id);
  }, []);

  return (
    <LocationContext.Provider value={{ currentDistrict, setDistrictById, isDetecting, detectError, detectLocation }}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation(): LocationContextType {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
}
