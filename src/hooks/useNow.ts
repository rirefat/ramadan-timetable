'use client';

import { useEffect, useState } from 'react';

// Returns null until mounted. The page is pre-rendered at build time, so reading
// the clock during render would give the server and the browser different output.
export function useNow(intervalMs = 1000): Date | null {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  return now;
}
