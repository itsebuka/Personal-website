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

interface Comet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

interface Asteroid {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  rotation: number;
  spin: number;
  shape: number[];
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
        driftX: (layer + 1) * 22,
        driftY: -(layer + 1) * 12,
        color: STAR_COLORS[i % STAR_COLORS.length],
      };
    });

    let rafId = 0;
    let previousTime = 0;
    let comet: Comet | null = null;
    let cometCooldown = 1.8;
    const asteroids: Asteroid[] = Array.from({ length: 3 }, (_, i) => ({
      x: width * (0.2 + i * 0.32),
      y: height * (0.24 + (i % 2) * 0.48),
      vx: (i % 2 ? -1 : 1) * (10 + i * 3),
      vy: i % 2 ? 5 : -4,
      radius: 5 + i * 1.5,
      rotation: Math.random() * Math.PI * 2,
      spin: (i % 2 ? -1 : 1) * 0.16,
      shape: Array.from({ length: 9 }, () => 0.72 + Math.random() * 0.45),
    }));

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = time * 0.001;
      const delta = previousTime ? Math.min((time - previousTime) / 1000, 0.05) : 0;
      previousTime = time;

      for (const s of stars) {
        s.x += s.driftX * delta;
        s.y += s.driftY * delta;
        if (s.x > width + 4) s.x = -4;
        if (s.y < -4) s.y = height + 4;
        const twinkle = 0.55 + 0.45 * Math.sin(t * s.speed + s.phase);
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

      cometCooldown -= delta;
      if (!comet && cometCooldown <= 0) {
        const fromLeft = Math.random() > 0.5;
        const speed = 520 + Math.random() * 260;
        comet = {
          x: fromLeft ? -40 : width + 40,
          y: Math.random() * height * 0.72 + 30,
          vx: (fromLeft ? 1 : -1) * speed,
          vy: 150 + Math.random() * 120,
          life: 0,
          maxLife: 1.1 + Math.random() * 0.8,
        };
      }

      if (comet) {
        comet.life += delta;
        comet.x += comet.vx * delta;
        comet.y += comet.vy * delta;
        const fade = Math.min(1, (comet.maxLife - comet.life) * 2.5);
        const tailX = comet.x - comet.vx * 0.22;
        const tailY = comet.y - comet.vy * 0.22;
        const trail = ctx.createLinearGradient(comet.x, comet.y, tailX, tailY);
        trail.addColorStop(0, `rgba(255,255,255,${fade})`);
        trail.addColorStop(0.25, `rgba(165,243,252,${fade * 0.7})`);
        trail.addColorStop(1, "rgba(165,243,252,0)");
        ctx.beginPath();
        ctx.moveTo(comet.x, comet.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = trail;
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(comet.x, comet.y, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${fade})`;
        ctx.shadowColor = "rgba(165,243,252,0.95)";
        ctx.shadowBlur = 16;
        ctx.fill();
        ctx.shadowBlur = 0;
        if (comet.life >= comet.maxLife) {
          comet = null;
          cometCooldown = 2.2 + Math.random() * 3;
        }
      }

      for (const rock of asteroids) {
        rock.x += rock.vx * delta;
        rock.y += rock.vy * delta;
        rock.rotation += rock.spin * delta;
        if (rock.x < -30) rock.x = width + 30;
        if (rock.x > width + 30) rock.x = -30;
        if (rock.y < -30) rock.y = height + 30;
        if (rock.y > height + 30) rock.y = -30;

        ctx.save();
        ctx.translate(rock.x, rock.y);
        ctx.rotate(rock.rotation);
        ctx.beginPath();
        rock.shape.forEach((scale, index) => {
          const angle = (index / rock.shape.length) * Math.PI * 2;
          const x = Math.cos(angle) * rock.radius * scale;
          const y = Math.sin(angle) * rock.radius * scale;
          if (index === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.closePath();
        ctx.fillStyle = "rgba(158, 170, 190, 0.58)";
        ctx.strokeStyle = "rgba(220, 230, 245, 0.8)";
        ctx.lineWidth = 1.2;
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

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
