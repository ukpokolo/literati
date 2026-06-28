import type { Metadata } from "next";
import CategoryListingPage from "@/components/sections/CategoryListingPage";
import { fetchPostsByCategory } from "@/lib/wp-api";

export const metadata: Metadata = { title: "Journals" };
export const revalidate = 60;

export default async function JournalsPage() {
  const posts = await fetchPostsByCategory("journals", 1, 50);
  return (
    <CategoryListingPage
      category="journals"
      title="JOURNALS"
      posts={posts}
      actionLabel="Read More"
    />
  );
}
