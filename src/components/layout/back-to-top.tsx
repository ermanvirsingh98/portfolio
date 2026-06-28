"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUp } from "lucide-react";
import { useLenis } from "@/hooks/use-lenis";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

const SHOW_AFTER = 480;

export function BackToTop() {
  const lenis = useLenis();
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const y = lenis?.scroll ?? window.scrollY;
      setVisible(y > SHOW_AFTER);
    };

    update();
    lenis?.on("scroll", update);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      lenis?.off("scroll", update);
      window.removeEventListener("scroll", update);
    };
  }, [lenis]);

  const scrollToTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: reducedMotion ? 0 : 1.4 });
    else window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={reducedMotion ? false : { opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, scale: 0.85, y: 12 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          onClick={scrollToTop}
          aria-label="Back to top"
          className={cn(
            "fixed right-[max(1.25rem,env(safe-area-inset-right))] bottom-[max(1.5rem,env(safe-area-inset-bottom))] z-50 flex size-11 items-center justify-center rounded-full",
            "border border-white/[0.12] bg-[#07070f]/90 text-white/70 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-md",
            "transition-colors duration-300 hover:border-white/20 hover:bg-[#07070f] hover:text-white",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            "sm:right-[max(2rem,env(safe-area-inset-right))] sm:bottom-[max(2rem,env(safe-area-inset-bottom))] sm:size-12"
          )}
        >
          <ArrowUp className="size-4 sm:size-[1.125rem]" strokeWidth={2} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
