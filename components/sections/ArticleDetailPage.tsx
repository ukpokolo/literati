import Image from "next/image";
import Link from "next/link";
import { Eye, Heart, MessageCircle, Link2, ArrowUpRight } from "lucide-react";
import CategoryBadge from "@/components/ui/CategoryBadge";
import BackLink from "@/components/ui/BackLink";
import NewsletterForm from "@/components/ui/NewsletterForm";
import PostCard from "@/components/ui/PostCard";
import CityScapeDecoration from "@/components/ui/CityScapeDecoration";
import { formatNumber, categoryHref } from "@/lib/utils";
import type { Post, Comment } from "@/types";
import { SAMPLE_COMMENTS } from "@/lib/data";

interface ArticleDetailPageProps {
  post: Post;
  relatedPosts: Post[];
  relatedLabel: string;
  backHref: string;
  backLabel: string;
}

function CommentItem({ comment }: { comment: Comment }) {
  return (
    <div className="flex gap-3 py-4 border-b border-border">
      <div className="w-9 h-9 rounded-full overflow-hidden shrink-0 bg-cream-dark">
        {comment.avatar ? (
          <Image src={comment.avatar} alt={comment.author} width={36} height={36} className="object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs font-serif font-bold text-ink-muted">
            {comment.author[0]}
          </div>
        )}
      </div>
      <div className="flex-1 space-y-1">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="text-sm font-sans font-semibold text-ink">{comment.author}</span>
          <span className="text-xs font-sans text-ink-light">{comment.createdAt}</span>
        </div>
        <p className="text-sm font-sans text-ink-muted leading-relaxed">{comment.content}</p>
        <div className="flex items-center gap-4 pt-1">
          <button className="flex items-center gap-1 text-xs font-sans text-ink-light hover:text-gold transition-colors" aria-label="Like comment">
            <Heart size={12} /> {comment.likes}
          </button>
          <button className="text-xs font-sans text-ink-light hover:text-gold transition-colors">
            Report
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ArticleDetailPage({
  post,
  relatedPosts,
  relatedLabel,
  backHref,
  backLabel,
}: ArticleDetailPageProps) {
  return (
    <main>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <BackLink href={backHref} label={backLabel} />

        {/* Article header */}
        <article className="max-w-3xl mx-auto mt-10" aria-labelledby="article-title">
          <div className="flex items-center gap-2 mb-3">
            <CategoryBadge category={post.category} />
            <span className="text-xs font-sans text-ink-light uppercase tracking-wider">
              {post.author.name}
            </span>
            <span aria-hidden className="text-gold">✳</span>
            <span className="text-xs font-sans text-ink-light uppercase tracking-wider">
              {post.publishedAt}
            </span>
          </div>

          {/* Cover image */}
          <div className="relative w-full aspect-[16/7] overflow-hidden rounded-sm mb-8">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>

          {/* Title */}
          <h1
            id="article-title"
            className="font-serif font-black text-4xl md:text-5xl text-ink leading-tight mb-4"
          >
            <span aria-hidden className="text-gold mr-2">✳</span>
            {post.title}
          </h1>

          {/* Stats */}
          <div className="flex items-center gap-5 text-xs font-sans text-ink-light mb-8 border-b border-border pb-6">
            {post.views && (
              <span className="flex items-center gap-1">
                <Eye size={13} /> {formatNumber(post.views)} views
              </span>
            )}
            {post.likes && (
              <span className="flex items-center gap-1">
                <Heart size={13} /> {formatNumber(post.likes)} likes
              </span>
            )}
            {post.commentsCount && (
              <span className="flex items-center gap-1">
                <MessageCircle size={13} /> {formatNumber(post.commentsCount)} comments
              </span>
            )}
          </div>

          {/* Body */}
          <div className="prose-literati space-y-5">
            {(post.content ?? post.excerpt).split("\n\n").map((para, i) => (
              <p key={i} className="text-ink-muted font-sans text-[1.0625rem] leading-[1.85]">
                {para}
              </p>
            ))}
          </div>

          {/* Share */}
          <div className="flex items-center gap-3 mt-10 pt-8 border-t border-border flex-wrap">
            <span className="text-xs font-sans font-semibold uppercase tracking-widest text-ink-muted">
              Share this article:
            </span>
            {[
              { label: "Share on Facebook", href: "#", path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" },
              { label: "Share on Twitter", href: "#", path: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" },
              { label: "Share on LinkedIn", href: "#", path: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" },
              { label: "Copy link", href: "#", path: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71 M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" },
            ].map(({ label, href, path }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-8 h-8 border border-border flex items-center justify-center text-ink-muted hover:text-gold hover:border-gold transition-colors"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d={path} />
                </svg>
              </a>
            ))}
          </div>

          {/* Author bio */}
          {post.author.bio && (
            <div className="mt-10 flex gap-4 border-t border-border pt-8">
              <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 bg-cream-dark">
                {post.author.avatar && (
                  <Image
                    src={post.author.avatar}
                    alt={post.author.name}
                    width={48}
                    height={48}
                    className="object-cover"
                  />
                )}
              </div>
              <div>
                <p className="text-xs font-sans font-bold uppercase tracking-widest text-ink-light mb-1">
                  About {post.author.name}
                </p>
                <p className="text-sm font-sans text-ink-muted leading-relaxed">
                  {post.author.bio}
                </p>
              </div>
            </div>
          )}
        </article>

        {/* Comments + Newsletter sidebar */}
        <div className="max-w-3xl mx-auto mt-12 grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Comments */}
          <section className="lg:col-span-3" aria-labelledby="comments-heading">
            <div className="flex items-center justify-between mb-4">
              <h2 id="comments-heading" className="text-sm font-sans font-bold uppercase tracking-widest text-ink">
                {post.commentsCount ? formatNumber(post.commentsCount) : 0} comments
              </h2>
              <div className="flex gap-3 text-xs font-sans">
                <span className="font-bold text-ink uppercase tracking-wider">Sort By</span>
                <button className="font-bold text-gold uppercase tracking-wider">Newest</button>
                <button className="text-ink-muted uppercase tracking-wider hover:text-gold">Popular</button>
              </div>
            </div>
            <div className="space-y-0">
              {SAMPLE_COMMENTS.map((c) => (
                <CommentItem key={c.id} comment={c} />
              ))}
            </div>
          </section>

          {/* Newsletter sidebar */}
          <aside className="lg:col-span-2 space-y-4" aria-label="Newsletter signup">
            <h3 className="font-serif font-black text-xl text-ink leading-snug">
              <span aria-hidden className="text-gold">✳</span>{" "}
              SUBSCRIBE TO{" "}
              <span className="text-gold">OUR NEWSLETTER</span>
            </h3>
            <p className="text-sm font-sans text-ink-muted leading-relaxed">
              Stay informed and inspired. Subscribe to our newsletter for the latest updates,
              stories, and insights delivered straight to your inbox.
            </p>
            <NewsletterForm variant="light" />
          </aside>
        </div>

        {/* Related posts */}
        <section className="mt-16" aria-labelledby="related-heading">
          <div className="flex items-center justify-between mb-8">
            <h2
              id="related-heading"
              className="font-serif font-black text-2xl text-ink flex items-center gap-2"
            >
              <span aria-hidden className="text-gold">✳</span>
              RELATED {relatedLabel.toUpperCase()}
            </h2>
            <Link
              href={categoryHref(post.category)}
              className="flex items-center gap-1 text-xs font-sans font-semibold uppercase tracking-widest text-ink border border-ink px-4 py-2 hover:bg-ink hover:text-white transition-colors"
            >
              Read More <ArrowUpRight size={12} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedPosts.slice(0, 3).map((p) => (
              <PostCard key={p.id} post={p} variant="grid" />
            ))}
          </div>
        </section>
      </div>

      <CityScapeDecoration className="mt-16 px-4" />
    </main>
  );
}
