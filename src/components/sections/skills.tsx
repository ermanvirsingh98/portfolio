"use client";

import { useState } from "react";
import type { IconType } from "react-icons";
import { motion, AnimatePresence } from "motion/react";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { getSkills } from "@/lib/content";
import { getSkillIcon } from "@/lib/skill-icons";
import type { SkillItem } from "@/lib/types";
import { cn } from "@/lib/utils";

function SkillInitial({ name }: { name: string }) {
  const initials = name
    .split(/[\s./]+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <span className="flex size-9 items-center justify-center rounded-lg bg-white/[0.06] font-mono text-[10px] font-medium text-white/70">
      {initials}
    </span>
  );
}

function LevelRing({ level }: { level: number }) {
  const radius = 17;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (level / 100) * circumference;

  return (
    <svg viewBox="0 0 44 44" className="size-11 shrink-0" aria-hidden>
      <defs>
        <linearGradient id="skill-ring-gradient" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#93C5FD" />
          <stop offset="1" stopColor="#C4B5FD" />
        </linearGradient>
      </defs>
      <circle cx="22" cy="22" r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2.5" />
      <circle
        cx="22"
        cy="22"
        r={radius}
        fill="none"
        stroke="url(#skill-ring-gradient)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        transform="rotate(-90 22 22)"
      />
      <text
        x="22"
        y="22.5"
        textAnchor="middle"
        dominantBaseline="middle"
        className="fill-white/60 text-[9px] font-medium"
        style={{ fontFamily: "var(--font-geist-mono)" }}
      >
        {level}
      </text>
    </svg>
  );
}

function SkillTile({ skill }: { skill: SkillItem }) {
  const iconMeta = getSkillIcon(skill.icon);
  const Icon: IconType | null = iconMeta?.Icon ?? null;
  const subtitle = skill.levelLabel ?? (skill.level !== undefined ? `${skill.level}% proficiency` : "Experienced");

  return (
    <div className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 transition-colors duration-300 hover:border-white/[0.14] hover:bg-white/[0.06]">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04]">
        {Icon ? (
          <Icon className="size-5" style={{ color: iconMeta?.color }} aria-hidden />
        ) : (
          <SkillInitial name={skill.name} />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-white/90">{skill.name}</p>
        <p className="mt-0.5 text-xs text-white/40">{subtitle}</p>
      </div>
      {skill.level !== undefined && !skill.levelLabel && <LevelRing level={skill.level} />}
    </div>
  );
}

export function SkillsSection() {
  const skills = getSkills();
  const [activeIndex, setActiveIndex] = useState(0);
  const active = skills[activeIndex];
  const allNames = [...new Set(skills.flatMap((c) => c.items.map((s) => s.name)))];

  return (
    <section id="skills" className="relative scroll-mt-24 overflow-hidden bg-[#0a0a12] py-20 text-white md:py-28">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% -10%, rgba(99,102,241,0.18), transparent 60%), radial-gradient(ellipse 40% 30% at 100% 100%, rgba(147,197,253,0.08), transparent 50%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="ag-eyebrow mb-4">Expertise</p>
          <h2 className="text-[clamp(2rem,4.5vw,3rem)] font-semibold tracking-tight">
            Tools I work with daily
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/45 md:text-lg">
            Frontend, backend &amp; CMS, and cloud — the stack I use to ship production-ready
            products.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.06} className="mt-12 flex justify-center">
          <div
            className="inline-flex flex-wrap justify-center gap-1 rounded-full border border-white/[0.1] bg-white/[0.04] p-1"
            role="tablist"
            aria-label="Skill categories"
          >
            {skills.map((category, index) => (
              <button
                key={category.category}
                type="button"
                role="tab"
                aria-selected={activeIndex === index}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "relative min-h-11 rounded-full px-4 py-2.5 text-sm transition-colors duration-200",
                  activeIndex === index ? "text-white" : "text-white/45 hover:text-white/70"
                )}
              >
                {activeIndex === index && (
                  <motion.span
                    layoutId="skill-tab-bg"
                    className="absolute inset-0 rounded-full bg-white/[0.1] shadow-[0_0_20px_rgba(100,140,255,0.15)]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{category.category}</span>
              </button>
            ))}
          </div>
        </ScrollReveal>

        <div className="mt-10 md:mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.category}
              role="tabpanel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
            >
              {active.items.map((skill, i) => (
                <ScrollReveal key={skill.name} delay={i * 0.04}>
                  <SkillTile skill={skill} />
                </ScrollReveal>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-14 overflow-hidden border-t border-white/[0.08] pt-10 md:mt-16">
          <p className="ag-eyebrow mb-5 text-center">Also in the toolbox</p>
          <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
            <div className="flex w-max shrink-0 animate-marquee gap-3 pr-3">
              {[...allNames, ...allNames].map((name, i) => (
                <span
                  key={`${name}-${i}`}
                  className="shrink-0 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-1.5 text-xs text-white/50"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
