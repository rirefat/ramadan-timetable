'use client';

import React, { useState, useEffect } from 'react';

const ScrollProgressChaser: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const docHeight = document.documentElement.scrollHeight - window.innerHeight;
          if (docHeight > 0) {
            const currentScroll = window.scrollY;
            const progress = Math.min(100, Math.max(0, (currentScroll / docHeight) * 100));
            setScrollProgress(progress);
            setIsVisible(currentScroll > 25);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`scroll-progress-chaser ${isVisible ? 'visible' : ''}`}
      aria-hidden="true"
    >
      {/* Background Track */}
      <div className="progress-chaser-track">
        {/* Active Gradient Fill */}
        <div
          className="progress-chaser-bar"
          style={{ width: `${scrollProgress}%` }}
        >
          {/* Chasing Celestial Orb at the leading edge */}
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
