'use client';

import React, { memo, useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetX: number;
  targetY: number;
  size: number;
  baseSize: number;
  alpha: number;
  color: string;
  angle: number;
  orbitRadius: number;
  orbitSpeed: number;
  ease: number;
  friction: number;
}

interface Star {
  x: number;
  y: number;
  size: number;
  baseAlpha: number;
  alpha: number;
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
  active: boolean;
}

interface Lantern {
  xPercent: number; // 0 to 1 across canvas width
  length: number;   // rope length
  size: number;     // lantern size
  swaySpeed: number;
  swayOffset: number;
  currentAngle: number;
}

const GOLD_PALETTE = ['#fde68a', '#f59e0b', '#fbbf24', '#e0e7ff', '#93c5fd', '#38bdf8'];

const CelestialCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let dpr = 1;

    // Check reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Mouse tracking state
    const mouse = {
      x: -1000,
      y: -1000,
      targetX: -1000,
      targetY: -1000,
      isHovered: false,
      lastMoveTime: 0,
    };

    // Responsive Canvas Resize
    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(dpr, dpr);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize Stars
    const starCount = Math.min(Math.floor((width * height) / 8000), 70);
    const stars: Star[] = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.5 + 0.6,
      baseAlpha: Math.random() * 0.5 + 0.25,
      alpha: 0.3,
      twinkleSpeed: Math.random() * 0.03 + 0.015,
      twinkleOffset: Math.random() * Math.PI * 2,
    }));

    // Initialize Hanging Lanterns
    const lanterns: Lantern[] = [
      { xPercent: 0.15, length: 48, size: 24, swaySpeed: 0.0016, swayOffset: 0, currentAngle: 0 },
      { xPercent: 0.85, length: 62, size: 28, swaySpeed: 0.0013, swayOffset: 1.5, currentAngle: 0 },
      { xPercent: 0.93, length: 38, size: 20, swaySpeed: 0.0019, swayOffset: 3.1, currentAngle: 0 },
    ];

    // Initialize Chaser Particles
    const PARTICLE_COUNT = prefersReducedMotion ? 0 : 28;
    const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, (_, i) => {
      const color = GOLD_PALETTE[i % GOLD_PALETTE.length];
      return {
        x: width / 2,
        y: height / 2,
        vx: 0,
        vy: 0,
        targetX: width / 2,
        targetY: height / 2,
        size: Math.random() * 3 + 1.8,
        baseSize: Math.random() * 3 + 1.8,
        alpha: 0,
        color,
        angle: (i / PARTICLE_COUNT) * Math.PI * 2,
        orbitRadius: 15 + Math.random() * 32,
        orbitSpeed: (Math.random() * 0.04 + 0.02) * (i % 2 === 0 ? 1 : -1),
        ease: 0.06 + Math.random() * 0.05,
        friction: 0.84 + Math.random() * 0.06,
      };
    });

    // Shooting Star state
    let shootingStar: ShootingStar = {
      x: 0,
      y: 0,
      length: 0,
      speed: 0,
      angle: 0,
      alpha: 0,
      active: false,
    };
    let nextShootingStarTime = performance.now() + 4000;

    // Pointer Event Listeners on Container
    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
      mouse.isHovered = true;
      mouse.lastMoveTime = Date.now();
    };

    const onMouseEnter = () => {
      mouse.isHovered = true;
    };

    const onMouseLeave = () => {
      mouse.isHovered = false;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const rect = container.getBoundingClientRect();
        mouse.targetX = e.touches[0].clientX - rect.left;
        mouse.targetY = e.touches[0].clientY - rect.top;
        mouse.isHovered = true;
        mouse.lastMoveTime = Date.now();
      }
    };

    const onTouchEnd = () => {
      mouse.isHovered = false;
    };

    container.addEventListener('mousemove', onMouseMove, { passive: true });
    container.addEventListener('mouseenter', onMouseEnter, { passive: true });
    container.addEventListener('mouseleave', onMouseLeave, { passive: true });
    container.addEventListener('touchmove', onTouchMove, { passive: true });
    container.addEventListener('touchend', onTouchEnd, { passive: true });

    // IntersectionObserver to pause rendering when offscreen
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    // Visibility change (tab switch)
    const onVisibilityChange = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    // Draw Hanging Lantern Helper
    const drawLantern = (l: Lantern, time: number) => {
      const lx = l.xPercent * width;
      const ly = 0;

      // Base gentle pendulum oscillation
      let angle = Math.sin(time * l.swaySpeed + l.swayOffset) * 0.09;

      // If mouse is near, add subtle parallax lean
      if (mouse.isHovered) {
        const dx = mouse.x - lx;
        const dist = Math.abs(dx);
        if (dist < 260) {
          const influence = (1 - dist / 260) * 0.08 * (dx > 0 ? 1 : -1);
          angle += influence;
        }
      }

      l.currentAngle += (angle - l.currentAngle) * 0.08;

      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(l.currentAngle);

      // Hanging Rope
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, l.length);
      ctx.strokeStyle = 'rgba(253, 230, 138, 0.4)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Top Ring / Loop
      ctx.beginPath();
      ctx.arc(0, l.length, 3.5, 0, Math.PI * 2);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Lantern Body
      const bodyY = l.length + 5;
      const s = l.size;

      // Warm ambient radial glow around lantern
      const glow = ctx.createRadialGradient(0, bodyY + s * 0.5, 2, 0, bodyY + s * 0.5, s * 2.2);
      glow.addColorStop(0, 'rgba(251, 191, 36, 0.45)');
      glow.addColorStop(0.5, 'rgba(245, 158, 11, 0.15)');
      glow.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, bodyY + s * 0.5, s * 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Lantern Dome (Cap)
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

      // Glass Chamber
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

      // Inner Flame / Candle
      const flicker = Math.sin(time * 0.01 + l.swayOffset) * 1.5;
      ctx.beginPath();
      ctx.arc(0, bodyY + s * 0.5 + flicker * 0.4, 3 + Math.abs(flicker) * 0.3, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = '#fbbf24';
      ctx.shadowBlur = 12;
      ctx.fill();
      ctx.shadowBlur = 0;

      // Bottom tassel
      ctx.beginPath();
      ctx.moveTo(0, bodyY + s);
      ctx.lineTo(0, bodyY + s + 7);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.restore();
    };

    // Main Animation Loop

    const animate = (currentTime: number) => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isVisible) return;


      // Clear canvas
      ctx.clearRect(0, 0, width, height);

      // 1. Draw Twinkling Stars
      stars.forEach((star) => {
        star.alpha = star.baseAlpha + Math.sin(currentTime * star.twinkleSpeed + star.twinkleOffset) * 0.25;
        if (star.alpha < 0.1) star.alpha = 0.1;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
        ctx.fill();
      });

      // 2. Shooting Star trigger and rendering
      if (currentTime > nextShootingStarTime && !shootingStar.active && !prefersReducedMotion) {
        shootingStar = {
          x: Math.random() * (width * 0.6),
          y: Math.random() * (height * 0.35),
          length: Math.random() * 80 + 70,
          speed: Math.random() * 8 + 12,
          angle: Math.PI / 4 + (Math.random() - 0.5) * 0.2, // ~45 degrees diagonal
          alpha: 1,
          active: true,
        };
        nextShootingStarTime = currentTime + Math.random() * 8000 + 7000;
      }

      if (shootingStar.active) {
        const endX = shootingStar.x + Math.cos(shootingStar.angle) * shootingStar.length;
        const endY = shootingStar.y + Math.sin(shootingStar.angle) * shootingStar.length;

        const grad = ctx.createLinearGradient(shootingStar.x, shootingStar.y, endX, endY);
        grad.addColorStop(0, `rgba(255, 255, 255, 0)`);
        grad.addColorStop(0.7, `rgba(254, 240, 138, ${shootingStar.alpha * 0.6})`);
        grad.addColorStop(1, `rgba(255, 255, 255, ${shootingStar.alpha})`);

        ctx.beginPath();
        ctx.moveTo(shootingStar.x, shootingStar.y);
        ctx.lineTo(endX, endY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.8;
        ctx.stroke();

        // Advance shooting star
        shootingStar.x += Math.cos(shootingStar.angle) * shootingStar.speed;
        shootingStar.y += Math.sin(shootingStar.angle) * shootingStar.speed;
        shootingStar.alpha -= 0.016;

        if (shootingStar.alpha <= 0 || shootingStar.x > width || shootingStar.y > height) {
          shootingStar.active = false;
        }
      }

      // 3. Draw Hanging Swaying Lanterns
      lanterns.forEach((l) => drawLantern(l, currentTime));

      // 4. Update and Draw User-Chasing Particles
      if (!prefersReducedMotion) {
        // Smoothly interpolate mouse position
        mouse.x += (mouse.targetX - mouse.x) * 0.15;
        mouse.y += (mouse.targetY - mouse.y) * 0.15;

        const isActivelyChasing = mouse.isHovered && mouse.x > 0 && mouse.y > 0;
        const timeSinceMove = currentTime - mouse.lastMoveTime;
        const isHoverResting = timeSinceMove > 250;

        particles.forEach((p) => {
          if (isActivelyChasing) {
            // Target follows mouse with an orbital offset
            p.angle += p.orbitSpeed;
            const currentOrbitRadius = isHoverResting ? p.orbitRadius : p.orbitRadius * 0.45;
            p.targetX = mouse.x + Math.cos(p.angle) * currentOrbitRadius;
            p.targetY = mouse.y + Math.sin(p.angle) * currentOrbitRadius;

            // Elastic spring towards target
            const dx = p.targetX - p.x;
            const dy = p.targetY - p.y;
            p.vx += dx * p.ease;
            p.vy += dy * p.ease;
            p.vx *= p.friction;
            p.vy *= p.friction;
            p.x += p.vx;
            p.y += p.vy;

            // Fade in and expand
            p.alpha += (0.85 - p.alpha) * 0.1;
            p.size += (p.baseSize - p.size) * 0.1;
          } else {
            // Calm drift when mouse is not over banner
            p.x += p.vx;
            p.y += p.vy;
            p.vx *= 0.95;
            p.vy *= 0.95;
            p.alpha += (0 - p.alpha) * 0.05;
          }

          if (p.alpha > 0.02) {
            // Soft glowing particle
            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 8;
            ctx.fill();

            // Core twinkle
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 0.45, 0, Math.PI * 2);
            ctx.fillStyle = '#ffffff';
            ctx.fill();
            ctx.restore();
          }
        });
      }
    };

    // The sky is decoration, so it waits until the page has loaded and the browser
    // is idle. Otherwise drawing every frame competes with the first render.
    const hasIdleCallback = typeof window.requestIdleCallback === 'function'; // missing in Safari
    let idleHandle: number | undefined;
    const start = () => {
      animationFrameId = requestAnimationFrame(animate);
    };
    const scheduleStart = () => {
      idleHandle = hasIdleCallback
        ? window.requestIdleCallback(start, { timeout: 2000 })
        : window.setTimeout(start, 300);
    };
    if (document.readyState === 'complete') scheduleStart();
    else window.addEventListener('load', scheduleStart, { once: true });

    return () => {
      window.removeEventListener('load', scheduleStart);
      if (idleHandle !== undefined) {
        if (hasIdleCallback) window.cancelIdleCallback(idleHandle);
        else window.clearTimeout(idleHandle);
      }
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      observer.disconnect();
      container.removeEventListener('mousemove', onMouseMove);
      container.removeEventListener('mouseenter', onMouseEnter);
      container.removeEventListener('mouseleave', onMouseLeave);
      container.removeEventListener('touchmove', onTouchMove);
      container.removeEventListener('touchend', onTouchEnd);
    };
  }, []);

  return (
    <div ref={containerRef} className="celestial-canvas-container" aria-hidden="true">
      <canvas ref={canvasRef} className="celestial-canvas" />
    </div>
  );
};

// memo: the banner re-renders every second for the clock; the canvas doesn't need to.
export default memo(CelestialCanvas);
