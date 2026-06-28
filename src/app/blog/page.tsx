import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getBlogPosts } from "@/lib/content";
import { BadgeClassic } from "@/components/shared/ui-bits";

export default function BlogPage() {
  const posts = getBlogPosts();

  return (
    <div className="mx-auto max-w-3xl px-5 py-24 sm:px-8">
      <Link href="/" className="btn-outline mb-10 inline-flex text-sm">
        <ArrowLeft className="size-4" />
        Home
      </Link>
      <p className="eyebrow mb-3">Journal</p>
      <h1 className="font-heading text-5xl text-foreground">Essays & notes</h1>
      <p className="prose-muted mt-4">Thoughts on building software with care.</p>
      <div className="mt-14 space-y-8">
        {posts.map((post) => (
          <article key={post.slug} className="border-b border-border pb-8 last:border-0">
            <p className="text-xs text-muted-foreground">
              {new Date(post.date).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}{" "}
              · {post.readTime}
            </p>
            <Link href={`/blog/${post.slug}`}>
              <h2 className="font-heading mt-2 text-2xl transition-colors hover:text-gold">
                {post.title}
              </h2>
            </Link>
            <p className="prose-muted mt-2 text-sm">{post.excerpt}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <BadgeClassic key={tag} className="text-[11px]">
                  {tag}
                </BadgeClassic>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
