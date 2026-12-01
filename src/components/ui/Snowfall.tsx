import { useEffect, useRef } from 'react';

interface Flake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftAmp: number;
  driftFreq: number;
  phase: number;
  opacity: number;
  isCrystal: boolean;
  rotation: number;
  rotationSpeed: number;
}

export default function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animationId = 0;
    let lastTime = performance.now();

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const createFlake = (randomY: boolean): Flake => {
      const isCrystal = Math.random() < 0.25;
      const depth = Math.random(); // 0 = fern/klein, 1 = nah/größer
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -12 - Math.random() * 40,
        radius: isCrystal ? 3.8 + depth * 3.2 : 1.6 + depth * 2.8,
        speedY: 18 + depth * 30,
        driftAmp: 12 + depth * 22,
        driftFreq: 0.45 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.42 + depth * 0.45,
        isCrystal,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.65,
      };
    };

    resize();
    const targetCount = width < 768 ? 26 : 48;
    const flakes: Flake[] = Array.from({ length: targetCount }, () => createFlake(true));

    const drawCrystal = (f: Flake, drawX: number) => {
      ctx.save();
      ctx.translate(drawX, f.y);
      ctx.rotate(f.rotation);
      ctx.strokeStyle = `rgba(255, 255, 255, ${f.opacity})`;
      ctx.lineWidth = 1.05;
      ctx.lineCap = 'round';
      ctx.shadowColor = 'rgba(119, 90, 25, 0.28)';
      ctx.shadowBlur = 3;

      const r = f.radius;
      for (let i = 0; i < 6; i++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -r);
        ctx.moveTo(0, -r * 0.58);
        ctx.lineTo(r * 0.24, -r * 0.78);
        ctx.moveTo(0, -r * 0.58);
        ctx.lineTo(-r * 0.24, -r * 0.78);
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawSoftFlake = (f: Flake, drawX: number) => {
      ctx.save();
      ctx.shadowColor = 'rgba(119, 90, 25, 0.22)';
      ctx.shadowBlur = 3;
      const grad = ctx.createRadialGradient(drawX, f.y, 0, drawX, f.y, f.radius);
      grad.addColorStop(0, `rgba(255, 255, 255, ${f.opacity})`);
      grad.addColorStop(0.65, `rgba(255, 253, 245, ${f.opacity * 0.75})`);
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(drawX, f.y, f.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const tick = (now: number) => {
      if (document.hidden) {
        lastTime = now;
        animationId = window.requestAnimationFrame(tick);
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const t = now / 1000;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speedY * dt;
        f.rotation += f.rotationSpeed * dt;

        const drawX = f.x + Math.sin(t * f.driftFreq + f.phase) * f.driftAmp;

        if (f.isCrystal) {
          drawCrystal(f, drawX);
        } else {
          drawSoftFlake(f, drawX);
        }

        if (f.y - f.radius > height + 10) {
          flakes[i] = createFlake(false);
        }
      }

      animationId = window.requestAnimationFrame(tick);
    };

    const handleResize = () => {
      resize();
      const desired = width < 768 ? 26 : 48;
      while (flakes.length < desired) flakes.push(createFlake(true));
      while (flakes.length > desired) flakes.pop();
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        window.cancelAnimationFrame(animationId);
        ctx.clearRect(0, 0, width, height);
      } else {
        lastTime = performance.now();
        animationId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });
    motionQuery.addEventListener('change', handleMotionChange);
    animationId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 950,
      }}
    />
  );
}
