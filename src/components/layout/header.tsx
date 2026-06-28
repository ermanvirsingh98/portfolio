"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetFooter, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "@/components/layout/logo";
import { NAV_ITEMS, getSiteConfig } from "@/lib/content";
import { useActiveSection } from "@/hooks/use-active-section";
import { useLenis } from "@/hooks/use-lenis";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

const SCROLL_RANGE = 140;

function NavLinks({
  activeSection,
  variant,
  className,
}: {
  activeSection: string;
  variant: "light" | "dark";
  className?: string;
}) {
  const light = variant === "light";

  return (
    <div className={cn("flex items-center gap-4 lg:gap-10", className)}>
      {NAV_ITEMS.map((item) => {
        const id = item.href.replace("#", "");
        const active = activeSection === id;
        return (
          <a
            key={item.href}
            href={item.href}
            className={cn(
              "text-sm transition-colors duration-200",
              light
                ? active
                  ? "text-white"
                  : "text-white/45 hover:text-white/80"
                : active
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
            )}
          >
            {item.label}
          </a>
        );
      })}
    </div>
  );
}

export function Header() {
  const site = getSiteConfig();
  const lenis = useLenis();
  const reducedMotion = useReducedMotion();
  const activeSection = useActiveSection(NAV_ITEMS.map((i) => i.href.replace("#", "")));
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const scrollY = useMotionValue(0);
  const rawProgress = useTransform(scrollY, [0, SCROLL_RANGE], [0, 1]);
  const progress = useSpring(rawProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.35,
  });

  const shellRadius = useTransform(progress, (p) => `${p * 16}px`);
  const shellTop = useTransform(progress, (p) => `${p * 12}px`);
  const shellPadX = useTransform(progress, (p) => `${12 + p * 8}px`);
  const shellBg = useTransform(
    progress,
    (p) => `oklch(0.97 0.008 85 / ${Math.min(p * 0.92, 0.92)})`
  );
  const shellBlur = useTransform(progress, (p) => `blur(${p * 18}px)`);
  const shellShadow = useTransform(progress, (p) =>
    p < 0.08
      ? "none"
      : `0 10px 40px oklch(0.2 0.02 60 / ${Math.min(p * 0.1, 0.1)})`
  );
  const shellBorder = useTransform(
    progress,
    (p) => `oklch(0.2 0.02 60 / ${Math.min(p * 0.1, 0.1)})`
  );

  const heroOpacity = useTransform(progress, (p) => 1 - p);
  const solidOpacity = progress;
  const heroPointer = useTransform(progress, (p) => (p < 0.5 ? "auto" : "none"));
  const solidPointer = useTransform(progress, (p) => (p >= 0.5 ? "auto" : "none"));

  useEffect(() => {
    const update = () => {
      const y = lenis?.scroll ?? window.scrollY;
      scrollY.set(y);
      setScrolled(y > 48);
    };

    update();

    if (lenis) {
      lenis.on("scroll", update);
      return () => lenis.off("scroll", update);
    }

    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [lenis, scrollY]);

  const onHero = reducedMotion ? !scrolled : false;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 overflow-x-clip">
      <motion.div
        className="pointer-events-auto mx-auto max-w-6xl"
        style={
          reducedMotion
            ? undefined
            : {
                marginTop: shellTop,
                paddingLeft: shellPadX,
                paddingRight: shellPadX,
              }
        }
      >
        <motion.div
          className={cn(
            "flex h-16 items-center justify-between px-5 sm:px-8",
            reducedMotion &&
              (scrolled
                ? "border-b border-border bg-background/90 backdrop-blur-sm"
                : "bg-transparent")
          )}
          style={
            reducedMotion
              ? undefined
              : {
                  borderRadius: shellRadius,
                  backgroundColor: shellBg,
                  backdropFilter: shellBlur,
                  WebkitBackdropFilter: shellBlur,
                  boxShadow: shellShadow,
                  borderWidth: 1,
                  borderStyle: "solid",
                  borderColor: shellBorder,
                }
          }
        >
          <Link href="/" className="relative inline-flex transition-opacity hover:opacity-80">
            {reducedMotion ? (
              <Logo name={site.name} variant={onHero ? "light" : "dark"} />
            ) : (
              <>
                <motion.span
                  className="absolute inset-0 inline-flex"
                  style={{ opacity: heroOpacity, pointerEvents: heroPointer }}
                  aria-hidden
                >
                  <Logo name={site.name} variant="light" />
                </motion.span>
                <motion.span
                  className="inline-flex"
                  style={{ opacity: solidOpacity, pointerEvents: solidPointer }}
                >
                  <Logo name={site.name} variant="dark" />
                </motion.span>
              </>
            )}
          </Link>

          <nav className="relative hidden lg:block">
            {reducedMotion ? (
              <NavLinks activeSection={activeSection} variant={onHero ? "light" : "dark"} />
            ) : (
              <>
                <motion.div
                  className="absolute inset-0 flex items-center"
                  style={{ opacity: heroOpacity, pointerEvents: heroPointer }}
                  aria-hidden
                >
                  <NavLinks activeSection={activeSection} variant="light" />
                </motion.div>
                <motion.div style={{ opacity: solidOpacity, pointerEvents: solidPointer }}>
                  <NavLinks activeSection={activeSection} variant="dark" />
                </motion.div>
              </>
            )}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="#contact"
              className={cn(
                "relative hidden overflow-hidden rounded-full !px-5 !py-2 !text-xs sm:inline-flex",
                reducedMotion && (onHero ? "ag-btn-glow" : "btn-primary")
              )}
            >
              {reducedMotion ? (
                "Contact"
              ) : (
                <>
                  <motion.span
                    className="ag-btn-glow absolute inset-0 inline-flex items-center justify-center"
                    style={{ opacity: heroOpacity, pointerEvents: heroPointer }}
                    aria-hidden
                  >
                    Contact
                  </motion.span>
                  <motion.span
                    className="btn-primary absolute inset-0 inline-flex items-center justify-center"
                    style={{ opacity: solidOpacity, pointerEvents: solidPointer }}
                  >
                    Contact
                  </motion.span>
                  <span className="invisible">Contact</span>
                </>
              )}
            </Link>

            <div className="lg:hidden">
              <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger
                  render={
                    <Button
                      variant="ghost"
                      size="icon"
                      className={cn(
                        "size-11 min-h-11 min-w-11",
                        reducedMotion && onHero && "text-white hover:bg-white/10",
                        !reducedMotion && "relative"
                      )}
                    />
                  }
                >
                  {!reducedMotion ? (
                    <>
                      <motion.span
                        className="absolute inset-0 flex items-center justify-center text-white"
                        style={{ opacity: heroOpacity, pointerEvents: heroPointer }}
                        aria-hidden
                      >
                        <Menu className="size-5" />
                      </motion.span>
                      <motion.span
                        className="absolute inset-0 flex items-center justify-center"
                        style={{ opacity: solidOpacity, pointerEvents: solidPointer }}
                      >
                        <Menu className="size-5" />
                      </motion.span>
                    </>
                  ) : (
                    <Menu className="size-5" />
                  )}
                </SheetTrigger>
                <SheetContent
                  side="right"
                  showCloseButton
                  className="flex w-[min(100vw,20rem)] flex-col gap-0 border-border bg-background p-0 sm:max-w-xs"
                >
                  <div className="border-b border-border px-6 pb-5 pt-7">
                    <Logo name={site.name} variant="dark" />
                    <p className="mt-2 text-sm text-muted-foreground">{site.title}</p>
                    {site.location && (
                      <p className="mt-1 text-xs text-muted-foreground/70">{site.location}</p>
                    )}
                  </div>

                  <nav
                    className="flex-1 overflow-y-auto px-4 py-5"
                    aria-label="Mobile navigation"
                  >
                    <ul className="space-y-1">
                      {NAV_ITEMS.map((item) => {
                        const id = item.href.replace("#", "");
                        const active = activeSection === id;
                        return (
                          <li key={item.href}>
                            <a
                              href={item.href}
                              onClick={() => setOpen(false)}
                              className={cn(
                                "flex min-h-12 items-center rounded-xl px-4 text-[15px] font-medium transition-colors",
                                active
                                  ? "bg-indigo-500/10 text-indigo-600"
                                  : "text-foreground/75 hover:bg-muted hover:text-foreground"
                              )}
                            >
                              {item.label}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </nav>

                  <SheetFooter className="mt-auto border-t border-border bg-muted/30 p-4">
                    <a
                      href="#contact"
                      onClick={() => setOpen(false)}
                      className="btn-primary flex min-h-12 w-full items-center justify-center text-sm"
                    >
                      Get in touch
                    </a>
                  </SheetFooter>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </header>
  );
}
