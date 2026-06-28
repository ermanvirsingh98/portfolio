import { cn } from "@/lib/utils";

export function BadgeClassic({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center border border-border bg-background px-3 py-1 text-xs text-muted-foreground",
        className
      )}
    >
      {children}
    </span>
  );
}
