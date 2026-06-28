"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { ProjectPreview } from "@/components/shared/project-preview";
import { getProjects } from "@/lib/content";
import { getProjectExternalUrl, getProjectLinkLabel } from "@/lib/projects";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "mobile", label: "Mobile" },
  { id: "oss", label: "Open Source" },
] as const;

type FilterId = (typeof FILTERS)[number]["id"];

const CATEGORY_LABEL: Record<Project["category"], string> = {
  web: "Web app",
  mobile: "Mobile",
  oss: "Open source",
  other: "Project",
};

function ProjectCard({
  project,
  index,
  featured = false,
}: {
  project: Project;
  index: number;
  featured?: boolean;
}) {
  const href = getProjectExternalUrl(project);
  const label = getProjectLinkLabel(project);

  const inner = (
    <>
      <ProjectPreview project={project} featured={featured} />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-3 p-4 sm:p-5">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full border border-border/80 bg-background/90 px-2.5 py-1 text-[10px] font-medium tracking-wide text-muted-foreground uppercase backdrop-blur-sm">
              {CATEGORY_LABEL[project.category]}
            </span>
            {featured && (
              <span className="rounded-full border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-1 text-[10px] font-medium tracking-wide text-indigo-600 uppercase backdrop-blur-sm">
                Featured
              </span>
            )}
          </div>
          <span className="font-mono text-xs text-indigo-500/45">{String(index).padStart(2, "0")}</span>
      </div>

      {href && (
        <span className="absolute bottom-4 right-4 z-10 flex size-10 items-center justify-center rounded-full border border-border bg-background/95 text-foreground shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:scale-105 group-hover:border-indigo-500/30 group-hover:bg-indigo-600 group-hover:text-white">
          <ArrowUpRight className="size-4" />
        </span>
      )}

      <div className={cn("flex flex-1 flex-col", featured ? "p-6 sm:p-8" : "p-5 sm:p-6")}>
        <div className="flex min-w-0 items-start justify-between gap-4">
          <h3
            className={cn(
              "min-w-0 font-semibold tracking-tight text-foreground transition-colors group-hover:text-indigo-600",
              featured ? "line-clamp-2 text-xl sm:text-2xl md:text-3xl" : "text-lg md:text-xl"
            )}
          >
            {project.title}
          </h3>
          <span className="shrink-0 pt-1 text-xs font-medium text-muted-foreground">{project.year}</span>
        </div>

        <p
          className={cn(
            "mt-3 leading-relaxed text-muted-foreground",
            featured ? "line-clamp-2 text-base" : "line-clamp-2 text-sm"
          )}
        >
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.slice(0, featured ? 5 : 4).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border bg-card px-3 py-1 text-[11px] text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        {href && (
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600/80 transition-colors group-hover:text-indigo-600">
            {label}
            <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        )}
      </div>
    </>
  );

  const shellClass = cn(
    "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-background transition-all duration-300",
    "hover:-translate-y-1 hover:border-indigo-500/25 hover:shadow-[0_16px_48px_oklch(0.45_0.12_270/10%)]",
    featured && "md:col-span-2"
  );

  if (!href) {
    return <article className={shellClass}>{inner}</article>;
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={shellClass}>
      {inner}
    </a>
  );
}

export function ProjectsSection() {
  const projects = getProjects();
  const [filter, setFilter] = useState<FilterId>("all");

  const displayed = useMemo(() => {
    let list = [...projects];
    if (filter !== "all") list = list.filter((p) => p.category === filter);
    list.sort((a, b) => {
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return b.year - a.year;
    });
    return list;
  }, [projects, filter]);

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 overflow-hidden border-y border-border bg-cream/50 py-20 md:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 55% 40% at 100% 0%, rgba(99,102,241,0.06), transparent 50%), radial-gradient(ellipse 40% 30% at 0% 100%, rgba(147,197,253,0.07), transparent 45%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <ScrollReveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase sm:tracking-[0.4em]">
              Portfolio
            </p>
            <h2 className="mt-4 text-[clamp(2rem,4.5vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-foreground">
              Selected{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-500 bg-clip-text text-transparent">
                work
              </span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground lg:text-right">
            Live products and shipped projects — open any site directly.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.06} className="mt-10 flex justify-center lg:mt-12">
          <div
            className="inline-flex flex-wrap justify-center gap-1 rounded-full border border-border bg-background/80 p-1 shadow-sm backdrop-blur-sm"
            role="tablist"
            aria-label="Project categories"
          >
            {FILTERS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={filter === id}
                onClick={() => setFilter(id)}
                className={cn(
                  "relative min-h-11 rounded-full px-4 py-2.5 text-sm transition-colors duration-200",
                  filter === id ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {filter === id && (
                  <motion.span
                    layoutId="project-filter-bg"
                    className="absolute inset-0 rounded-full bg-foreground shadow-sm"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span
                  className={cn(
                    "relative z-10 font-medium",
                    filter === id && "text-background"
                  )}
                >
                  {label}
                </span>
              </button>
            ))}
          </div>
        </ScrollReveal>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:gap-6">
          {displayed.map((project, i) => (
            <ScrollReveal
              key={project.id}
              delay={0.05 + i * 0.04}
              className={cn(project.featured && "sm:col-span-2")}
            >
              <li>
                <ProjectCard
                  project={project}
                  index={i + 1}
                  featured={project.featured}
                />
              </li>
            </ScrollReveal>
          ))}
        </ul>

        {displayed.length === 0 && (
          <p className="mt-12 text-center text-sm text-muted-foreground">
            No projects in this category yet.
          </p>
        )}
      </div>
    </section>
  );
}
