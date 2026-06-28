"use client";

import { motion } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function HeroNameReveal({ name }: { name: string }) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <span className="ag-hero-name block">{name}</span>;
  }

  return (
    <span className="ag-hero-name block [perspective:800px]" aria-label={name}>
      {name.split("").map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          className="inline-block text-inherit"
          initial={{ opacity: 0, y: 48, rotateX: -40, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.85,
            delay: 0.38 + i * 0.045,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}
