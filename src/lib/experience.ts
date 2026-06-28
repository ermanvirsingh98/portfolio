import type { Experience } from "./types";

export function isCurrentRole(end: string): boolean {
  return end.trim().toLowerCase() === "present";
}

export function getRoleDuration(start: string, end: string): string {
  const startDate = new Date(start);
  const endDate = isCurrentRole(end) ? new Date() : new Date(end);

  if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
    return "";
  }

  let months =
    (endDate.getFullYear() - startDate.getFullYear()) * 12 +
    (endDate.getMonth() - startDate.getMonth()) +
    1;

  if (months < 1) months = 1;

  const years = Math.floor(months / 12);
  const rem = months % 12;

  if (years > 0 && rem > 0) {
    return `${years} yr${years > 1 ? "s" : ""} ${rem} mo${rem > 1 ? "s" : ""}`;
  }
  if (years > 0) return `${years} yr${years > 1 ? "s" : ""}`;
  return `${rem} mo${rem > 1 ? "s" : ""}`;
}

export function formatExperienceDate(date: string): string {
  if (isCurrentRole(date)) return "Present";

  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;

  return parsed.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

export type ExperienceJob = Experience;
