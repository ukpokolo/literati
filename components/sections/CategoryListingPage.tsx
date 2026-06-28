"use client";
import { useState } from "react";
import type { Post, ContentCategory } from "@/types";
import BackLink from "@/components/ui/BackLink";
import SectionHeading from "@/components/ui/SectionHeading";
import FilterTabs from "@/components/ui/FilterTabs";
import PostCard from "@/components/ui/PostCard";
import Pagination from "@/components/ui/Pagination";
import CategoryHeroSlider from "@/components/sections/CategoryHeroSlider";
import CityScapeDecoration from "@/components/ui/CityScapeDecoration";

const POSTS_PER_PAGE = 9;

interface CategoryListingPageProps {
  category: ContentCategory;
  title: string;
  posts: Post[];
  actionLabel?: string;
}

export default function CategoryListingPage({
  category,
  title,
  posts,
  actionLabel = "Read More",
}: CategoryListingPageProps) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [page, setPage] = useState(1);

  const filtered =
    activeFilter === "All"
      ? posts
      : posts.filter((p) => p.subcategory === activeFilter);

  const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));
  const paginated = filtered.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);

  const handleFilter = (val: string) => {
    setActiveFilter(val);
    setPage(1);
  };

  return (
    <main>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        <BackLink href="/" />

        {/* Hero slider */}
        <CategoryHeroSlider posts={posts.slice(0, 3)} />

        {/* Section heading */}
        <SectionHeading>{title}</SectionHeading>

        {/* Filter */}
        <FilterTabs active={activeFilter} onChange={handleFilter} />

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-4">
          {paginated.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              variant="grid"
              actionLabel={actionLabel}
            />
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        )}
      </div>

      <CityScapeDecoration className="mt-16 px-4" />
    </main>
  );
}
