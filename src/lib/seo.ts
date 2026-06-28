import type { Metadata } from "next";
import { getSiteConfig } from "@/lib/content";

export function getSiteUrl(): string {
  const site = getSiteConfig();
  return (site.url ?? "https://manvir.dev").replace(/\/$/, "");
}

export function absoluteUrl(path = ""): string {
  const base = getSiteUrl();
  if (!path) return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildSiteMetadata(): Metadata {
  const site = getSiteConfig();
  const url = getSiteUrl();
  const ogImage = absoluteUrl("/og-image.svg");

  return {
    metadataBase: new URL(url),
    title: { default: `${site.name} | ${site.title}`, template: `%s | ${site.name}` },
    description: site.tagline,
    keywords: [
      site.name,
      site.title,
      "Full Stack Developer",
      "React",
      "Next.js",
      "TypeScript",
      "Web Developer",
      site.location,
    ],
    authors: [{ name: site.name, url }],
    creator: site.name,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: site.name,
      title: `${site.name} | ${site.title}`,
      description: site.tagline,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${site.name} — ${site.title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${site.name} | ${site.title}`,
      description: site.tagline,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
    icons: {
      icon: "/logo.svg",
      apple: "/logo.svg",
    },
    manifest: "/manifest.webmanifest",
  };
}

export function buildPersonJsonLd() {
  const site = getSiteConfig();
  const url = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.title,
    description: site.tagline,
    email: site.email,
    url,
    image: absoluteUrl("/logo.svg"),
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location,
    },
    sameAs: [site.socials.github, site.socials.linkedin, site.socials.twitter].filter(Boolean),
  };
}

export function buildWebSiteJsonLd() {
  const site = getSiteConfig();
  const url = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${site.name} Portfolio`,
    url,
    description: site.tagline,
    author: { "@type": "Person", name: site.name },
  };
}
