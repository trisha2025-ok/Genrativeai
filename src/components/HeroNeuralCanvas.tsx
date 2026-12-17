import React, { useEffect, useRef } from 'react';

interface NodeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  hue: string;
}

const NODE_COLORS = ['#38bdf8', '#818cf8', '#34d399', '#fbbf24'];

export const HeroNeuralCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext?.('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let animId = 0;
    const width = 960;
    const height = 340;
    canvas.width = width;
    canvas.height = height;

    const mouse = { x: -999, y: -999 };
    const nodes: NodeParticle[] = Array.from({ length: 34 }, (_, i) => ({
      x: ((i * 97) % (width - 60)) + 30,
      y: ((i * 61) % (height - 40)) + 20,
      vx: ((i % 5) - 2) * 0.22 + (i % 2 === 0 ? 0.14 : -0.14),
      vy: ((i % 3) - 1) * 0.2 + (i % 3 === 0 ? 0.12 : -0.12),
      radius: i % 4 === 0 ? 3.5 : 2.2,
      hue: NODE_COLORS[i % NODE_COLORS.length],
    }));

    const handleMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      mouse.x = ((e.clientX - rect.left) / rect.width) * width;
      mouse.y = ((e.clientY - rect.top) / rect.height) * height;
    };
    const handleLeave = () => {
      mouse.x = -999;
      mouse.y = -999;
    };

    canvas.addEventListener('mousemove', handleMove);
    canvas.addEventListener('mouseleave', handleLeave);

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReduced) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 14 || n.x > width - 14) n.vx *= -1;
          if (n.y < 14 || n.y > height - 14) n.vy *= -1;
        }

        // Connect nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            const alpha = (1 - dist / 135) * 0.35;
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        // Cursor synaptic highlight
        const mDist = Math.hypot(n.x - mouse.x, n.y - mouse.y);
        if (mDist < 150) {
          const alpha = (1 - mDist / 150) * 0.7;
          ctx.strokeStyle = `rgba(251, 191, 36, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      // Draw nodes on top
      for (const n of nodes) {
        ctx.fillStyle = n.hue;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        animId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      if (animId) window.cancelAnimationFrame(animId);
      canvas.removeEventListener('mousemove', handleMove);
      canvas.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full opacity-75 pointer-events-auto"
    />
  );
};
