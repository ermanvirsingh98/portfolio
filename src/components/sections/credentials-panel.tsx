"use client";

import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { getCredentials } from "@/lib/content";
import { cn } from "@/lib/utils";

export function CredentialsPanel() {
  const { degrees, courses } = getCredentials();

  if (degrees.length === 0 && courses.length === 0) return null;

  return (
    <ScrollReveal delay={0.1} className="mt-10 max-w-md">
      <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
        Education &amp; learning
      </p>

      {degrees.length > 0 && (
        <ul className="mt-4 space-y-4 border-l border-indigo-500/20 pl-4">
          {degrees.map((degree) => (
            <li key={degree.id} className="relative pl-1">
              <span
                className="absolute -left-[21px] top-1.5 size-2 rounded-full border-2 border-background bg-indigo-500"
                aria-hidden
              />
              {degree.url ? (
                <a
                  href={degree.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <p className="text-sm font-medium text-foreground transition-colors group-hover:text-indigo-600">
                    {degree.title}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {degree.institution}
                    <span className="text-muted-foreground/50"> · </span>
                    {degree.period}
                  </p>
                </a>
              ) : (
                <>
                  <p className="text-sm font-medium text-foreground">{degree.title}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {degree.institution}
                    <span className="text-muted-foreground/50"> · </span>
                    {degree.period}
                  </p>
                </>
              )}
            </li>
          ))}
        </ul>
      )}

      {courses.length > 0 && (
        <div className={cn("flex flex-wrap gap-2", degrees.length > 0 && "mt-5")}>
          {courses.map((course) => {
            const pillClass =
              "rounded-full border border-border bg-background px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-indigo-500/30 hover:text-indigo-600";

            if (course.url) {
              return (
                <a
                  key={course.id}
                  href={course.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={pillClass}
                  title={`${course.platform} · ${course.year}`}
                >
                  {course.title}
                </a>
              );
            }

            return (
              <span key={course.id} className={pillClass} title={`${course.platform} · ${course.year}`}>
                {course.title}
              </span>
            );
          })}
        </div>
      )}
    </ScrollReveal>
  );
}
