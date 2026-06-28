import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleDetailPage from "@/components/sections/ArticleDetailPage";
import { fetchPostBySlug, fetchPostsByCategory } from "@/lib/wp-api";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchPostBySlug(slug, "letters");
  return { title: post?.title ?? "Letters" };
}

export const revalidate = 60;

export default async function LettersDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = await fetchPostBySlug(slug, "letters");
  if (!post) notFound();

  const related = (await fetchPostsByCategory("letters", 1, 4)).filter(
    (p) => p.id !== post.id
  );

  return (
    <ArticleDetailPage
      post={post}
      relatedPosts={related}
      relatedLabel="Letters"
      backHref="/letters"
      backLabel="Back to Letters"
    />
  );
}
