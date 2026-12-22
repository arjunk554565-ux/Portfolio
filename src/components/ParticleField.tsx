import { useEffect, useRef } from 'react';

interface Particle {
  ring: number;
  angle: number;
  speed: number;
  radius: number;
  size: number;
  color: string;
  alpha: number;
  bob: number;
  phase: number;
}

const COLORS = ['198, 255, 62', '124, 58, 237', '255, 255, 255', '155, 107, 255'];

const rand = (min: number, max: number) => min + Math.random() * (max - min);

/**
 * Lightweight canvas field of orbiting 3D dots behind the hero photo.
 * It pauses drawing off-screen and respects reduced-motion preferences.
 */
export function ParticleField({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const count = window.innerWidth < 640 ? 22 : window.innerWidth < 1024 ? 34 : 48;
    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      ring: i % 3,
      angle: rand(0, Math.PI * 2),
      speed: (i % 2 === 0 ? 1 : -1) * rand(0.07, 0.22),
      radius: rand(0.82, 1.08),
      size: rand(1.3, 3.8),
      color: COLORS[i % COLORS.length],
      alpha: rand(0.4, 0.95),
      bob: rand(4, 13),
      phase: rand(0, Math.PI * 2),
    }));

    let width = 1;
    let height = 1;
    let raf = 0;
    let running = false;
    let startedAt = performance.now();
    let pointerX = 0;
    let pointerY = 0;
    let inView = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      const t = time * 0.001;
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2 - pointerX * 10;
      const cy = height * 0.47 - pointerY * 8;
      const rx = width * 0.45;
      const ry = height * 0.35;
      const rings = [
        { rx: rx * 0.98, ry: ry * 0.46, rot: -0.38 },
        { rx: rx * 1.02, ry: ry * 0.7, rot: 0.42 },
        { rx: rx * 0.82, ry: ry * 0.92, rot: -0.08 },
      ];

      // Orbit guides
      ctx.save();
      ctx.translate(cx, cy);
      rings.forEach((ring, index) => {
        ctx.beginPath();
        ctx.ellipse(0, 0, ring.rx, ring.ry, ring.rot, 0, Math.PI * 2);
        ctx.strokeStyle = index === 1 ? 'rgba(198, 255, 62, 0.12)' : 'rgba(124, 58, 237, 0.24)';
        ctx.lineWidth = 1;
        ctx.stroke();
      });
      ctx.restore();

      // Dots
      for (const p of particles) {
        const ring = rings[p.ring];
        const a = p.angle + t * p.speed * (p.ring === 1 ? 1.15 : 1);
        const ex = Math.cos(a) * ring.rx * p.radius;
        const ey = Math.sin(a) * ring.ry * p.radius;
        const x = cx + ex * Math.cos(ring.rot) - ey * Math.sin(ring.rot) + Math.sin(t * 0.7 + p.phase) * 3;
        const y = cy + ex * Math.sin(ring.rot) + ey * Math.cos(ring.rot) + Math.cos(t * 0.9 + p.phase) * p.bob - 6;
        const depth = 0.55 + 0.45 * ((Math.sin(a) + 1) / 2);
        const radius = p.size * depth;

        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha * (0.55 + 0.45 * depth)})`;
        ctx.shadowColor = `rgba(${p.color}, 0.8)`;
        ctx.shadowBlur = radius * 4;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    };

    const loop = (now: number) => {
      if (inView) draw(now - startedAt);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || reduceMotion) return;
      running = true;
      startedAt = performance.now();
      raf = requestAnimationFrame(loop);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onPointer = (event: PointerEvent) => {
      pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    resize();
    draw(0);

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reduceMotion) draw(0);
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0 },
    );
    intersectionObserver.observe(canvas);

    if (!reduceMotion) {
      window.addEventListener('pointermove', onPointer, { passive: true });
      start();
    }

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', onPointer);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none absolute ${className}`} />;
}
