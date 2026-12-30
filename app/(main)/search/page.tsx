import type { Metadata } from "next";
import Form from "next/form";
import BackLink from "@/components/ui/BackLink";
import PostCard from "@/components/ui/PostCard";
import { searchPosts } from "@/lib/wp-api";

export const metadata: Metadata = {
  title: "Search",
  robots: { index: false, follow: true },
};

interface Props {
  searchParams: Promise<{ q?: string | string[] }>;
}

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const term = (Array.isArray(q) ? q[0] : q)?.trim().slice(0, 100) ?? "";
  const posts = term ? await searchPosts(term) : [];

  return (
    <main>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 min-h-[60vh]">
        <BackLink href="/" />

        <h1 className="font-serif font-black text-4xl text-ink">Search</h1>

        <Form action="/search" role="search" className="flex border border-border">
          <label htmlFor="search-page-input" className="sr-only">
            Search articles
          </label>
          <input
            key={term}
            id="search-page-input"
            name="q"
            type="search"
            defaultValue={term}
            required
            maxLength={100}
            placeholder="Search articles…"
            className="flex-1 min-w-0 px-4 py-3 text-sm font-sans bg-surface text-ink placeholder:text-ink-light focus:outline-none"
          />
          <button
            type="submit"
            className="bg-ink text-cream text-xs font-sans font-bold uppercase tracking-widest px-5 hover:bg-ink-muted transition-colors"
          >
            Search
          </button>
        </Form>

        {term && (
          <p className="text-sm font-sans text-ink-muted" role="status">
            {posts === null
              ? "Search is unavailable right now. Please try again shortly."
              : posts.length === 0
                ? `No articles match “${term}”.`
                : `${posts.length} ${posts.length === 1 ? "result" : "results"} for “${term}”`}
          </p>
        )}

        <div className="space-y-8">
          {posts?.map((post) => (
            <PostCard key={post.id} post={post} variant="list" />
          ))}
        </div>
      </div>
    </main>
  );
}
