"use client";

import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

function parseStatValue(value: string) {
  const match = value.match(/^([\d.]+)(.*)$/);
  if (!match) return { num: 0, suffix: value, decimals: 0 };
  const numStr = match[1];
  const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
  return { num: parseFloat(numStr), suffix: match[2], decimals };
}

export function AnimatedStat({
  value,
  label,
  delay = 0,
}: {
  value: string;
  label: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });
  const reducedMotion = useReducedMotion();
  const { num, suffix, decimals } = parseStatValue(value);
  const zeroDisplay = `${(0).toFixed(decimals)}${suffix}`;
  const [display, setDisplay] = useState(reducedMotion ? value : zeroDisplay);

  useEffect(() => {
    if (reducedMotion || !inView) return;

    const duration = 1400;
    const startAt = performance.now() + delay * 1000;
    let raf = 0;

    const tick = (now: number) => {
      if (now < startAt) {
        raf = requestAnimationFrame(tick);
        return;
      }
      const t = Math.min((now - startAt) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      setDisplay(`${(num * eased).toFixed(decimals)}${suffix}`);
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reducedMotion, num, suffix, decimals, delay, value]);

  return (
    <motion.div
      ref={ref}
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.9 + delay, ease: [0.16, 1, 0.3, 1] }}
      className="text-center"
    >
      <p className="text-2xl font-medium tabular-nums text-white md:text-3xl">{display}</p>
      <p className="mt-1 text-[11px] tracking-wide text-white/35 uppercase sm:text-xs">{label}</p>
    </motion.div>
  );
}
