'use client';

import React, { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  size: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinkleOffset: number;
}

interface ShootingStar {
  x: number;
  y: number;
  length: number;
  speed: number;
  angle: number;
  alpha: number;
}

interface Lantern {
  xPercent: number; // position across the banner, 0–1
  rope: number;
  size: number;
  swaySpeed: number;
  swayOffset: number;
}

const LANTERNS: Lantern[] = [
  { xPercent: 0.15, rope: 48, size: 24, swaySpeed: 0.0016, swayOffset: 0 },
  { xPercent: 0.85, rope: 62, size: 28, swaySpeed: 0.0013, swayOffset: 1.5 },
  { xPercent: 0.93, rope: 38, size: 20, swaySpeed: 0.0019, swayOffset: 3.1 },
];

// Night sky behind the banner: twinkling stars, a few swaying lanterns and the
// occasional shooting star.
const CelestialCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let stars: Star[] = [];

    const resize = () => {
      const rect = canvas.parentElement!.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr); // setting canvas.width resets the transform, so this doesn't stack

      const count = Math.min(Math.floor((width * height) / 8000), 70);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.5 + 0.6,
        baseAlpha: Math.random() * 0.5 + 0.25,
        twinkleSpeed: Math.random() * 0.003 + 0.0015,
        twinkleOffset: Math.random() * Math.PI * 2,
      }));
    };

    const drawLantern = (l: Lantern, t: number) => {
      const s = l.size;
      const bodyY = l.rope + 5;
      const angle = reducedMotion ? 0 : Math.sin(t * l.swaySpeed + l.swayOffset) * 0.09;

      ctx.save();
      ctx.translate(l.xPercent * width, 0);
      ctx.rotate(angle);

      // rope + ring
      ctx.strokeStyle = 'rgba(253, 230, 138, 0.4)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, l.rope);
      ctx.stroke();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(0, l.rope, 3.5, 0, Math.PI * 2);
      ctx.stroke();

      // glow
      const glow = ctx.createRadialGradient(0, bodyY + s * 0.5, 2, 0, bodyY + s * 0.5, s * 2.2);
      glow.addColorStop(0, 'rgba(251, 191, 36, 0.45)');
      glow.addColorStop(0.5, 'rgba(245, 158, 11, 0.15)');
      glow.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, bodyY + s * 0.5, s * 2.2, 0, Math.PI * 2);
      ctx.fill();

      // cap
      ctx.beginPath();
      ctx.moveTo(-s * 0.4, bodyY);
      ctx.lineTo(0, bodyY - s * 0.25);
      ctx.lineTo(s * 0.4, bodyY);
      ctx.closePath();
      ctx.fillStyle = '#b45309';
      ctx.fill();
      ctx.strokeStyle = '#fde68a';
      ctx.lineWidth = 1;
      ctx.stroke();

      // glass
      ctx.beginPath();
      ctx.moveTo(-s * 0.4, bodyY);
      ctx.lineTo(-s * 0.5, bodyY + s * 0.65);
      ctx.lineTo(-s * 0.25, bodyY + s);
      ctx.lineTo(s * 0.25, bodyY + s);
      ctx.lineTo(s * 0.5, bodyY + s * 0.65);
      ctx.lineTo(s * 0.4, bodyY);
      ctx.closePath();
      ctx.fillStyle = 'rgba(254, 240, 138, 0.25)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.85)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // flame
      const flicker = reducedMotion ? 0 : Math.sin(t * 0.01 + l.swayOffset) * 1.5;
      ctx.beginPath();
      ctx.arc(0, bodyY + s * 0.5 + flicker * 0.4, 3 + Math.abs(flicker) * 0.3, 0, Math.PI * 2);
      ctx.fillStyle = '#fff';
      ctx.shadowColor = '#fbbf24';
      ctx.shadowBlur = 12;
      ctx.fill();
      ctx.shadowBlur = 0;

      // tassel
      ctx.beginPath();
      ctx.moveTo(0, bodyY + s);
      ctx.lineTo(0, bodyY + s + 7);
      ctx.strokeStyle = '#f59e0b';
      ctx.stroke();

      ctx.restore();
    };

    let shooting: ShootingStar | null = null;
    let nextShootingAt = performance.now() + 4000;

    const drawShootingStar = (t: number) => {
      if (!shooting && t > nextShootingAt) {
        shooting = {
          x: Math.random() * width * 0.6,
          y: Math.random() * height * 0.35,
          length: Math.random() * 80 + 70,
          speed: Math.random() * 8 + 12,
          angle: Math.PI / 4 + (Math.random() - 0.5) * 0.2,
          alpha: 1,
        };
        nextShootingAt = t + 7000 + Math.random() * 8000;
      }
      if (!shooting) return;

      const s = shooting;
      const endX = s.x + Math.cos(s.angle) * s.length;
      const endY = s.y + Math.sin(s.angle) * s.length;
      const grad = ctx.createLinearGradient(s.x, s.y, endX, endY);
      grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
      grad.addColorStop(0.7, `rgba(254, 240, 138, ${s.alpha * 0.6})`);
      grad.addColorStop(1, `rgba(255, 255, 255, ${s.alpha})`);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(endX, endY);
      ctx.stroke();

      s.x += Math.cos(s.angle) * s.speed;
      s.y += Math.sin(s.angle) * s.speed;
      s.alpha -= 0.016;
      if (s.alpha <= 0 || s.x > width || s.y > height) shooting = null;
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      for (const star of stars) {
        const twinkle = reducedMotion ? 0 : Math.sin(t * star.twinkleSpeed + star.twinkleOffset) * 0.25;
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0.1, star.baseAlpha + twinkle)})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reducedMotion) drawShootingStar(t);
      for (const l of LANTERNS) drawLantern(l, t);
    };

    // Only animate while the banner is on screen and the tab is visible.
    let onScreen = true;
    let frame = 0;
    const loop = (t: number) => {
      if (onScreen && !document.hidden) draw(t);
      frame = requestAnimationFrame(loop);
    };

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
    });
    observer.observe(canvas);

    // With reduced motion we draw one still frame (and redraw it on resize).
    const onResize = () => {
      resize();
      if (reducedMotion) draw(0);
    };

    onResize();
    window.addEventListener('resize', onResize);
    if (!reducedMotion) frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="celestial-canvas" aria-hidden="true" />;
};

export default CelestialCanvas;
