'use client';

import React, { useEffect, useRef } from 'react';

// Updates the DOM directly instead of through state, so scrolling doesn't
// re-render anything.
const ScrollProgressChaser: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;
      const root = rootRef.current;
      const bar = barRef.current;
      if (!root || !bar) return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const progress = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      bar.style.width = `${progress}%`;
      root.classList.toggle('visible', window.scrollY > 25);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div ref={rootRef} className="scroll-progress-chaser" aria-hidden="true">
      <div className="progress-chaser-track">
        <div ref={barRef} className="progress-chaser-bar" style={{ width: '0%' }}>
          <div className="progress-chaser-head">
            <span className="chaser-orb-core" />
            <span className="chaser-orb-glow" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScrollProgressChaser;
