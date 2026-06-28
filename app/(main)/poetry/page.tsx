import type { Metadata } from "next";
import CategoryListingPage from "@/components/sections/CategoryListingPage";
import { fetchPostsByCategory } from "@/lib/wp-api";

export const metadata: Metadata = { title: "Poetry" };
export const revalidate = 60;

export default async function PoetryPage() {
  const posts = await fetchPostsByCategory("poetry", 1, 50);
  return (
    <CategoryListingPage
      category="poetry"
      title="POETRY"
      posts={posts}
      actionLabel="Read More"
    />
  );
}
