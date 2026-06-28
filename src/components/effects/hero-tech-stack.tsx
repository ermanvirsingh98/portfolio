"use client";

import { motion } from "motion/react";
import { HERO_STACK } from "@/lib/hero-stack";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function HeroTechStack({ side = "right" }: { side?: "left" | "right" }) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) return null;

  return (
    <div
      className={
        side === "right"
          ? "pointer-events-none absolute inset-y-0 right-4 z-[1] hidden lg:flex lg:items-center xl:right-8"
          : "pointer-events-none absolute inset-y-0 left-4 z-[1] hidden lg:flex lg:items-center xl:left-8"
      }
    >
      <div className="relative flex flex-col gap-3 py-4">
        <motion.div
          className="absolute top-4 bottom-4 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-indigo-400/25 to-transparent"
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 1.4, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: "top" }}
        />

        {HERO_STACK.map(({ Icon, label, color }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, x: side === "right" ? 24 : -24, scale: 0.85 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 22,
              delay: 0.45 + i * 0.06,
            }}
            className="pointer-events-auto"
          >
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{
                duration: 4 + i * 0.3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.15,
              }}
              className="group relative flex size-11 cursor-default items-center justify-center rounded-xl border border-white/[0.12] bg-white/[0.05] shadow-[0_0_24px_rgba(99,102,241,0.12)] backdrop-blur-md transition-colors duration-300 hover:border-indigo-400/35 hover:bg-white/[0.08] hover:shadow-[0_0_28px_rgba(99,102,241,0.22)]"
              aria-label={label}
            >
              <Icon className="size-5 opacity-90 transition-opacity group-hover:opacity-100" style={{ color }} />
              <span
                className={
                  side === "right"
                    ? "pointer-events-none absolute right-full mr-3 translate-x-1 rounded-md border border-white/10 bg-[#0a0a12]/95 px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-white/80 opacity-0 shadow-lg transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                    : "pointer-events-none absolute left-full ml-3 -translate-x-1 rounded-md border border-white/10 bg-[#0a0a12]/95 px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-white/80 opacity-0 shadow-lg transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                }
                role="tooltip"
              >
                {label}
              </span>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
