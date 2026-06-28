"use client";

import { useEffect, useRef, type RefObject } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ParticleField } from "@/components/effects/particle-field";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { getExperience } from "@/lib/content";
import {
  formatExperienceDate,
  getRoleDuration,
  isCurrentRole,
} from "@/lib/experience";
import { useLenis } from "@/hooks/use-lenis";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

/** Dot sits mt-8 (2rem) below row top; size-3 (12px) → center at 2rem + 6px */
const DOT_CENTER = "2.375rem";
const TIMELINE_X = "left-[13px]";

const bulletVariants = {
  hidden: { opacity: 0, x: -14 },
  visible: { opacity: 1, x: 0 },
};

const listVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.12 },
  },
};

/** Scroll progress for an element — works with Lenis (unlike useScroll alone). */
function useTimelineScrollProgress(
  ref: RefObject<HTMLElement | null>,
  disabled: boolean
): MotionValue<number> {
  const lenis = useLenis();
  const progress = useMotionValue(0);
  const smoothProgress = useSpring(progress, {
    stiffness: 80,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (disabled) return;

    const update = () => {
      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Matches offset ["start 0.85", "end 0.35"]
      const startOffset = vh * 0.85;
      const endOffset = vh * 0.35;
      const range = startOffset - endOffset + rect.height;
      const value = (startOffset - rect.top) / range;
      progress.set(Math.min(Math.max(value, 0), 1));
    };

    update();
    lenis?.on("scroll", update);
    window.addEventListener("resize", update);
    return () => {
      lenis?.off("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [disabled, lenis, progress, ref]);

  return smoothProgress;
}

function ExperienceItem({
  job,
  index,
  isLast,
  reducedMotion,
}: {
  job: ReturnType<typeof getExperience>[number];
  index: number;
  isLast: boolean;
  reducedMotion: boolean;
}) {
  const current = isCurrentRole(job.end);
  const duration = getRoleDuration(job.start, job.end);
  const startLabel = formatExperienceDate(job.start);
  const endLabel = formatExperienceDate(job.end);

  return (
    <motion.div
      className={cn(
        "grid grid-cols-[28px_minmax(0,1fr)] gap-x-5 md:gap-x-6",
        !isLast && "pb-10 md:pb-12"
      )}
      initial={reducedMotion ? false : { opacity: 0, y: 48 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15, margin: "-8% 0px" }}
      transition={{
        duration: 0.75,
        delay: index * 0.04,
        ease: [0.25, 0.1, 0.25, 1],
      }}
    >
      <div className="relative flex justify-center self-stretch">
        <motion.span
          className={cn(
            "relative z-10 mt-8 size-3 shrink-0 rounded-full border-2 border-[#07070f]",
            current
              ? "bg-blue-400 shadow-[0_0_0_6px_rgba(96,165,250,0.22)]"
              : "bg-white/30"
          )}
          initial={reducedMotion ? false : { scale: 0 }}
          whileInView={reducedMotion ? undefined : { scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ type: "spring", stiffness: 320, damping: 22, delay: 0.06 }}
          aria-hidden
        />
      </div>

      <motion.article
        className="min-w-0"
        initial={reducedMotion ? false : { opacity: 0, x: 32 }}
        whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.15, margin: "-8% 0px" }}
        transition={{ duration: 0.7, delay: 0.05, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <div className="ag-glass ag-glass-hover rounded-2xl border border-white/[0.06] p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <p className="font-mono text-xs font-medium text-blue-300/75 flex flex-wrap gap-x-1">
                <span>
                  {startLabel}
                  <span className="text-white/25"> — </span>
                  <span className={current ? "text-blue-300" : "text-white/45"}>
                    {endLabel}
                  </span>
                </span>
                {duration && <span className="text-white/30">· {duration}</span>}
              </p>
              <h3 className="mt-3 text-[clamp(1.2rem,2.5vw,1.55rem)] font-semibold leading-snug tracking-[-0.02em] text-white">
                {job.role}
              </h3>
              <p className="mt-1 text-sm font-medium text-white/45">{job.company}</p>
            </div>
            {current && (
              <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-3 py-1 text-[10px] font-medium tracking-wide text-emerald-300 uppercase">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400/45" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
                </span>
                Current
              </span>
            )}
          </div>

          {reducedMotion ? (
            <ul className="mt-6 space-y-2.5">
              {job.description.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm leading-relaxed text-white/45 md:text-[0.9375rem]"
                >
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-blue-400/70" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            <motion.ul
              className="mt-6 space-y-2.5"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2, margin: "-8% 0px" }}
              variants={listVariants}
            >
              {job.description.map((item) => (
                <motion.li
                  key={item}
                  variants={bulletVariants}
                  transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                  className="flex gap-3 text-sm leading-relaxed text-white/45 md:text-[0.9375rem]"
                >
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-blue-400/70" aria-hidden />
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          )}

          <motion.div
            className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.06] pt-5"
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {job.tech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-white/50"
              >
                {t}
              </span>
            ))}
          </motion.div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export function ExperienceSection() {
  const experience = getExperience();
  const reducedMotion = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useTimelineScrollProgress(timelineRef, reducedMotion);
  const lineScale = useTransform(scrollProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative scroll-mt-24 overflow-hidden bg-[#07070f] py-20 text-white md:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(100,130,255,0.12),transparent)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_80%_100%,rgba(100,130,255,0.08),transparent)]" />
      <ParticleField contained className="opacity-40" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <ScrollReveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="ag-eyebrow">Career</p>
            <h2 className="mt-4 text-[clamp(2rem,4.5vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-white">
              Professional <span className="ag-gradient-text">experience</span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-white/45 md:text-right">
            Roles where I grew as an engineer and delivered meaningful impact.
          </p>
        </ScrollReveal>

        <div ref={timelineRef} className="relative mt-14 md:mt-16">
          {/* Static track — dot center to dot center */}
          <div
            className={cn(
              "pointer-events-none absolute w-px bg-white/[0.1]",
              TIMELINE_X
            )}
            style={{ top: DOT_CENTER, bottom: DOT_CENTER }}
            aria-hidden
          />

          {/* Scroll-driven gradient fill */}
          {!reducedMotion && (
            <motion.div
              className={cn(
                "pointer-events-none absolute w-px origin-top bg-gradient-to-b from-blue-400 via-indigo-400 to-violet-400/40",
                TIMELINE_X
              )}
              style={{
                top: DOT_CENTER,
                height: `calc(100% - ${DOT_CENTER} - ${DOT_CENTER})`,
                scaleY: lineScale,
              }}
              aria-hidden
            />
          )}

          <div className="flex flex-col">
            {experience.map((job, i) => (
              <ExperienceItem
                key={job.id}
                job={job}
                index={i}
                isLast={i === experience.length - 1}
                reducedMotion={reducedMotion}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
