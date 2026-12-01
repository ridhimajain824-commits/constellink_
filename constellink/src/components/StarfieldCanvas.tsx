import { useEffect, useRef } from 'react';
import { createSeededRng } from '@/utils/prng';

interface StarPoint {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  twinkle: boolean;
  twinkleSpeed: number;
  twinklePhase: number;
  driftX: number;
  driftY: number;
  tint: 'white' | 'violet' | 'cyan' | 'gold';
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
  color: string;
}

interface StarfieldCanvasProps {
  seed?: number;
  density?: number;
  reducedMotion?: boolean;
  className?: string;
}

export function StarfieldCanvas({
  seed = 202608,
  density = 135,
  reducedMotion = false,
  className = '',
}: StarfieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rng = createSeededRng(seed);
    const stars: StarPoint[] = Array.from({ length: density }, (_, idx) => {
      const tintRoll = rng();
      const tint: StarPoint['tint'] =
        tintRoll > 0.86
          ? 'cyan'
          : tintRoll > 0.68
            ? 'violet'
            : tintRoll > 0.6
              ? 'gold'
              : 'white';

      return {
        x: rng(),
        y: rng(),
        radius: rng() > 0.88 ? 1.85 : rng() > 0.48 ? 1.15 : 0.72,
        baseAlpha: 0.18 + rng() * 0.55,
        twinkle: idx % 5 === 0,
        twinkleSpeed: 0.65 + rng() * 1.15,
        twinklePhase: rng() * Math.PI * 2,
        driftX: (rng() - 0.5) * 0.0028,
        driftY: (rng() - 0.5) * 0.0022,
        tint,
      };
    });

    const prefersReduced =
      reducedMotion ||
      (typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    let width = 0;
    let height = 0;
    let rafId: number | null = null;
    let shootingStar: ShootingStar | null = null;
    let nextShootAt = 2400;
    let lastTime = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnShootingStar = () => {
      const fromRight = Math.random() > 0.5;
      const startX = fromRight ? width * (0.55 + Math.random() * 0.4) : width * (0.1 + Math.random() * 0.4);
      const startY = height * (0.06 + Math.random() * 0.32);
      const speed = 560 + Math.random() * 240;
      const angle = fromRight ? Math.PI * 0.78 : Math.PI * 0.22;
      shootingStar = {
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 95 + Math.random() * 55,
        life: 0,
        maxLife: 0.85,
        color: Math.random() > 0.45 ? '66, 232, 245' : '155, 124, 255',
      };
    };

    const drawFrame = (timeMs: number) => {
      const dt = lastTime ? Math.min((timeMs - lastTime) / 1000, 0.05) : 0;
      lastTime = timeMs;
      ctx.clearRect(0, 0, width, height);
      const t = timeMs * 0.001;

      for (let i = 0; i < stars.length; i += 1) {
        const star = stars[i];
        let alpha = star.baseAlpha;
        let px = star.x;
        let py = star.y;

        if (!prefersReduced) {
          px = (star.x + Math.sin(t * 0.08 + star.twinklePhase) * star.driftX + 1) % 1;
          py = (star.y + Math.cos(t * 0.07 + star.twinklePhase) * star.driftY + 1) % 1;
          if (star.twinkle) {
            const wave = 0.5 + 0.5 * Math.sin(t * star.twinkleSpeed + star.twinklePhase);
            alpha = star.baseAlpha * (0.4 + wave * 0.9);
          }
        }

        const rgb =
          star.tint === 'cyan'
            ? '66, 232, 245'
            : star.tint === 'violet'
              ? '155, 124, 255'
              : star.tint === 'gold'
                ? '255, 209, 102'
                : '244, 245, 255';

        const cx = px * width;
        const cy = py * height;

        if (star.radius > 1.5) {
          ctx.fillStyle = `rgba(${rgb}, ${(alpha * 0.25).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(cx, cy, star.radius * 2.3, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(cx, cy, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Occasional shooting star
      if (!prefersReduced) {
        if (!shootingStar && timeMs >= nextShootAt && width > 640) {
          spawnShootingStar();
          nextShootAt = timeMs + 5500 + Math.random() * 5500;
        }

        if (shootingStar) {
          shootingStar.life += dt;
          shootingStar.x += shootingStar.vx * dt;
          shootingStar.y += shootingStar.vy * dt;

          const progress = shootingStar.life / shootingStar.maxLife;
          const opacity = Math.sin(Math.min(progress, 1) * Math.PI) * 0.85;
          const mag = Math.hypot(shootingStar.vx, shootingStar.vy) || 1;
          const tailX = shootingStar.x - (shootingStar.vx / mag) * shootingStar.length;
          const tailY = shootingStar.y - (shootingStar.vy / mag) * shootingStar.length;

          const grad = ctx.createLinearGradient(
            tailX,
            tailY,
            shootingStar.x,
            shootingStar.y,
          );
          grad.addColorStop(0, `rgba(${shootingStar.color}, 0)`);
          grad.addColorStop(0.7, `rgba(${shootingStar.color}, ${(opacity * 0.55).toFixed(3)})`);
          grad.addColorStop(1, `rgba(244, 245, 255, ${opacity.toFixed(3)})`);

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.8;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(shootingStar.x, shootingStar.y);
          ctx.stroke();

          ctx.fillStyle = `rgba(244, 245, 255, ${opacity.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(shootingStar.x, shootingStar.y, 1.8, 0, Math.PI * 2);
          ctx.fill();

          if (shootingStar.life >= shootingStar.maxLife) {
            shootingStar = null;
          }
        }
      }
    };

    const tick = (now: number) => {
      if (!document.hidden && !prefersReduced) {
        drawFrame(now);
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else if (!prefersReduced && rafId === null) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    resize();
    drawFrame(0);
    if (!prefersReduced && !document.hidden) {
      rafId = window.requestAnimationFrame(tick);
    }

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [seed, density, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 ${className}`}
    />
  );
}
