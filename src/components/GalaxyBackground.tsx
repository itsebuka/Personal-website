"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  phase: number;
  speed: number;
  driftX: number;
  driftY: number;
  color: string;
}

const STAR_COLORS = [
  "255, 255, 255",
  "226, 232, 240",
  "199, 210, 254",
  "216, 180, 254",
  "165, 243, 252",
];

export default function GalaxyBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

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
    resize();

    const starCount = Math.min(260, Math.max(120, Math.floor((width * height) / 7500)));
    const stars: Star[] = Array.from({ length: starCount }, (_, i) => {
      const layer = i % 3;
      // Bias some stars along a diagonal Milky Way band from bottom-left to top-right
      const onBand = i % 5 < 2;
      let x = Math.random() * width;
      let y = Math.random() * height;
      if (onBand) {
        const t = Math.random();
        const spread = (Math.random() - 0.5) * height * 0.38;
        x = t * width;
        y = height * (0.82 - t * 0.64) + spread;
      }
      return {
        x,
        y,
        r: layer === 0 ? 0.65 + Math.random() * 0.6 : layer === 1 ? 0.9 + Math.random() * 0.7 : 1.2 + Math.random() * 0.9,
        alpha: 0.25 + Math.random() * 0.65,
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 1.1,
        // Pixels per second, scaled by the elapsed frame time below.
        driftX: (layer + 1) * 3.2,
        driftY: -(layer + 1) * 1.8,
        color: STAR_COLORS[i % STAR_COLORS.length],
      };
    });

    let rafId = 0;
    let previousTime = 0;
    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = time * 0.001;
      const delta = previousTime ? Math.min((time - previousTime) / 1000, 0.05) : 0;
      previousTime = time;

      for (const s of stars) {
        if (!prefersReducedMotion) {
          s.x += s.driftX * delta;
          s.y += s.driftY * delta;
          if (s.x > width + 4) s.x = -4;
          if (s.y < -4) s.y = height + 4;
        }
        const twinkle = prefersReducedMotion
          ? 1
          : 0.55 + 0.45 * Math.sin(t * s.speed + s.phase);
        const a = Math.max(0.08, Math.min(0.95, s.alpha * twinkle));

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.color}, ${a.toFixed(3)})`;
        ctx.fill();

        if (s.r > 1.55) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 2.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${s.color}, ${(a * 0.14).toFixed(3)})`;
          ctx.fill();
        }
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    if (prefersReducedMotion) {
      render(0);
    } else {
      rafId = requestAnimationFrame(render);
    }

    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="galaxy-bg fixed inset-0 z-0 pointer-events-none overflow-hidden transition-opacity duration-300"
    >
      {/* Subtle diagonal Milky Way nebula band */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 75% 42% at 22% 76%, rgba(88, 28, 135, 0.18), transparent 68%), radial-gradient(ellipse 70% 40% at 54% 48%, rgba(49, 46, 129, 0.16), transparent 70%), radial-gradient(ellipse 65% 38% at 84% 20%, rgba(14, 116, 144, 0.14), transparent 68%)",
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
