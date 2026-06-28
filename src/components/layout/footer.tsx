import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { ResumeDownloadLink } from "@/components/shared/resume-download-link";
import {
  GitHubIcon,
  LinkedInIcon,
  TwitterIcon,
} from "@/components/shared/social-icons";
import { NAV_ITEMS, getSiteConfig, showBlogInNav } from "@/lib/content";

const SOCIALS = [
  { key: "github" as const, Icon: GitHubIcon, label: "GitHub" },
  { key: "linkedin" as const, Icon: LinkedInIcon, label: "LinkedIn" },
  { key: "twitter" as const, Icon: TwitterIcon, label: "Twitter" },
] as const;

const QUICK_LINKS = [{ label: "Get in touch", href: "#contact" }] as const;

export function Footer() {
  const site = getSiteConfig();
  const year = new Date().getFullYear();
  const showBlog = showBlogInNav();

  return (
    <footer className="relative border-t border-white/[0.06] bg-[#050508] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_120%,rgba(99,102,241,0.08),transparent)]" />

      <div className="relative mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_auto] md:items-start md:gap-12">
          <div>
            <Logo name={site.name} variant="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/50">
              {site.tagline}
            </p>
            <p className="mt-2 text-sm text-white/35">
              {site.title} · {site.location}
            </p>
            {site.available && (
              <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-3 py-1 text-xs font-medium text-emerald-300/90">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400/70 opacity-40" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
                </span>
                Available for work
              </p>
            )}
          </div>

          <nav aria-label="Footer navigation">
            <p className="text-[11px] font-medium tracking-wide text-white/30 uppercase">
              Navigate
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-3 md:grid-cols-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-white/45 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              {showBlog && (
                <li>
                  <Link
                    href="/blog"
                    className="text-sm text-white/45 transition-colors hover:text-white"
                  >
                    Blog
                  </Link>
                </li>
              )}
            </ul>
          </nav>

          <div className="md:text-right">
            <p className="text-[11px] font-medium tracking-wide text-white/30 uppercase">
              Connect
            </p>
            <div className="mt-4 flex gap-2 md:justify-end">
              {SOCIALS.map(({ key, Icon, label }) => (
                <a
                  key={key}
                  href={site.socials[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-white/40 transition-all duration-300 hover:border-white/[0.15] hover:bg-white/[0.08] hover:text-white"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
            <ul className="mt-5 space-y-2">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1 text-sm text-white/45 transition-colors hover:text-white"
                  >
                    {link.label}
                    <ArrowUpRight className="size-3.5 opacity-40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-80" />
                  </a>
                </li>
              ))}
              <li>
                <ResumeDownloadLink className="group inline-flex items-center gap-1 text-sm text-white/45 transition-colors hover:text-white">
                  Download résumé
                  <ArrowUpRight className="size-3.5 opacity-40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-80" />
                </ResumeDownloadLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.06] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/30">
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="text-xs text-white/25">
            Built with Next.js · React · Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
