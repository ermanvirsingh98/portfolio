import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import { getSiteConfig } from "@/lib/content";

export default function NotFound() {
  const site = getSiteConfig();

  return (
    <section className="relative flex min-h-[70vh] flex-col items-center justify-center bg-[#07070f] px-5 py-24 text-center text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(100,130,255,0.12),transparent)]" />
      <div className="relative max-w-md">
        <p className="font-mono text-sm text-blue-300/60">404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-4 text-base leading-relaxed text-white/45">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="ag-btn-glow inline-flex items-center gap-2"
          >
            <Home className="size-4" />
            Back home
          </Link>
          <Link href="/#contact" className="ag-btn-ghost inline-flex items-center gap-2">
            <ArrowLeft className="size-4" />
            Contact {site.name.split(" ")[0]}
          </Link>
        </div>
      </div>
    </section>
  );
}
