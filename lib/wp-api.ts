import { decodeHTML } from "entities";
import sanitizeHtml from "sanitize-html";
import type { ContentCategory, Post } from "@/types";

// Content comes from a WordPress.com site through its public REST API, which
// works on the free plan. Posts are ordinary WordPress posts:
//   - the category (journals, poetry, letters or images) picks the section
//   - a tag named after a filter tab (e.g. "Travel") sets the subcategory
//   - a sticky post is featured
type WpPost = {
  ID: number;
  slug: string;
  title?: string;
  excerpt?: string;
  content?: string;
  date?: string;
  sticky?: boolean;
  like_count?: number;
  featured_image?: string;
  post_thumbnail?: { URL?: string } | null;
  author?: { name?: string; nice_name?: string; avatar_URL?: string | false };
  categories?: Record<string, { slug: string }>;
  tags?: Record<string, { name: string }>;
};

const CATEGORIES: ContentCategory[] = ["journals", "poetry", "letters", "images"];

const WPCOM_SITE = process.env.WPCOM_SITE ?? "jessyukpokolo.wordpress.com";
const API_URL = `https://public-api.wordpress.com/rest/v1.1/sites/${encodeURIComponent(WPCOM_SITE)}`;

const REVALIDATE_SECONDS = 60;
const FALLBACK_COVER_IMAGE =
  "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&q=80";
// Keep in step with the image hosts in next.config.ts
const ALLOWED_IMAGE_HOSTS = ["images.unsplash.com", "plus.unsplash.com"];
const ALLOWED_IMAGE_DOMAINS = [".wordpress.com", ".wp.com", ".gravatar.com"];

function stripHtml(value?: string | null): string {
  return decodeHTML(value?.replace(/<[^>]+>/g, "") ?? "").trim();
}

// Article bodies are rendered as HTML, so only known-safe markup gets through.
function cleanHtml(value?: string | null): string {
  return sanitizeHtml(value ?? "", {
    allowedTags: [...sanitizeHtml.defaults.allowedTags, "img", "del", "ins"],
    allowedAttributes: {
      ...sanitizeHtml.defaults.allowedAttributes,
      img: ["src", "srcset", "sizes", "alt", "title", "width", "height", "loading"],
      "*": ["class"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
  }).trim();
}

function formatWpDate(date?: string | null): string {
  if (!date) return "";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "";

  return parsed.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function normalizeImageUrl(value?: string | false | null, fallback = FALLBACK_COVER_IMAGE) {
  if (!value) return fallback;

  try {
    const { protocol, hostname } = new URL(value);
    const allowed =
      ALLOWED_IMAGE_HOSTS.includes(hostname) ||
      ALLOWED_IMAGE_DOMAINS.some((domain) => hostname.endsWith(domain));

    return protocol === "https:" && allowed ? value : fallback;
  } catch {
    return fallback;
  }
}

/** Returns null for a 404, and throws for any other failure. */
async function request<T>(
  path: string,
  params: Record<string, string> = {}
): Promise<T | null> {
  const query = new URLSearchParams(params).toString();
  const response = await fetch(`${API_URL}${path}${query ? `?${query}` : ""}`, {
    next: {
      revalidate: REVALIDATE_SECONDS,
      tags: ["wordpress-content"],
    },
  });

  if (response.status === 404) return null;

  if (!response.ok) {
    throw new Error(`WordPress.com request failed: ${response.status}`);
  }

  return (await response.json()) as T;
}

const SUBCATEGORIES = ["Personal", "Travel", "Academic", "Science & Technology"];

function toPost(node: WpPost, category: ContentCategory): Post {
  const tags = Object.values(node.tags ?? {}).map((tag) => decodeHTML(tag.name));
  const subcategory = SUBCATEGORIES.find((name) =>
    tags.some((tag) => tag.toLowerCase() === name.toLowerCase())
  );
  const avatar = normalizeImageUrl(node.author?.avatar_URL, "");

  return {
    id: String(node.ID),
    slug: node.slug,
    title: stripHtml(node.title) || "Untitled",
    excerpt: stripHtml(node.excerpt),
    content: cleanHtml(node.content),
    category,
    subcategory: subcategory ?? "Personal",
    author: {
      name: decodeHTML(node.author?.name ?? "Literati"),
      slug: node.author?.nice_name ?? "",
      avatar: avatar || undefined,
    },
    publishedAt: formatWpDate(node.date),
    coverImage: normalizeImageUrl(
      node.featured_image || node.post_thumbnail?.URL
    ),
    featured: node.sticky ?? false,
    likes: node.like_count || undefined,
    tags,
  };
}

async function listPosts(
  category: ContentCategory,
  params: Record<string, string>
): Promise<Post[]> {
  const data = await request<{ posts?: WpPost[] }>("/posts/", {
    ...params,
    category,
  });

  return (data?.posts ?? [])
    .filter((node) => node.slug)
    .map((node) => toPost(node, category));
}

function newestFirst(a: Post, b: Post) {
  return Date.parse(b.publishedAt) - Date.parse(a.publishedAt);
}

export async function fetchPostsByCategory(
  category: ContentCategory,
  _page = 1,
  perPage = 9
): Promise<Post[]> {
  try {
    return await listPosts(category, { number: String(perPage) });
  } catch (error) {
    console.error(error);
    return [];
  }
}

export async function fetchAllPosts(perCategory = 6): Promise<Post[]> {
  const posts = await Promise.all(
    CATEGORIES.map((category) =>
      fetchPostsByCategory(category, 1, perCategory)
    )
  );

  return posts.flat().sort(newestFirst);
}

export async function fetchPostBySlug(
  slug: string,
  category: ContentCategory
): Promise<Post | undefined> {
  try {
    const node = await request<WpPost>(`/posts/slug:${encodeURIComponent(slug)}`);
    const inCategory = Object.values(node?.categories ?? {}).some(
      (c) => c.slug === category
    );

    return node && inCategory ? toPost(node, category) : undefined;
  } catch (error) {
    console.error(error);
    return undefined;
  }
}

// Returns null when WordPress can't be searched, so that an outage
// isn't reported to readers as "no results".
export async function searchPosts(
  term: string,
  perCategory = 20
): Promise<Post[] | null> {
  const results = await Promise.allSettled(
    CATEGORIES.map((category) =>
      listPosts(category, { number: String(perCategory), search: term })
    )
  );

  const posts: Post[] = [];
  let failed = 0;

  for (const result of results) {
    if (result.status === "fulfilled") {
      posts.push(...result.value);
    } else {
      failed += 1;
      console.error(result.reason);
    }
  }

  if (failed === results.length) return null;

  return posts.sort(newestFirst);
}
