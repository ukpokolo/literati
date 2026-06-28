import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleDetailPage from "@/components/sections/ArticleDetailPage";
import { fetchPostBySlug, fetchPostsByCategory } from "@/lib/wp-api";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchPostBySlug(slug, "journals");
  return { title: post?.title ?? "Journal" };
}

export const revalidate = 60;

export default async function JournalDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = await fetchPostBySlug(slug, "journals");
  if (!post) notFound();

  const related = (await fetchPostsByCategory("journals", 1, 4)).filter(
    (p) => p.id !== post.id
  );

  return (
    <ArticleDetailPage
      post={post}
      relatedPosts={related}
      relatedLabel="Journals"
      backHref="/journals"
      backLabel="Back to Journals"
    />
  );
}
