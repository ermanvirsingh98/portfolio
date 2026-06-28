import type { IconType } from "react-icons";
import {
  SiContentful,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiSass,
  SiShadcnui,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

export const HERO_STACK: { Icon: IconType; label: string; color: string }[] = [
  { Icon: SiJavascript, label: "JavaScript", color: "#F7DF1E" },
  { Icon: SiTypescript, label: "TypeScript", color: "#3178C6" },
  { Icon: SiReact, label: "React.js", color: "#61DAFB" },
  { Icon: SiNextdotjs, label: "Next.js", color: "#FFFFFF" },
  { Icon: SiContentful, label: "Contentful", color: "#FAE501" },
  { Icon: SiTailwindcss, label: "Tailwind CSS", color: "#38BDF8" },
  { Icon: SiShadcnui, label: "Shadcn UI", color: "#FAFAFA" },
  { Icon: SiSass, label: "SCSS", color: "#CD6799" },
  { Icon: SiNodedotjs, label: "Node.js", color: "#339933" },
];
