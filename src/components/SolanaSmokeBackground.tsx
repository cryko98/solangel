import React, { useEffect, useRef } from "react";

interface SmokeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  color: string;
  angle: number;
  spin: number;
  decay: number;
}

export function SolanaSmokeBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: SmokeParticle[] = [];
    const colors = [
      "rgba(153, 69, 255, 0.04)", // Solana Purple with low opacity for light bg
      "rgba(20, 241, 149, 0.04)",  // Solana Green with low opacity
      "rgba(0, 194, 255, 0.04)",   // Solana Blue/Cyan with low opacity
    ];

    // Resize handling with Observer to cover full layout correctly
    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight || window.innerHeight;
      } else {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Initial fill of particles across the canvas so it's active immediately
    const initParticles = () => {
      const count = Math.min(50, Math.floor((canvas.width * canvas.height) / 30000));
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3 - 0.1, // Slight upward drift
          radius: Math.random() * 150 + 120,
          alpha: Math.random() * 0.4 + 0.1,
          color: colors[Math.floor(Math.random() * colors.length)],
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.002,
          decay: Math.random() * 0.0001 + 0.00005,
        });
      }
    };

    initParticles();

    // Spawning a new smoke particle at the bottom or randomly
    const spawnParticle = () => {
      if (particles.length > 80) return;
      particles.push({
        x: Math.random() * canvas.width,
        y: canvas.height + 100, // Spawn just below bottom
        vx: (Math.random() - 0.5) * 0.4,
        vy: -Math.random() * 0.4 - 0.1, // Constant smooth upward draft
        radius: Math.random() * 180 + 100,
        alpha: 0.01, // Starts low and fades in first
        color: colors[Math.floor(Math.random() * colors.length)],
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.003,
        decay: Math.random() * 0.00015 + 0.00005,
      });
    };

    const drawParticle = (p: SmokeParticle) => {
      if (!ctx) return;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);

      // Radial gradient for realistic soft smoke puff edges
      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, p.radius);
      
      // Base color with custom alpha modifier
      const colorWithAlpha = p.color.replace(
        /rgba\(([^,]+),([^,]+),([^,]+),([^)]+)\)/,
        (_, r, g, b) => `rgba(${r},${g},${b},${p.alpha * 0.12})`
      );

      gradient.addColorStop(0, colorWithAlpha);
      gradient.addColorStop(0.5, colorWithAlpha);
      gradient.addColorStop(1, "rgba(255, 255, 255, 0)");

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Periodically spawn particles to maintain continuous flow
      if (Math.random() < 0.02) {
        spawnParticle();
      }

      particles.forEach((p, idx) => {
        // Update positions
        p.x += p.vx;
        p.y += p.vy;
        p.angle += p.spin;

        // Expand slowly over time
        p.radius += 0.05;

        // Complex life-cycle: fade-in at first, then fade-out
        if (p.alpha < 0.6 && p.y > canvas.height - 100) {
          p.alpha += 0.005; // Fade in when close to bottom spawn
        } else {
          p.alpha -= p.decay; // Decay slowly
        }

        // Draw individual particle
        drawParticle(p);

        // Remove dead particles
        if (p.alpha <= 0 || p.radius <= 0 || p.y < -200) {
          particles.splice(idx, 1);
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="solana-smoke-canvas"
      className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-80"
      style={{ mixBlendMode: "multiply" }}
    />
  );
}
