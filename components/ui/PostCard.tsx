import Image from "next/image";
import Link from "next/link";
import CategoryBadge from "./CategoryBadge";
import { cn, postHref } from "@/lib/utils";
import type { Post } from "@/types";
import { ArrowUpRight } from "lucide-react";

type CardVariant = "grid" | "list" | "compact" | "hero-sub";

interface PostCardProps {
  post: Post;
  variant?: CardVariant;
  actionLabel?: string;
  className?: string;
}

export default function PostCard({
  post,
  variant = "grid",
  actionLabel = "Read More",
  className,
}: PostCardProps) {
  const href = postHref(post.category, post.slug);

  if (variant === "list") {
    return (
      <article className={cn("flex gap-4 group", className)}>
        <Link href={href} className="shrink-0 w-36 h-28 relative overflow-hidden rounded-sm">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="144px"
          />
        </Link>
        <div className="flex flex-col justify-center gap-1.5">
          <div className="flex items-center gap-2">
            <CategoryBadge category={post.category} />
            <span className="text-xs text-ink-light font-sans uppercase tracking-wider">
              {post.publishedAt}
            </span>
          </div>
          <Link href={href}>
            <h3 className="font-serif font-bold text-base text-ink leading-snug hover:text-gold transition-colors">
              {post.title}
            </h3>
          </Link>
          <p className="text-xs text-ink-light line-clamp-2 font-sans leading-relaxed">
            {post.excerpt}
          </p>
          <p className="text-xs text-ink-light font-sans">
            by{" "}
            <span className="font-semibold uppercase tracking-wide text-ink">
              {post.author.name}
            </span>
          </p>
        </div>
      </article>
    );
  }

  if (variant === "compact") {
    return (
      <article className={cn("group", className)}>
        <Link href={href} className="block relative w-full aspect-[4/3] overflow-hidden rounded-sm mb-3">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute bottom-2 left-2">
            <CategoryBadge category={post.category} />
          </div>
        </Link>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-ink-light font-sans uppercase tracking-wider">
              {post.publishedAt}
            </span>
          </div>
          <Link href={href}>
            <h3 className="font-serif font-bold text-lg text-ink leading-snug hover:text-gold transition-colors">
              {post.title}
            </h3>
          </Link>
          <p className="text-xs text-ink-light font-sans leading-relaxed line-clamp-3">
            {post.excerpt}
          </p>
          <p className="text-xs text-ink-light font-sans pt-1">
            by{" "}
            <span className="font-semibold uppercase tracking-wide text-ink">
              {post.author.name}
            </span>
          </p>
        </div>
      </article>
    );
  }

  // Default: grid card with Read More button
  return (
    <article className={cn("flex flex-col group", className)}>
      <Link
        href={href}
        className="block relative w-full aspect-[4/3] overflow-hidden rounded-sm mb-4"
      >
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </Link>

      <div className="flex flex-col flex-1 gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <CategoryBadge category={post.category} />
          <span className="text-[11px] text-ink-light font-sans uppercase tracking-wider">
            {post.publishedAt}
          </span>
        </div>

        <Link href={href}>
          <h3 className="font-serif font-bold text-xl text-ink leading-snug hover:text-gold transition-colors">
            {post.title}
          </h3>
        </Link>

        <p className="text-sm text-ink-light font-sans leading-relaxed line-clamp-4 flex-1">
          {post.excerpt}
        </p>

        <p className="text-xs text-ink-light font-sans">
          by{" "}
          <span className="font-semibold uppercase tracking-wide text-ink">
            {post.author.name}
          </span>
        </p>

        <Link
          href={href}
          className="mt-2 inline-flex items-center gap-1.5 border border-ink text-xs font-sans font-semibold uppercase tracking-widest px-4 py-2 self-start hover:bg-ink hover:text-cream transition-colors duration-200"
        >
          {actionLabel} <ArrowUpRight size={12} />
        </Link>
      </div>
    </article>
  );
}
