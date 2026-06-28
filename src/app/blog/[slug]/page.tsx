import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getBlogPosts, getBlogPostBySlug } from "@/lib/content";
import { BadgeClassic } from "@/components/shared/ui-bits";

export function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-2xl px-5 py-24 sm:px-8">
      <Link href="/blog" className="btn-outline mb-10 inline-flex text-sm">
        <ArrowLeft className="size-4" />
        Journal
      </Link>
      <p className="text-sm text-gold">
        {new Date(post.date).toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
        })}{" "}
        · {post.readTime}
      </p>
      <h1 className="font-heading mt-4 text-4xl leading-tight md:text-5xl">
        {post.title}
      </h1>
      <div className="mt-4 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <BadgeClassic key={tag}>{tag}</BadgeClassic>
        ))}
      </div>
      <div className="prose prose-neutral mt-12 max-w-none border-t border-border pt-10">
        <p className="text-lg text-muted-foreground">{post.excerpt}</p>
        <p>Full article content goes here — connect MDX or a CMS when ready.</p>
      </div>
    </article>
  );
}
