import { decodeHTML } from "entities";
import sanitizeHtml from "sanitize-html";
import type { ContentCategory, Post } from "@/types";

type WpCategoryConfig = {
  listField: string;
  bySlugField: string;
};

type WpAuthorNode = {
  name?: string | null;
  slug?: string | null;
  description?: string | null;
  avatar?: { url?: string | null } | null;
};

type WpPostMeta = {
  subcategory?: string | null;
  featured?: boolean | null;
  views?: number | null;
  likes?: number | null;
  featuredImageUrl?: string | null;
};

type WpPostNode = {
  databaseId?: number | string | null;
  slug?: string | null;
  title?: string | null;
  excerpt?: string | null;
  content?: string | null;
  date?: string | null;
  featuredImage?: { node?: { sourceUrl?: string | null } | null } | null;
  author?: { node?: WpAuthorNode | null } | null;
  literatiPostMeta?: WpPostMeta | null;
};

const CATEGORY_CONFIG: Record<ContentCategory, WpCategoryConfig> = {
  journals: { listField: "journals", bySlugField: "journalBy" },
  poetry: { listField: "poems", bySlugField: "poemBy" },
  letters: { listField: "letters", bySlugField: "letterBy" },
  images: { listField: "imageStories", bySlugField: "imageStoryBy" },
};

const POST_FIELDS = `
  databaseId
  slug
  title
  excerpt
  content
  date
  featuredImage { node { sourceUrl } }
  author { node { name slug avatar { url } description } }
  literatiPostMeta { subcategory featured views likes featuredImageUrl }
`;

const WP_GRAPHQL_URL =
  process.env.WP_GRAPHQL_URL ??
  process.env.NEXT_PUBLIC_WP_GRAPHQL_URL ??
  "http://localhost/graphql";

const REVALIDATE_SECONDS = 60;
const FALLBACK_COVER_IMAGE =
  "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&q=80";
const ALLOWED_IMAGE_HOSTS = new Set([
  "images.unsplash.com",
  "plus.unsplash.com",
  "songhai-lane.local",
  "secure.gravatar.com",
  // Uploads served by the configured WordPress site
  new URL(WP_GRAPHQL_URL).hostname,
]);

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

function normalizeImageUrl(value?: string | null, fallback = FALLBACK_COVER_IMAGE) {
  if (!value) return fallback;

  if (value.startsWith("/")) return value;

  try {
    const url = new URL(value);

    if (ALLOWED_IMAGE_HOSTS.has(url.hostname)) {
      return value;
    }
  } catch {
    return fallback;
  }

  return fallback;
}

async function requestGraphQL<T>(
  query: string,
  variables: Record<string, unknown> = {}
): Promise<T> {
  const response = await fetch(WP_GRAPHQL_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
    next: {
      revalidate: REVALIDATE_SECONDS,
      tags: ["wordpress-content"],
    },
  });

  if (!response.ok) {
    throw new Error(`WordPress GraphQL request failed: ${response.status}`);
  }

  const payload = (await response.json()) as {
    data?: T;
    errors?: Array<{ message?: string }>;
  };

  if (payload.errors?.length) {
    const message = payload.errors
      .map((error) => error.message)
      .filter(Boolean)
      .join("; ");

    throw new Error(`WordPress GraphQL error: ${message}`);
  }

  if (!payload.data) {
    throw new Error("WordPress GraphQL returned no data.");
  }

  return payload.data;
}

function wpNodeToPost(node: WpPostNode, category: ContentCategory): Post {
  const meta = node.literatiPostMeta;
  const title = stripHtml(node.title) || "Untitled";

  return {
    id: String(node.databaseId ?? node.slug ?? title),
    slug: node.slug ?? "",
    title,
    excerpt: stripHtml(node.excerpt),
    content: cleanHtml(node.content),
    category,
    subcategory: meta?.subcategory || "Personal",
    author: {
      name: decodeHTML(node.author?.node?.name ?? "Literati"),
      slug: node.author?.node?.slug ?? "",
      avatar: node.author?.node?.avatar?.url
        ? normalizeImageUrl(node.author.node.avatar.url, "")
        : undefined,
      bio: node.author?.node?.description ?? undefined,
    },
    publishedAt: formatWpDate(node.date),
    coverImage: normalizeImageUrl(
      meta?.featuredImageUrl ||
        node.featuredImage?.node?.sourceUrl
    ),
    featured: meta?.featured ?? false,
    views: meta?.views || undefined,
    likes: meta?.likes || undefined,
  };
}

export async function fetchPostsByCategory(
  category: ContentCategory,
  _page = 1,
  perPage = 9
): Promise<Post[]> {
  const field = CATEGORY_CONFIG[category].listField;

  const query = `
    query GetPosts($first: Int!) {
      ${field}(first: $first) {
        nodes {
          ${POST_FIELDS}
        }
      }
    }
  `;

  try {
    const data = await requestGraphQL<Record<string, { nodes?: WpPostNode[] }>>(
      query,
      { first: perPage }
    );

    return (data[field]?.nodes ?? [])
      .filter((node) => node.slug)
      .map((node) => wpNodeToPost(node, category));
  } catch (error) {
    console.error(error);
    return [];
  }
}

export async function fetchAllPosts(perCategory = 6): Promise<Post[]> {
  const posts = await Promise.all(
    (Object.keys(CATEGORY_CONFIG) as ContentCategory[]).map((category) =>
      fetchPostsByCategory(category, 1, perCategory)
    )
  );

  return posts
    .flat()
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}

export async function fetchPostBySlug(
  slug: string,
  category: ContentCategory
): Promise<Post | undefined> {
  const field = CATEGORY_CONFIG[category].bySlugField;

  const query = `
    query GetPostBySlug($slug: String!) {
      ${field}(slug: $slug) {
        ${POST_FIELDS}
      }
    }
  `;

  try {
    const data = await requestGraphQL<Record<string, WpPostNode | null>>(query, {
      slug,
    });
    const node = data[field];

    return node ? wpNodeToPost(node, category) : undefined;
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
    (Object.keys(CATEGORY_CONFIG) as ContentCategory[]).map(async (category) => {
      const field = CATEGORY_CONFIG[category].listField;

      const query = `
        query SearchPosts($first: Int!, $search: String!) {
          ${field}(first: $first, where: { search: $search }) {
            nodes {
              ${POST_FIELDS}
            }
          }
        }
      `;

      const data = await requestGraphQL<Record<string, { nodes?: WpPostNode[] }>>(
        query,
        { first: perCategory, search: term }
      );

      return (data[field]?.nodes ?? [])
        .filter((node) => node.slug)
        .map((node) => wpNodeToPost(node, category));
    })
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

  return posts.sort(
    (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)
  );
}
