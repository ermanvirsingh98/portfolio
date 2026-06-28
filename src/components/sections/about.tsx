"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { ResumeDownloadLink } from "@/components/shared/resume-download-link";
import { CredentialsPanel } from "@/components/sections/credentials-panel";
import { getAbout, getSiteConfig } from "@/lib/content";

export function AboutSection() {
  const site = getSiteConfig();
  const content = getAbout();

  return (
    <section id="about" className="relative scroll-mt-24 overflow-hidden bg-background">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20 lg:items-start">
          <div>
            <ScrollReveal>
              <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase sm:tracking-[0.4em]">
                {content.eyebrow}
              </p>
              <h2 className="mt-4 text-[clamp(2rem,4.5vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-foreground">
                {content.headline}{" "}
                <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-500 bg-clip-text text-transparent">
                  {content.headlineAccent}
                </span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.06} className="mt-8">
              <p className="max-w-md text-base leading-relaxed text-muted-foreground">
                {content.intro}
              </p>
            </ScrollReveal>

            <CredentialsPanel />
          </div>

          <div>
            <ScrollReveal delay={0.08}>
              <p className="text-[clamp(1.25rem,2.8vw,1.65rem)] font-medium leading-snug tracking-[-0.02em] text-foreground">
                {content.lead}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.12}>
              <div className="mt-8 space-y-5 border-l-2 border-indigo-500/25 pl-6">
                {content.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="max-w-lg text-base leading-relaxed text-muted-foreground"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-4">
              {site.resumeUrl && (
                <ResumeDownloadLink
                  className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
                >
                  Download resume
                  <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </ResumeDownloadLink>
              )}
              <Link
                href="#contact"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-indigo-600"
              >
                Get in touch →
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </div>

      <div className="border-y border-border bg-cream/60 py-5">
        <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex w-max animate-marquee gap-4 px-4">
            {[...content.pillars, ...content.pillars].map((pillar, i) => (
              <div
                key={`${pillar.label}-${i}`}
                className="flex shrink-0 items-center gap-3 rounded-full border border-border bg-background px-5 py-2.5 shadow-sm"
              >
                <span className="size-1.5 rounded-full bg-indigo-500" aria-hidden />
                <span className="text-sm font-medium text-foreground">{pillar.label}</span>
                <span className="text-sm text-muted-foreground">·</span>
                <span className="text-sm text-muted-foreground">{pillar.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
