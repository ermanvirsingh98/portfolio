"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Quote } from "lucide-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LinkedInIcon } from "@/components/shared/social-icons";
import { getSiteConfig, getTestimonials } from "@/lib/content";
import type { Testimonial } from "@/lib/types";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";

function AuthorAvatar({
  testimonial,
  size = "md",
}: {
  testimonial: Testimonial;
  size?: "sm" | "md" | "lg";
}) {
  const sizes = { sm: "size-9", md: "size-11", lg: "size-14" };
  return (
    <div className="shrink-0 rounded-full bg-gradient-to-br from-[#0A66C2] via-indigo-500 to-violet-500 p-px">
      <Avatar className={cn(sizes[size], "border-2 border-background after:hidden")}>
        {testimonial.imageUrl && (
          <AvatarImage src={testimonial.imageUrl} alt={testimonial.name} />
        )}
        <AvatarFallback className="bg-indigo-500/10 text-xs font-semibold text-indigo-700">
          {testimonial.avatar}
        </AvatarFallback>
      </Avatar>
    </div>
  );
}

function FeaturedTestimonial({ testimonial }: { testimonial: Testimonial }) {
  const reducedMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait">
      <motion.article
        key={testimonial.id}
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reducedMotion ? undefined : { opacity: 0, y: -16 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="group relative overflow-hidden rounded-[1.75rem] border border-border/80 bg-background shadow-[0_20px_70px_oklch(0.2_0.02_60/8%)]"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          aria-hidden
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 100% 0%, rgba(10,102,194,0.09), transparent 55%), radial-gradient(ellipse 50% 40% at 0% 100%, rgba(99,102,241,0.07), transparent 50%)",
          }}
        />
        <Quote
          className="pointer-events-none absolute top-6 right-6 size-14 text-indigo-500/[0.07] sm:size-20"
          strokeWidth={1}
          aria-hidden
        />

        <div className="relative p-6 sm:p-10 md:p-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0A66C2]/20 bg-[#0A66C2]/[0.07] px-3 py-1 text-[10px] font-medium tracking-wide text-[#0A66C2] uppercase">
              <LinkedInIcon className="size-3" />
              Featured recommendation
            </span>
            {testimonial.date && (
              <span className="font-mono text-[11px] text-muted-foreground/60">{testimonial.date}</span>
            )}
          </div>

          <blockquote className="mt-8 max-w-3xl text-[clamp(1.2rem,2.5vw,1.75rem)] leading-[1.55] font-medium tracking-[-0.025em] text-foreground">
            &ldquo;{testimonial.content}&rdquo;
          </blockquote>

          {testimonial.relationship && (
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground/80">
              {testimonial.relationship}
            </p>
          )}

          <div className="mt-10 flex flex-col gap-5 border-t border-border/70 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <AuthorAvatar testimonial={testimonial} size="lg" />
              <div>
                <p className="text-lg font-semibold tracking-[-0.02em] text-foreground">
                  {testimonial.name}
                </p>
                {testimonial.role && (
                  <p className="mt-0.5 text-sm text-muted-foreground">{testimonial.role}</p>
                )}
                {testimonial.company && (
                  <p className="text-sm font-medium text-foreground/65">{testimonial.company}</p>
                )}
              </div>
            </div>
            {testimonial.linkedInUrl && (
              <a
                href={testimonial.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 self-start rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-all hover:border-[#0A66C2]/30 hover:bg-[#0A66C2]/5 hover:text-[#0A66C2] sm:self-auto"
              >
                View on LinkedIn
                <ArrowUpRight className="size-4" />
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </AnimatePresence>
  );
}

function MarqueeCard({
  testimonial,
  active,
  onSelect,
}: {
  testimonial: Testimonial;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "group h-full w-full rounded-2xl border p-5 text-left transition-all duration-300",
        active
          ? "border-[#0A66C2]/35 bg-[#0A66C2]/[0.04] shadow-md"
          : "border-border/80 bg-background hover:border-indigo-500/25 hover:shadow-sm"
      )}
      aria-pressed={active}
      aria-label={`Show recommendation from ${testimonial.name}`}
    >
      <div className="flex items-center gap-3">
        <AuthorAvatar testimonial={testimonial} size="sm" />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">{testimonial.name}</p>
          {(testimonial.role || testimonial.company) && (
            <p className="truncate text-[11px] text-muted-foreground">
              {[testimonial.role, testimonial.company].filter(Boolean).join(" · ")}
            </p>
          )}
        </div>
      </div>
      <p className="mt-4 line-clamp-3 text-[13px] leading-relaxed text-foreground/75">
        &ldquo;{testimonial.content}&rdquo;
      </p>
      {testimonial.date && (
        <p className="mt-4 font-mono text-[10px] text-muted-foreground/55">{testimonial.date}</p>
      )}
    </button>
  );
}

function TestimonialsMarquee({
  items,
  featuredId,
  onSelect,
}: {
  items: Testimonial[];
  featuredId: string;
  onSelect: (testimonial: Testimonial) => void;
}) {
  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");

  const autoScrollPlugin = useMemo(
    () =>
      reducedMotion || !isDesktop
        ? undefined
        : AutoScroll({
            speed: 0.8,
            startDelay: 800,
            direction: "forward",
            playOnInit: true,
            stopOnFocusIn: true,
            stopOnInteraction: true,
            stopOnMouseEnter: true,
          }),
    [reducedMotion, isDesktop]
  );

  if (items.length === 0) return null;

  return (
    <div className="relative mt-10 md:mt-12">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            More voices
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Tap any card to feature it above
          </p>
        </div>
        <span className="font-mono text-xs text-muted-foreground/50">{items.length} more</span>
      </div>

      <div className="relative overflow-hidden rounded-2xl">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-cream/50 to-transparent sm:w-14"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-cream/50 to-transparent sm:w-14"
          aria-hidden
        />

        <Carousel
          opts={{ align: "start", loop: true, dragFree: true }}
          plugins={autoScrollPlugin ? [autoScrollPlugin] : undefined}
          className="w-full"
        >
          <CarouselContent data-lenis-prevent className="-ml-4 scroll-pl-5">
            {items.map((t) => (
              <CarouselItem
                key={t.id}
                className="basis-[85%] pl-4 sm:basis-[48%] lg:basis-[32%]"
              >
                <MarqueeCard
                  testimonial={t}
                  active={t.id === featuredId}
                  onSelect={() => onSelect(t)}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </div>
  );
}

function LinkedInEmptyState({ recommendationsUrl }: { recommendationsUrl: string }) {
  return (
    <div className="mt-10 rounded-[1.75rem] border border-dashed border-border/80 bg-background/60 p-10 text-center md:mt-14 md:p-14">
      <LinkedInIcon className="mx-auto size-10 text-[#0A66C2]" />
      <p className="mt-6 text-lg font-medium text-foreground">Recommendations live on LinkedIn</p>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
        LinkedIn does not offer a public API for recommendations, so they are added here manually
        from your profile. Copy text from your recommendations page into{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">testimonials.json</code>.
      </p>
      <Link
        href={recommendationsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#0A66C2]/25 bg-[#0A66C2]/5 px-5 py-2.5 text-sm font-medium text-[#0A66C2] transition-colors hover:bg-[#0A66C2]/10"
      >
        Open LinkedIn recommendations
        <ArrowUpRight className="size-4" />
      </Link>
    </div>
  );
}

export function TestimonialsSection() {
  const testimonials = getTestimonials();
  const site = getSiteConfig();
  const linkedInBase = site.socials.linkedin.replace(/\/$/, "");
  const allRecommendationsUrl = `${linkedInBase}/details/recommendations/`;
  const hasTestimonials = testimonials.length > 0;

  const [featured, setFeatured] = useState<Testimonial | null>(
    hasTestimonials ? testimonials[0] : null
  );
  const rest = featured ? testimonials.filter((t) => t.id !== featured.id) : [];

  return (
    <section
      id="testimonials"
      className="relative scroll-mt-24 overflow-hidden border-y border-border bg-cream/50 py-20 md:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% -15%, rgba(10,102,194,0.08), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <ScrollReveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase sm:tracking-[0.4em]">
              Testimonials
            </p>
            <h2 className="mt-4 text-[clamp(2rem,4.5vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-foreground">
              What people{" "}
              <span className="bg-gradient-to-r from-[#0A66C2] via-indigo-600 to-violet-500 bg-clip-text text-transparent">
                say
              </span>
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
              {hasTestimonials
                ? `${testimonials.length} LinkedIn recommendation${testimonials.length === 1 ? "" : "s"} from colleagues and collaborators.`
                : "Recommendations from your LinkedIn profile, curated for this site."}
            </p>
          </div>

          <Link
            href={allRecommendationsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground shadow-sm transition-colors hover:border-[#0A66C2]/30 hover:text-[#0A66C2] lg:self-auto"
          >
            <LinkedInIcon className="size-4 text-[#0A66C2]" />
            View all on LinkedIn
            <ArrowUpRight className="size-3.5" />
          </Link>
        </ScrollReveal>

        {featured ? (
          <>
            <ScrollReveal delay={0.06} className="mt-10 md:mt-14">
              <FeaturedTestimonial testimonial={featured} />
            </ScrollReveal>

            {rest.length > 0 && (
              <TestimonialsMarquee
                items={rest}
                featuredId={featured.id}
                onSelect={setFeatured}
              />
            )}
          </>
        ) : (
          <LinkedInEmptyState recommendationsUrl={allRecommendationsUrl} />
        )}
      </div>
    </section>
  );
}
