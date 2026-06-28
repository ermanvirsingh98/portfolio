"use client";

import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

const CATEGORY_GRADIENT: Record<Project["category"], string> = {
  web: "from-indigo-600/20 via-violet-500/10 to-blue-400/15",
  mobile: "from-violet-600/20 via-fuchsia-500/10 to-purple-400/15",
  oss: "from-emerald-600/15 via-teal-500/10 to-cyan-400/15",
  other: "from-amber-600/15 via-orange-500/10 to-yellow-400/10",
};

export function ProjectPreview({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  const [imgError, setImgError] = useState(false);
  const showImage = project.image && !imgError;
  const primaryTag = project.tags[0] ?? project.category;

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-gradient-to-br",
        CATEGORY_GRADIENT[project.category],
        featured ? "aspect-[16/10] sm:aspect-[2.4/1]" : "aspect-[16/10]"
      )}
    >
      {showImage ? (
        <Image
          src={project.image}
          alt=""
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          sizes={featured ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 50vw"}
          onError={() => setImgError(true)}
        />
      ) : (
        <>
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.35]"
            aria-hidden
            style={{
              backgroundImage:
                "linear-gradient(rgba(99,102,241,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.08) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6">
            <span className="rounded-full border border-indigo-500/20 bg-background/60 px-3 py-1 text-[11px] font-medium text-indigo-600 backdrop-blur-sm">
              {primaryTag}
            </span>
            <span className="text-[clamp(2.5rem,6vw,4rem)] font-semibold tracking-tighter text-indigo-500/15">
              {project.title.slice(0, 2).toUpperCase()}
            </span>
          </div>
        </>
      )}

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden
      />
    </div>
  );
}
