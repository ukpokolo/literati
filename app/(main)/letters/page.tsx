import type { Metadata } from "next";
import CategoryListingPage from "@/components/sections/CategoryListingPage";
import { fetchPostsByCategory } from "@/lib/wp-api";

export const metadata: Metadata = { title: "Letters" };
export const revalidate = 60;

export default async function LettersPage() {
  const posts = await fetchPostsByCategory("letters", 50);
  return (
    <CategoryListingPage
      title="LETTERS"
      posts={posts}
      actionLabel="Read More"
    />
  );
}
