import type { IconType } from "react-icons";
import { FaAws } from "react-icons/fa6";
import { IoLogoAmplify } from "react-icons/io5";
import { TbSql } from "react-icons/tb";
import {
  SiContentful,
  SiDocker,
  SiDotnet,
  SiFramer,
  SiGithubactions,
  SiGraphql,
  SiJavascript,
  SiNetlify,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiRedux,
  SiSass,
  SiShadcnui,
  SiStorybook,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";

export type SkillIconKey =
  | "javascript"
  | "react"
  | "nextjs"
  | "typescript"
  | "tailwind"
  | "shadcn"
  | "framer"
  | "redux"
  | "scss"
  | "storybook"
  | "nodejs"
  | "contentful"
  | "graphql"
  | "sql"
  | "postgresql"
  | "dotnet"
  | "docker"
  | "aws"
  | "netlify"
  | "cicd"
  | "vercel"
  | "amplify";

const SKILL_ICONS: Record<SkillIconKey, { Icon: IconType; color: string }> = {
  javascript: { Icon: SiJavascript, color: "#F7DF1E" },
  react: { Icon: SiReact, color: "#61DAFB" },
  nextjs: { Icon: SiNextdotjs, color: "#FFFFFF" },
  typescript: { Icon: SiTypescript, color: "#3178C6" },
  tailwind: { Icon: SiTailwindcss, color: "#38BDF8" },
  shadcn: { Icon: SiShadcnui, color: "#FAFAFA" },
  framer: { Icon: SiFramer, color: "#0055FF" },
  redux: { Icon: SiRedux, color: "#764ABC" },
  scss: { Icon: SiSass, color: "#CD6799" },
  storybook: { Icon: SiStorybook, color: "#FF4785" },
  nodejs: { Icon: SiNodedotjs, color: "#339933" },
  contentful: { Icon: SiContentful, color: "#FAE501" },
  graphql: { Icon: SiGraphql, color: "#E10098" },
  sql: { Icon: TbSql, color: "#00758F" },
  postgresql: { Icon: SiPostgresql, color: "#4169E1" },
  dotnet: { Icon: SiDotnet, color: "#512BD4" },
  docker: { Icon: SiDocker, color: "#2496ED" },
  aws: { Icon: FaAws, color: "#FF9900" },
  netlify: { Icon: SiNetlify, color: "#00C7B7" },
  cicd: { Icon: SiGithubactions, color: "#2088FF" },
  vercel: { Icon: SiVercel, color: "#FFFFFF" },
  amplify: { Icon: IoLogoAmplify, color: "#FF9900" },
};

export function getSkillIcon(key: string) {
  return SKILL_ICONS[key as SkillIconKey] ?? null;
}
