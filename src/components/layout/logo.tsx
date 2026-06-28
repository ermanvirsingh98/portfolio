import { cn } from "@/lib/utils";

type LogoVariant = "light" | "dark";

export function LogoMark({
  variant = "dark",
  className,
}: {
  variant?: LogoVariant;
  className?: string;
}) {
  const id = variant === "light" ? "logo-grad-light" : "logo-grad-dark";

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("size-8 shrink-0", className)}
      aria-hidden
    >
      <defs>
        <linearGradient id="logo-grad-light" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#93C5FD" />
        </linearGradient>
        <linearGradient id="logo-grad-dark" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1a1a1a" />
          <stop offset="1" stopColor="#6366f1" />
        </linearGradient>
        <linearGradient id="logo-accent-light" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#6EE7B7" />
          <stop offset="1" stopColor="#93C5FD" />
        </linearGradient>
        <linearGradient id="logo-accent-dark" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#B8975A" />
          <stop offset="1" stopColor="#6366f1" />
        </linearGradient>
      </defs>

      <rect
        x="1.5"
        y="1.5"
        width="29"
        height="29"
        rx="8"
        stroke={`url(#${id})`}
        strokeWidth="1.5"
        fill={variant === "light" ? "rgba(255,255,255,0.06)" : "rgba(99,102,241,0.06)"}
      />

      <path
        d="M9 22V11.5L13 17l4-5.5V22M19 22V11.5L23 22"
        stroke={`url(#${id})`}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <circle
        cx="24.5"
        cy="24.5"
        r="2"
        fill={`url(#logo-accent-${variant})`}
      />
    </svg>
  );
}

export function Logo({
  name,
  variant = "dark",
  showWordmark = true,
  className,
}: {
  name: string;
  variant?: LogoVariant;
  showWordmark?: boolean;
  className?: string;
}) {
  const firstName = name.split(" ")[0].toLowerCase();

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark variant={variant} className="size-7 sm:size-8" />
      {showWordmark && (
        <span
          className={cn(
            "text-sm font-semibold tracking-tight sm:text-base",
            variant === "light" ? "text-white" : "text-foreground"
          )}
        >
          {firstName}
          <span className={variant === "light" ? "text-blue-300" : "text-gold"}>.</span>
        </span>
      )}
    </span>
  );
}
