"use client";

import Image from "next/image";
import { useState } from "react";
import { Award, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { getAwards } from "@/lib/content";
import type { Award as AwardItem } from "@/lib/types";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

function AwardPhoto({ award, featured = false }: { award: AwardItem; featured?: boolean }) {
  const [imgError, setImgError] = useState(false);
  const showImage = award.image && !imgError;

  if (!showImage) {
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-xl bg-gradient-to-br from-indigo-500/10 via-violet-500/5 to-blue-400/8 ring-1 ring-border/60",
          featured ? "aspect-[4/3] sm:aspect-[3/4]" : "aspect-[3/4]"
        )}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          aria-hidden
          style={{
            backgroundImage:
              "linear-gradient(rgba(99,102,241,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.06) 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className={cn(
              "flex items-center justify-center rounded-xl border border-indigo-500/20 bg-background/80 text-indigo-600 shadow-sm backdrop-blur-sm",
              featured ? "size-14 sm:size-11" : "size-11"
            )}
          >
            <Trophy className={featured ? "size-7 sm:size-5" : "size-5"} strokeWidth={1.75} />
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl bg-muted ring-1 ring-border/60",
        featured ? "aspect-[4/3] sm:aspect-[3/4]" : "aspect-[3/4]"
      )}
    >
      <Image
        src={award.image!}
        alt={award.imageAlt ?? `${award.title} from ${award.issuer}`}
        fill
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        sizes={
          featured
            ? "(max-width: 640px) 100vw, 320px"
            : "(max-width: 768px) 80vw, 22vw"
        }
        onError={() => setImgError(true)}
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden
      />
      <span className="absolute bottom-2.5 left-2.5 rounded-full border border-white/15 bg-black/40 px-2 py-0.5 font-mono text-[10px] tracking-wide text-white backdrop-blur-md">
        {award.year}
      </span>
    </div>
  );
}

function AwardCard({
  award,
  index,
  featured = false,
  snapStart = false,
}: {
  award: AwardItem;
  index: number;
  featured?: boolean;
  snapStart?: boolean;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.li
      className={cn(
        "group relative flex flex-col rounded-[1.25rem] border border-border/80 bg-background p-3 sm:p-4",
        "shadow-[0_8px_30px_oklch(0.2_0.02_60/6%)]",
        "transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/25",
        "hover:shadow-[0_16px_48px_oklch(0.45_0.12_270/10%)]",
        featured
          ? "w-full min-w-0"
          : cn(
              "w-[82vw] max-w-[300px] shrink-0 snap-center sm:w-[280px]",
              snapStart && "snap-start"
            )
      )}
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-[1.25rem] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden
        style={{
          background:
            "radial-gradient(circle at 50% 0%, rgba(99,102,241,0.07), transparent 65%)",
        }}
      />

      <AwardPhoto award={award} featured={featured} />

      <div className="relative mt-3.5 flex flex-1 flex-col px-0.5 pb-1 sm:mt-4">
        <div className="flex items-start justify-between gap-2">
          <h3
            className={cn(
              "font-semibold leading-snug tracking-[-0.02em] text-foreground transition-colors group-hover:text-indigo-600",
              featured ? "text-base sm:text-sm" : "text-sm"
            )}
          >
            {award.title}
          </h3>
          <span className="shrink-0 font-mono text-[10px] text-indigo-500/35">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <p className={cn("mt-1 font-medium text-muted-foreground", featured ? "text-sm" : "text-xs")}>
          {award.issuer}
        </p>
        {award.description && (
          <p
            className={cn(
              "mt-2 leading-relaxed text-muted-foreground/90",
              featured
                ? "line-clamp-3 text-sm sm:line-clamp-2 sm:text-[11px]"
                : "line-clamp-2 text-[11px]"
            )}
          >
            {award.description}
          </p>
        )}
      </div>
    </motion.li>
  );
}

export function AwardsSection() {
  const awards = getAwards();

  if (awards.length === 0) return null;

  const isSingle = awards.length === 1;

  const gridCols =
    awards.length === 1
      ? "lg:max-w-xs lg:grid-cols-1"
      : awards.length === 2
        ? "lg:grid-cols-2"
        : awards.length === 3
          ? "lg:grid-cols-3"
          : "lg:grid-cols-4";

  return (
    <section
      id="awards"
      className="relative scroll-mt-24 overflow-hidden border-y border-border bg-cream/50 py-20 md:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 15% 30%, rgba(99,102,241,0.07), transparent 55%), radial-gradient(ellipse 45% 35% at 85% 70%, rgba(139,92,246,0.05), transparent 50%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <ScrollReveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase sm:tracking-[0.4em]">
              Recognition
            </p>
            <h2 className="mt-4 text-[clamp(2rem,4.5vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-foreground">
              Awards &{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-500 bg-clip-text text-transparent">
                honours
              </span>
            </h2>
          </div>
          <div className="inline-flex items-center gap-2.5 self-start rounded-full border border-border bg-background/80 px-4 py-2 shadow-sm backdrop-blur-sm sm:self-auto">
            <span className="flex size-7 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-600">
              <Award className="size-3.5" />
            </span>
            <span className="text-sm font-medium text-foreground">
              {awards.length} {awards.length === 1 ? "award" : "awards"}
            </span>
          </div>
        </ScrollReveal>

        <div className="relative mt-10 md:mt-12">
          {!isSingle && (
            <>
              <div
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-cream/50 to-transparent lg:hidden"
                aria-hidden
              />
              <div
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-cream/50 to-transparent lg:hidden"
                aria-hidden
              />
            </>
          )}

          <ul
            {...(!isSingle ? { "data-lenis-prevent": true } : {})}
            className={cn(
              isSingle
                ? "grid max-w-md grid-cols-1"
                : cn(
                    "flex gap-4 overflow-x-auto overscroll-x-contain px-0.5 pb-2 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] lg:grid lg:gap-5 lg:overflow-visible lg:snap-none lg:pb-0 [&::-webkit-scrollbar]:hidden",
                    gridCols
                  )
            )}
          >
            {awards.map((award, i) => (
              <AwardCard
                key={award.id}
                award={award}
                index={i}
                featured={isSingle}
                snapStart={awards.length === 1}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
