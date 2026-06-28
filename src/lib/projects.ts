import type { Project } from "./types";

export function getProjectExternalUrl(project: Project): string | undefined {
  return project.liveUrl ?? project.repoUrl;
}

export function getProjectLinkLabel(project: Project): string {
  if (project.liveUrl) return "Visit website";
  if (project.repoUrl) return "View on GitHub";
  return "";
}
