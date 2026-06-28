import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";

import PostCard from "@/components/ui/PostCard";
import CategoryBadge from "@/components/ui/CategoryBadge";
import NewsletterForm from "@/components/ui/NewsletterForm";
import CityScapeDecoration from "@/components/ui/CityScapeDecoration";
import { fetchAllPosts } from "@/lib/wp-api";
import { postHref } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Literati — Exploring New Perspectives & Inspirations",
};

const CATEGORY_LINKS = [
  { label: "Journals", href: "/journals" },
  { label: "Poetry", href: "/poetry" },
  { label: "Letters", href: "/letters" },
  { label: "Images", href: "/images" },
] as const;

export const revalidate = 60;

export default async function HomePage() {
  const allPosts = await fetchAllPosts(6);
  const featured = allPosts.find((post) => post.featured) ?? allPosts[0];
  const trending = allPosts.slice(0, 4);
  const latestPosts = allPosts.slice(0, 6);

  return (
    <main>
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="text-center mb-8">
          <h1 className="font-serif font-black text-ink leading-[1.05] mb-6"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
            EXPLORING NEW{" "}
            <span className="text-ink">PERSPECTIVES</span>{" "}
            <span className="font-serif font-light italic text-3xl md:text-4xl">and</span>
            <br />
            INSPIRATIONS EVERYDAY
          </h1>
          <p className="text-ink-muted font-sans text-sm max-w-xl mx-auto leading-relaxed">
            Discover inspiring stories and fresh perspectives from people around the world. Each day,
            real experiences open your mind to new ideas, challenges, and opportunities. Dive in and
            see the world through different eyes.
          </p>
        </div>

        {/* CTA row */}
        <div className="flex items-center justify-between mb-10">
          <Link
            href="/subscribe"
            className="inline-flex items-center gap-2 bg-ink text-white text-xs font-sans font-bold uppercase tracking-widest px-6 py-3 hover:bg-ink-muted transition-colors"
          >
            Subscribe
          </Link>
          <Link
            href="/login"
            className="text-xs font-sans font-semibold text-ink uppercase tracking-widest px-5 py-3 border border-border hover:bg-cream-dark transition-colors"
          >
            Login
          </Link>
        </div>

        {/* Featured split */}
        {featured ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left: hero image */}
          <Link href={postHref(featured.category, featured.slug)} className="block relative aspect-[4/3] overflow-hidden rounded-sm group">
            <Image
              src={featured.coverImage}
              alt={featured.title}
              fill
              priority
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </Link>

          {/* Right: featured meta */}
          <div className="flex flex-col justify-center gap-4">
            <div className="inline-flex items-center gap-2">
              <CategoryBadge category={featured.category} />
              <span className="text-xs font-sans text-ink-light uppercase tracking-wider">
                {featured.publishedAt}
              </span>
              <span className="ml-auto flex items-center gap-1 text-xs font-sans text-gold font-semibold">
                <Star size={12} fill="currentColor" /> Featured
              </span>
            </div>
            <Link href={postHref(featured.category, featured.slug)}>
              <h2 className="font-serif font-black text-3xl md:text-4xl text-ink leading-tight hover:text-gold transition-colors">
                {featured.title}
              </h2>
            </Link>
            <p className="text-sm font-sans text-ink-muted leading-relaxed">
              {featured.excerpt}
            </p>
            <p className="text-xs font-sans text-ink-light">
              by{" "}
              <span className="font-semibold uppercase tracking-wide text-ink">
                {featured.author.name}
              </span>
            </p>
          </div>
        </div>
        ) : (
          <div className="border border-border p-8 text-center">
            <p className="text-sm font-sans text-ink-muted">
              No articles are available yet. Publish content in WordPress to populate this page.
            </p>
          </div>
        )}
      </section>

      {/* ── Trending Now ──────────────────────────────────────── */}
      <section
        className="bg-cream-dark py-10"
        aria-labelledby="trending-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            id="trending-heading"
            className="font-serif font-black text-xl text-ink mb-6 uppercase tracking-wide"
          >
            Trending Now
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trending.map((post) => (
              <PostCard key={post.id} post={post} variant="compact" />
            ))}
          </div>
        </div>
      </section>

      {/* ── Popular by Category ───────────────────────────────── */}
      <section
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14"
        aria-labelledby="popular-heading"
      >
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <h2
            id="popular-heading"
            className="font-serif font-black text-2xl text-ink"
          >
            Popular articles by category
          </h2>
          <nav aria-label="Category tabs" className="flex gap-4">
            {CATEGORY_LINKS.map((tab) => (
              <Link
                key={tab.href}
                href={tab.href}
                className="text-xs font-sans font-semibold text-ink-muted uppercase tracking-widest hover:text-gold transition-colors underline-offset-4 hover:underline"
              >
                {tab.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Scrollable row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {allPosts.slice(4, 7).map((post) => (
            <PostCard key={post.id} post={post} variant="compact" />
          ))}
        </div>
      </section>

      {/* ── Newsletter Banner ─────────────────────────────────── */}
      <section
        className="bg-ink py-16 px-4 relative overflow-hidden"
        aria-labelledby="newsletter-heading"
      >
        {/* Faint watermark */}
        <span
          className="absolute right-0 bottom-0 font-serif font-black text-white/5 select-none pointer-events-none leading-none"
          style={{ fontSize: "clamp(4rem, 14vw, 12rem)" }}
          aria-hidden
        >
          Literati
        </span>

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-10">
          <div className="flex-1 space-y-4">
            <h2
              id="newsletter-heading"
              className="font-serif font-black text-white text-3xl md:text-4xl leading-tight max-w-md"
            >
              Subscribe to our newsletter to receive our daily news
            </h2>
            <p className="text-white/60 text-sm font-sans max-w-sm leading-relaxed">
              Stay informed and inspired. Subscribe to our newsletter for the latest updates,
              stories, and insights delivered straight to your inbox.
            </p>
            <NewsletterForm variant="dark" className="max-w-sm" />
          </div>
          {/* Phone illustration placeholder */}
          <div className="shrink-0 hidden lg:block">
            <div className="w-40 h-72 border-4 border-white/20 rounded-3xl flex items-center justify-center">
              <span className="text-white/20 font-sans text-xs text-center px-4">
                📱 App Preview
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Latest Articles ───────────────────────────────────── */}
      <section
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14"
        aria-labelledby="latest-heading"
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Article list */}
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center justify-between">
              <h2
                id="latest-heading"
                className="font-serif font-black text-2xl text-ink"
              >
                Latest articles
              </h2>
              <nav aria-label="Latest category tabs" className="flex gap-4">
                {CATEGORY_LINKS.map((tab) => (
                  <Link
                    key={tab.href}
                    href={tab.href}
                    className="text-xs font-sans text-ink-muted hover:text-gold transition-colors uppercase tracking-widest"
                  >
                    {tab.label}
                  </Link>
                ))}
              </nav>
            </div>

            {latestPosts.map((post) => (
              <PostCard key={post.id} post={post} variant="list" />
            ))}

            <Link
              href="/journals"
              className="inline-flex items-center gap-2 border border-ink text-xs font-sans font-semibold uppercase tracking-widest px-5 py-3 hover:bg-ink hover:text-white transition-colors mt-4"
            >
              Browse all articles <ArrowUpRight size={12} />
            </Link>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6" aria-label="Sidebar">
            {/* Search */}
            <form role="search" className="flex border border-border overflow-hidden">
              <label htmlFor="sidebar-search" className="sr-only">Search articles</label>
              <input
                id="sidebar-search"
                type="search"
                placeholder="Search articles…"
                className="flex-1 px-4 py-3 text-sm font-sans bg-transparent text-ink placeholder:text-ink-light focus:outline-none"
              />
              <button type="submit" className="px-4 text-ink-muted hover:text-gold transition-colors" aria-label="Submit search">
                🔍
              </button>
            </form>

            {/* Brand blurb */}
            <div className="border border-border p-6 space-y-2">
              <p className="font-serif font-black text-3xl text-ink">Literati</p>
              <p className="text-sm font-sans text-ink-muted leading-relaxed">
                Discover inspiring stories and fresh perspectives from people around the world.
              </p>
            </div>

            {/* Browse by category */}
            <div className="border border-border p-6 space-y-3">
              <p className="text-xs font-sans font-bold uppercase tracking-widest text-ink-light mb-3">
                Browse by category
              </p>
              {CATEGORY_LINKS.map((tab) => (
                <Link
                  key={tab.href}
                  href={tab.href}
                  className="flex items-center justify-between py-2 border-b border-border last:border-0 text-sm font-sans text-ink-muted hover:text-gold transition-colors"
                >
                  {tab.label}
                  <ArrowUpRight size={12} />
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <CityScapeDecoration className="px-4" />
    </main>
  );
}
