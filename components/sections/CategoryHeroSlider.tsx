"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Post } from "@/types";
import { postHref } from "@/lib/utils";
import Sparkle from "@/components/ui/Sparkle";

interface CategoryHeroSliderProps {
  posts: Post[];
}

export default function CategoryHeroSlider({ posts }: CategoryHeroSliderProps) {
  const [current, setCurrent] = useState(0);
  const post = posts[current];

  const prev = () => setCurrent((c) => (c === 0 ? posts.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === posts.length - 1 ? 0 : c + 1));

  if (!post) return null;

  return (
    <div className="relative w-full aspect-[4/3] sm:aspect-[16/6] overflow-hidden rounded-sm">
      <Image
        src={post.coverImage}
        alt={post.title}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/10" />

      {/* Content */}
      <div className="absolute bottom-6 left-5 right-5 sm:bottom-8 sm:left-8 sm:right-24 text-white">
        <div className="flex items-center gap-3 mb-2">
          <Sparkle className="text-gold text-xl" />
          <h2 className="font-serif font-black text-2xl md:text-3xl uppercase tracking-wide">
            {post.title}
          </h2>
        </div>
        <p className="text-sm font-sans uppercase tracking-widest opacity-80">
          {post.author.name}{" "}
          <Sparkle className="text-gold mx-2" />{" "}
          {post.publishedAt}
        </p>
        <Link
          href={postHref(post.category, post.slug)}
          className="sr-only"
        >
          Read {post.title}
        </Link>
      </div>

      {/* Controls: nothing to flip through with a single post */}
      {posts.length > 1 && (
        <div className="absolute top-4 right-4 sm:top-auto sm:bottom-8 sm:right-8 flex gap-2">
          <button
            onClick={prev}
            aria-label="Previous slide"
            className="w-8 h-8 border border-white/60 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={next}
            aria-label="Next slide"
            className="w-8 h-8 border border-white/60 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
