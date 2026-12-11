import { useEffect, useRef } from 'react';

interface BioCanvasProps {
  sampleEnergy: () => { energy: number; bands: number[] };
}

export function BioCanvas({ sampleEnergy }: BioCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cw = (canvas.width = window.innerWidth);
    let ch = (canvas.height = window.innerHeight);

    const particles = Array.from({ length: 36 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 2.8 + 1.2,
      vx: (Math.random() - 0.5) * 0.0003,
      vy: (Math.random() - 0.5) * 0.0003,
      hue: Math.random() > 0.5 ? '13, 148, 136' : '14, 165, 233',
    }));

    const handleResize = () => {
      if (!canvas) return;
      cw = canvas.width = window.innerWidth;
      ch = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    let phase = 0;
    let rafId = 0;

    const renderFrame = () => {
      ctx.clearRect(0, 0, cw, ch);
      const { energy } = sampleEnergy();

      const helixX = cw * 0.88;
      const amp = 42 + energy * 24;
      const nodes = 24;

      for (let i = 0; i < nodes; i++) {
        const y = (i / (nodes - 1)) * ch;
        const angle = phase + i * 0.42;
        const x1 = helixX + Math.sin(angle) * amp;
        const x2 = helixX + Math.sin(angle + Math.PI) * amp;

        ctx.strokeStyle = `rgba(13, 148, 136, ${0.06 + energy * 0.09})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x1, y);
        ctx.lineTo(x2, y);
        ctx.stroke();

        ctx.fillStyle = `rgba(14, 165, 233, ${0.15 + energy * 0.2})`;
        ctx.beginPath();
        ctx.arc(x1, y, 2.4 + energy * 1.6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(197, 155, 71, ${0.15 + energy * 0.2})`;
        ctx.beginPath();
        ctx.arc(x2, y, 2.2 + energy * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.x += p.vx * (1 + energy * 2.2);
          p.y += p.vy * (1 + energy * 2.2);
          if (p.x < 0) p.x = 1;
          if (p.x > 1) p.x = 0;
          if (p.y < 0) p.y = 1;
          if (p.y > 1) p.y = 0;
        }

        ctx.fillStyle = `rgba(${p.hue}, ${0.12 + energy * 0.14})`;
        ctx.beginPath();
        ctx.arc(p.x * cw, p.y * ch, p.r * (1 + energy * 0.45), 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        phase += 0.014 + energy * 0.018;
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [sampleEnergy]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-screen w-screen opacity-75"
    />
  );
}
