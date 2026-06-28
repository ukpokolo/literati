import type { Metadata } from "next";
import CategoryListingPage from "@/components/sections/CategoryListingPage";
import { fetchPostsByCategory } from "@/lib/wp-api";

export const metadata: Metadata = { title: "Images" };
export const revalidate = 60;

export default async function ImagesPage() {
  const posts = await fetchPostsByCategory("images", 1, 50);
  return (
    <CategoryListingPage
      category="images"
      title="IMAGES"
      posts={posts}
      actionLabel="View Collection"
    />
  );
}
