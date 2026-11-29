'use client';

import React from 'react';
import CardSpotlightTilt from '@/components/Animations/CardSpotlightTilt';

const IslamicCalligraphyBadge: React.FC = () => {
  return (
    <CardSpotlightTilt
      className="islamic-calligraphy-card"
      spotlightColor="rgba(251, 191, 36, 0.18)"
      maxTilt={5}
    >
      {/* Decorative Islamic Geometric Corner Brackets */}
      <span className="corner-bracket top-left" aria-hidden="true" />
      <span className="corner-bracket top-right" aria-hidden="true" />
      <span className="corner-bracket bottom-left" aria-hidden="true" />
      <span className="corner-bracket bottom-right" aria-hidden="true" />

      {/* Shimmer Light Sweep Overlay */}
      <div className="calligraphy-shimmer-sweep" aria-hidden="true" />

      <div className="calligraphy-content-wrapper">
        {/* Left / Top: Classical Calligraphy Insignia */}
        <div className="calligraphy-insignia" aria-hidden="true">
          <svg
            className="islamic-star-svg"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Outer Rotating Halo Ring */}
            <circle
              cx="32"
              cy="32"
              r="29"
              stroke="url(#goldRingGrad)"
              strokeWidth="0.8"
              strokeDasharray="3 3"
              className="rotating-ring"
            />
            {/* 8-pointed Star (Rub el Hizb / Khatim) */}
            <path
              d="M32 4L39.5 18L54.5 14L48 28.5L60 36.5L45.5 42L44 57.5L32 47.5L20 57.5L18.5 42L4 36.5L16 28.5L9.5 14L24.5 18L32 4Z"
              fill="url(#goldStarGrad)"
              fillOpacity="0.12"
              stroke="url(#goldStarGrad)"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            {/* Inner Crescent Moon */}
            <path
              d="M36 22C33.2 23.5 31.4 26.5 31.4 30C31.4 34.6 35.1 38.3 39.7 38.3C40.6 38.3 41.5 38.1 42.3 37.8C40.8 41.4 37.2 44 33 44C27.5 44 23 39.5 23 34C23 28.9 26.9 24.7 31.8 24.1C33.1 23.1 34.5 22.4 36 22Z"
              fill="url(#goldStarGrad)"
              filter="drop-shadow(0 0 4px rgba(251, 191, 36, 0.6))"
            />
            {/* Little Star beside Crescent */}
            <polygon
              points="40,24 41,26.5 43.5,27 41.5,28.5 42,31 40,29.5 38,31 38.5,28.5 36.5,27 39,26.5"
              fill="#ffffff"
            />
            {/* Gradient Definitions */}
            <defs>
              <linearGradient id="goldStarGrad" x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
                <stop stopColor="#fef08a" />
                <stop offset="0.45" stopColor="#fbbf24" />
                <stop offset="0.8" stopColor="#f59e0b" />
                <stop offset="1" stopColor="#d97706" />
              </linearGradient>
              <linearGradient id="goldRingGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                <stop stopColor="#fef08a" stopOpacity="0.8" />
                <stop offset="0.5" stopColor="#fbbf24" stopOpacity="0.3" />
                <stop offset="1" stopColor="#f59e0b" stopOpacity="0.8" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Center / Arabic Calligraphy Typography */}
        <div className="calligraphy-texts">
          <div className="calligraphy-header-tag">
            <span className="islamic-symbol">۞</span>
            <span className="tag-text">Ramadan Kareem 1447 AH</span>
            <span className="islamic-symbol">۞</span>
          </div>

          {/* Majestic Arabic Inscription */}
          <h2 className="arabic-main-calligraphy" dir="rtl" lang="ar">
            رَمَضَانُ كَرِيمْ
          </h2>

          {/* Spiritual Subtitle Inscription */}
          <p className="arabic-sub-calligraphy" dir="rtl" lang="ar">
            شَهْرُ الرَّحْمَةِ وَالْمَغْفِرَةِ وَالْبَرَكَاتِ
          </p>

          <p className="calligraphy-meaning">
            "The Blessed Month of Mercy, Forgiveness & Spiritual Renewal"
          </p>
        </div>

        {/* Right / Hijri & Gregorian Badge */}
        <div className="calligraphy-date-badge">
          <div className="hijri-year">١٤٤٧</div>
          <div className="hijri-label">HIJRI</div>
          <div className="gregorian-year">2026 CE</div>
        </div>
      </div>
    </CardSpotlightTilt>
  );
};

export default IslamicCalligraphyBadge;
