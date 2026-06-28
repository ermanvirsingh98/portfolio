"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function HeroBackground() {
  const reducedMotion = useReducedMotion();
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.4);
  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 28, mass: 0.8 });
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 28, mass: 0.8 });

  const spotlightLeft = useTransform(smoothX, (v) => `${v * 100}%`);
  const spotlightTop = useTransform(smoothY, (v) => `${v * 100}%`);

  useEffect(() => {
    if (reducedMotion) return;

    const onMove = (e: PointerEvent) => {
      mouseX.set(e.clientX / window.innerWidth);
      mouseY.set(e.clientY / window.innerHeight);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reducedMotion, mouseX, mouseY]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-[#030308]" />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_65%_at_50%_0%,rgba(79,70,229,0.16),transparent_58%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_40%,rgba(99,102,241,0.1),transparent_72%)]" />

      {!reducedMotion && (
        <motion.div
          className="absolute h-[min(90vw,720px)] w-[min(90vw,720px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/10 blur-[100px]"
          style={{ left: spotlightLeft, top: spotlightTop }}
        />
      )}

      <motion.div
        className="absolute -top-[18%] left-[12%] h-[50vh] w-[50vh] rounded-full bg-violet-600/20 blur-[110px]"
        animate={
          reducedMotion
            ? undefined
            : { x: [0, 32, -16, 0], y: [0, 24, -12, 0], scale: [1, 1.06, 0.97, 1] }
        }
        transition={
          reducedMotion ? undefined : { duration: 24, repeat: Infinity, ease: "easeInOut" }
        }
      />
      <motion.div
        className="absolute top-[8%] -right-[8%] h-[46vh] w-[46vh] rounded-full bg-indigo-500/16 blur-[120px]"
        animate={
          reducedMotion
            ? undefined
            : { x: [0, -40, 20, 0], y: [0, 32, 8, 0], scale: [1, 0.94, 1.04, 1] }
        }
        transition={
          reducedMotion
            ? undefined
            : { duration: 28, repeat: Infinity, ease: "easeInOut", delay: 3 }
        }
      />
      <motion.div
        className="absolute bottom-[8%] left-[18%] h-[40vh] w-[40vh] rounded-full bg-blue-500/12 blur-[130px]"
        animate={
          reducedMotion
            ? undefined
            : { x: [0, 28, -24, 0], y: [0, -20, 16, 0], scale: [1, 1.08, 0.96, 1] }
        }
        transition={
          reducedMotion
            ? undefined
            : { duration: 26, repeat: Infinity, ease: "easeInOut", delay: 6 }
        }
      />

      <div className="hero-grid-floor absolute inset-x-0 bottom-0 h-[58%]" />

      {!reducedMotion && (
        <motion.div
          className="absolute inset-x-[10%] top-[18%] h-px bg-gradient-to-r from-transparent via-indigo-400/50 to-transparent"
          animate={{ opacity: [0.2, 0.55, 0.2], scaleX: [0.85, 1, 0.85] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/35 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-[380px] bg-gradient-to-b from-indigo-500/[0.1] via-violet-600/[0.04] to-transparent" />

      <div className="hero-noise absolute inset-0 opacity-[0.035] mix-blend-overlay" />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_52%_48%_at_50%_38%,transparent_0%,#030308_80%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#030308] to-transparent" />
    </div>
  );
}
