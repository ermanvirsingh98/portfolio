"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
}

export function ParticleField({
  contained = false,
  subtle = false,
  interactive = false,
  className,
}: {
  contained?: boolean;
  subtle?: boolean;
  interactive?: boolean;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    const container = contained ? containerRef.current : null;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particles: Particle[] = [];
    let animationId: number;
    let width = 0;
    let height = 0;

    const getSize = () => {
      if (contained && container) {
        return { width: container.clientWidth, height: container.clientHeight };
      }
      return { width: window.innerWidth, height: window.innerHeight };
    };

    const mouseRadius = interactive ? 160 : subtle ? 100 : 120;
    const mouseForce = interactive ? 0.14 : subtle ? 0.06 : 0.08;
    const linkDistance = interactive ? 120 : subtle ? 80 : 90;

    const createParticle = (): Particle => {
      const roll = Math.random();
      let size: number;
      let alpha: number;

      if (roll < 0.1) {
        size = Math.random() * 2.2 + 3.2;
        alpha = Math.random() * 0.25 + 0.45;
      } else if (roll < 0.32) {
        size = Math.random() * 1.4 + 1.5;
        alpha = Math.random() * 0.3 + 0.3;
      } else {
        size = Math.random() * 0.9 + 0.35;
        alpha = Math.random() * 0.35 + 0.15;
      }

      if (subtle) {
        size *= 0.75;
        alpha *= 0.65;
      }

      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * (subtle ? 0.22 : interactive ? 0.4 : 0.35),
        vy: (Math.random() - 0.5) * (subtle ? 0.22 : interactive ? 0.4 : 0.35),
        size,
        alpha,
      };
    };

    const resize = () => {
      const size = getSize();
      width = size.width;
      height = size.height;
      canvas.width = width * devicePixelRatio;
      canvas.height = height * devicePixelRatio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);

      const density = interactive ? 5500 : subtle ? 14000 : 9000;
      const maxCount = contained
        ? subtle
          ? 55
          : interactive
            ? 200
            : 100
        : subtle
          ? 80
          : 140;
      const count = Math.min(maxCount, Math.floor((width * height) / density));
      particles = Array.from({ length: count }, createParticle);
    };

    const onMove = (e: PointerEvent) => {
      const rect = contained && container ? container.getBoundingClientRect() : null;
      mouseRef.current = {
        x: rect ? e.clientX - rect.left : e.clientX,
        y: rect ? e.clientY - rect.top : e.clientY,
      };
    };

    const onLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      for (const p of particles) {
        const dx = p.x - mx;
        const dy = p.y - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouseRadius && dist > 0) {
          const force = (mouseRadius - dist) / mouseRadius;
          p.vx += (dx / dist) * force * mouseForce;
          p.vy += (dy / dist) * force * mouseForce;
        }
        p.vx *= 0.98;
        p.vy *= 0.98;
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        if (p.size > 2.8) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(130, 160, 255, ${p.alpha * 0.12})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(180, 200, 255, ${p.alpha})`;
        ctx.fill();
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < linkDistance) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            const lineAlpha = interactive ? 0.1 : subtle ? 0.04 : 0.08;
            ctx.strokeStyle = `rgba(120, 160, 255, ${lineAlpha * (1 - dist / linkDistance)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      const cx = width / 2;
      const cy = height * 0.42;
      const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(width, height) * 0.35);
      gradient.addColorStop(0, "rgba(80, 120, 255, 0.06)");
      gradient.addColorStop(0.5, "rgba(120, 80, 255, 0.03)");
      gradient.addColorStop(1, "transparent");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      animationId = requestAnimationFrame(draw);
    };

    resize();
    const ro = contained && container ? new ResizeObserver(resize) : null;
    ro?.observe(container!);
    if (!contained) window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerleave", onLeave);
    draw();

    return () => {
      cancelAnimationFrame(animationId);
      ro?.disconnect();
      if (!contained) window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, [reducedMotion, contained, subtle, interactive]);

  if (reducedMotion) return null;

  return (
    <div
      ref={containerRef}
      className={cn(
        "pointer-events-none z-0",
        contained ? "absolute inset-0" : "fixed inset-0",
        className
      )}
      aria-hidden
    >
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
}
