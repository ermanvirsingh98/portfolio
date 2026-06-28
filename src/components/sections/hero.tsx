"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { MapPin } from "lucide-react";
import Link from "next/link";
import { AnimatedStat } from "@/components/effects/animated-stat";
import { HeroBackground } from "@/components/effects/hero-background";
import { HeroNameReveal } from "@/components/effects/hero-name-reveal";
import { ParticleField } from "@/components/effects/particle-field";
import { HeroTechStack } from "@/components/effects/hero-tech-stack";
import { LineReveal, TextReveal } from "@/components/effects/text-reveal";
import { getSiteConfig, getStats } from "@/lib/content";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function HeroSection() {
  const site = getSiteConfig();
  const stats = getStats();
  const firstName = site.name.split(" ")[0];
  const reducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const y = useTransform(scrollY, [0, 400], [0, 60]);

  return (
    <section
      data-hero
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#030308] pt-16"
    >
      <HeroBackground />
      <ParticleField contained interactive className="z-[1]" />
      <HeroTechStack side="right" />

      <motion.div
        style={reducedMotion ? undefined : { opacity, y }}
        className="relative z-10 mx-auto w-full max-w-4xl px-5 text-center sm:px-8 lg:px-16"
      >
        {(site.available || site.location) && (
          <LineReveal delay={0.08}>
            <div className="hero-badge mb-10 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs text-white/65 backdrop-blur-md">
              {site.available && (
                <span className="inline-flex items-center gap-2">
                  <span className="relative flex size-1.5">
                    {!reducedMotion && (
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400/80 opacity-50" />
                    )}
                    <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
                  </span>
                  Available for work
                </span>
              )}
              {site.available && site.location && (
                <span className="hidden text-white/25 sm:inline" aria-hidden>
                  |
                </span>
              )}
              {site.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3 text-indigo-400/70" aria-hidden />
                  {site.location}
                </span>
              )}
            </div>
          </LineReveal>
        )}

        <h1 className="flex flex-col items-center">
          <LineReveal delay={0.18}>
            <span className="mb-3 block text-xs font-medium tracking-[0.25em] text-white/45 uppercase sm:tracking-[0.45em] md:mb-4 md:text-sm">
              I am
            </span>
          </LineReveal>

          <HeroNameReveal name={firstName} />

          <motion.span
            className="mt-4 block h-px w-20 origin-center bg-gradient-to-r from-transparent via-indigo-400/70 to-transparent md:mt-5 md:w-24"
            initial={reducedMotion ? false : { scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1.1, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
            aria-hidden
          />

          <LineReveal delay={0.78}>
            <span className="ag-hero-role ag-gradient-text mt-4 block md:mt-5">
              {site.title}
            </span>
          </LineReveal>
        </h1>

        <div className="mx-auto mt-8 max-w-lg md:mt-10">
          <TextReveal
            as="p"
            text={site.tagline}
            delay={0.95}
            className="text-base leading-relaxed text-white/55 md:text-lg"
          />
        </div>

        <LineReveal delay={1.05}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link href="#projects" className="ag-btn-glow group">
              <span>View work</span>
              <motion.span
                className="inline-block opacity-60 transition-transform group-hover:translate-x-0.5"
                aria-hidden
              >
                →
              </motion.span>
            </Link>
            <Link href="#contact" className="ag-btn-ghost">
              Contact
            </Link>
          </div>
        </LineReveal>

        <div className="hero-stats-panel relative mx-auto mt-16 max-w-xl overflow-hidden rounded-2xl px-5 py-7 sm:px-6 sm:py-8 md:grid md:grid-cols-4 md:gap-4">
          <div className="grid grid-cols-2 gap-5 sm:gap-6 md:contents">
            {stats.map((stat, i) => (
              <AnimatedStat
                key={stat.label}
                value={stat.value}
                label={stat.label}
                delay={i * 0.08}
              />
            ))}
          </div>
        </div>
      </motion.div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
