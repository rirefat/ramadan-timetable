'use client';

import React, { useRef, useState, useEffect } from 'react';

interface CardSpotlightTiltProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  maxTilt?: number; // max tilt degrees (default: 6)
  spotlightColor?: string; // spotlight color (default: rgba(106, 116, 201, 0.12))
}

const CardSpotlightTilt: React.FC<CardSpotlightTiltProps> = ({
  children,
  className = '',
  style = {},
  maxTilt = 6,
  spotlightColor = 'rgba(106, 116, 201, 0.13)',
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isCoarsePointer, setIsCoarsePointer] = useState(false);

  useEffect(() => {
    // Detect mobile touch devices to avoid stuck hover tilts
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    setIsCoarsePointer(isTouch);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isCoarsePointer) return;
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Normalized coordinates (-1 to 1)
    const normX = (x / rect.width) * 2 - 1;
    const normY = (y / rect.height) * 2 - 1;

    const rotateX = -normY * maxTilt;
    const rotateY = normX * maxTilt;

    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
    card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;
    card.style.transition = 'transform 0.08s ease-out';
  };

  const handleMouseEnter = () => {
    if (isCoarsePointer) return;
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;

    setIsHovered(false);
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    card.style.transition = 'transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1)';
  };

  return (
    <div
      ref={cardRef}
      className={`card-spotlight-tilt ${className}`}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Dynamic Cursor Spotlight Layer */}
      <div
        className="spotlight-layer"
        aria-hidden="true"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(350px circle at var(--mouse-x, -500px) var(--mouse-y, -500px), ${spotlightColor}, transparent 80%)`,
        }}
      />
      {children}
    </div>
  );
};

export default CardSpotlightTilt;
