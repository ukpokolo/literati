import type { Post, TeamMember, JobOpening, SubmissionType, Comment } from "@/types";

// ---------------------------------------------------------------------------
// Shared placeholder images (Unsplash — no auth needed)
// ---------------------------------------------------------------------------
const JOURNAL_IMGS = [
  "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&q=80",
  "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&q=80",
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
];
const POETRY_IMGS = [
  "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
  "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=600&q=80",
];
const LETTER_IMGS = [
  "https://images.unsplash.com/photo-1553729784-e91953dec042?w=600&q=80",
  "https://images.unsplash.com/photo-1467632499275-7a693a761056?w=600&q=80",
  "https://images.unsplash.com/photo-1512314889357-e157c22f938d?w=600&q=80",
];
const IMAGE_IMGS = [
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
  "https://images.unsplash.com/photo-1475113548492-18bb2e4a99b3?w=600&q=80",
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600&q=80",
];

const HERO_IMG =
  "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1400&q=80";

// ---------------------------------------------------------------------------
// Authors
// ---------------------------------------------------------------------------
const AUTHOR = {
  name: "Vianney Irenose",
  slug: "vianney-irenose",
  avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80",
  bio: "Vianney is a passionate writer dedicated to exploring and sharing meaningful stories. With a keen eye for detail and a love for storytelling, Vianney aims to inspire and connect with readers through heartfelt and compelling content.",
};

// ---------------------------------------------------------------------------
// Posts
// ---------------------------------------------------------------------------
function makePost(
  id: string,
  category: Post["category"],
  subcategory: string,
  img: string,
  featured = false
): Post {
  return {
    id,
    slug: `a-promise-to-god-${id}`,
    title: "A Promise to God",
    excerpt:
      "Discover inspiring stories and fresh perspectives from people around the world. Each day, real experiences open your mind to new ideas, challenges, and opportunities.",
    content: `The landscape of poetry has undergone a profound transformation in the digital age. What was once confined to print journals, readings, and academic settings has exploded into a diverse ecosystem of online platforms, social media communities, and digital experiments that have democratised the art form.

This phenomenon represented something significant: poetry was reaching audiences who had previously felt alienated by the perceived elitism of traditional poetry circles. Democratization of Form — digital platforms have democratised poetry in unprecedented ways. Anyone with internet access can now publish their work without the traditional gatekeepers of literary journals and publishing houses.

This has led to an explosion of diverse voices and experimental forms. Consider the rise of video poetry, where spoken word meets visual art in dynamic compositions designed specifically for platforms like YouTube and TikTok. These formats aren't merely adaptations of existing poetic traditions — they're entirely new forms born of digital environments.

How we think about what poetry can be has changed forever. Community and Accessibility online poetry communities have created spaces where writers can find support, feedback, and collaboration opportunities regardless of geographic location.

Button Poetry has brought performance poetry to millions of viewers who might never attend a live reading. For marginalised writers in particular, digital spaces have offered platforms where their voices can be heard without the same institutional barriers they might face in traditional publishing. The viral nature of social media has allowed certain poems to reach audiences of millions — a scale unimaginable in previous eras. New Economic Models — the digital transformation has also changed the economics of poetry.

Whatever forms emerge, what remains constant is poetry's essential function: to distil human experience into language that resonates, challenges, and connects us. The medium evolves, but the fundamental power of poetic expression endures.`,
    category,
    subcategory,
    author: AUTHOR,
    publishedAt: "October 16, 2025",
    coverImage: img,
    featured,
    views: 12058,
    likes: 12020,
    commentsCount: 10002,
    tags: ["community", "creativity", "writing"],
  };
}

export const ALL_POSTS: Post[] = [
  // Journals
  makePost("j1", "journals", "Personal", JOURNAL_IMGS[0], true),
  makePost("j2", "journals", "Travel", JOURNAL_IMGS[1]),
  makePost("j3", "journals", "Academic", JOURNAL_IMGS[2]),
  makePost("j4", "journals", "Personal", JOURNAL_IMGS[0]),
  makePost("j5", "journals", "Travel", JOURNAL_IMGS[1]),
  makePost("j6", "journals", "Science & Technology", JOURNAL_IMGS[2]),
  makePost("j7", "journals", "Personal", JOURNAL_IMGS[0]),
  makePost("j8", "journals", "Travel", JOURNAL_IMGS[1]),
  makePost("j9", "journals", "Academic", JOURNAL_IMGS[2]),
  // Poetry
  makePost("p1", "poetry", "Personal", POETRY_IMGS[0], true),
  makePost("p2", "poetry", "Travel", POETRY_IMGS[1]),
  makePost("p3", "poetry", "Academic", POETRY_IMGS[2]),
  makePost("p4", "poetry", "Personal", POETRY_IMGS[0]),
  makePost("p5", "poetry", "Travel", POETRY_IMGS[1]),
  makePost("p6", "poetry", "Science & Technology", POETRY_IMGS[2]),
  makePost("p7", "poetry", "Personal", POETRY_IMGS[0]),
  makePost("p8", "poetry", "Travel", POETRY_IMGS[1]),
  makePost("p9", "poetry", "Academic", POETRY_IMGS[2]),
  // Letters
  makePost("l1", "letters", "Personal", LETTER_IMGS[0], true),
  makePost("l2", "letters", "Travel", LETTER_IMGS[1]),
  makePost("l3", "letters", "Academic", LETTER_IMGS[2]),
  makePost("l4", "letters", "Personal", LETTER_IMGS[0]),
  makePost("l5", "letters", "Travel", LETTER_IMGS[1]),
  makePost("l6", "letters", "Science & Technology", LETTER_IMGS[2]),
  makePost("l7", "letters", "Personal", LETTER_IMGS[0]),
  makePost("l8", "letters", "Travel", LETTER_IMGS[1]),
  makePost("l9", "letters", "Academic", LETTER_IMGS[2]),
  // Images
  makePost("i1", "images", "Personal", IMAGE_IMGS[0], true),
  makePost("i2", "images", "Travel", IMAGE_IMGS[1]),
  makePost("i3", "images", "Academic", IMAGE_IMGS[2]),
  makePost("i4", "images", "Personal", IMAGE_IMGS[0]),
  makePost("i5", "images", "Travel", IMAGE_IMGS[1]),
  makePost("i6", "images", "Science & Technology", IMAGE_IMGS[2]),
  makePost("i7", "images", "Personal", IMAGE_IMGS[0]),
  makePost("i8", "images", "Travel", IMAGE_IMGS[1]),
  makePost("i9", "images", "Academic", IMAGE_IMGS[2]),
];

export function getPostsByCategory(category: Post["category"]): Post[] {
  return ALL_POSTS.filter((p) => p.category === category);
}

export function getFeaturedPost(category?: Post["category"]): Post {
  const pool = category ? getPostsByCategory(category) : ALL_POSTS;
  return pool.find((p) => p.featured) ?? pool[0];
}

export function getTrendingPosts(count = 4): Post[] {
  return ALL_POSTS.slice(0, count);
}

export function getPostBySlug(slug: string): Post | undefined {
  return ALL_POSTS.find((p) => p.slug === slug);
}

export const HERO_IMAGE = HERO_IMG;

// ---------------------------------------------------------------------------
// Team
// ---------------------------------------------------------------------------
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "1",
    number: "01",
    name: "Vianney Esther",
    role: "Content Manager",
    bio: "Esther manages the day-to-day operations of the blog, including content planning, scheduling, and publication. She works closely with writers, editors, and contributors to ensure deadlines are met and the content aligns with audience interests.",
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
  },
  {
    id: "2",
    number: "02",
    name: "Vianney John",
    role: "SEO Editor in‑Chief",
    bio: "Vianney John is responsible for overseeing the overall content strategy and ensuring the quality and integrity of all published material. He reviews articles, collaborates with writers, and sets editorial guidelines.",
    photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
  },
  {
    id: "3",
    number: "03",
    name: "Vianney Victor",
    role: "Community Coordinator",
    bio: "Victor is responsible for building and nurturing the Literati community. He manages social media channels, responds to comments, and encourages reader participation through discussions and writing prompts.",
    photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
  },
];

// ---------------------------------------------------------------------------
// Jobs
// ---------------------------------------------------------------------------
export const JOB_OPENINGS: JobOpening[] = [
  {
    id: "1",
    title: "Associate Poetry Editor",
    type: "Part-time",
    location: "Remote",
    description:
      "We're looking for an experienced poetry editor to join our team and help curate our poetry section. The ideal candidate will have a strong background in contemporary poetry and previous editorial experience.",
    responsibilities: [
      "Review poetry submissions and provide feedback",
      "Collaborate with the Poetry Editor on section planning",
      "Write introductions and contextual notes for published poems",
      "Participate in editorial meetings and planning sessions",
    ],
    requirements: [
      "MFA in Creative Writing or equivalent experience",
      "Minimum 2 years of editorial experience",
      "Strong knowledge of contemporary poetry",
      "Excellent written communication skills",
    ],
  },
  {
    id: "2",
    title: "Associate Poetry Editor",
    type: "Part-time",
    location: "Remote",
    description:
      "We're looking for an experienced poetry editor to join our team and help curate our poetry section. The ideal candidate will have a strong background in contemporary poetry and previous editorial experience.",
    responsibilities: [
      "Review poetry submissions and provide feedback",
      "Collaborate with the Poetry Editor on section planning",
      "Write introductions and contextual notes for published poems",
      "Participate in editorial meetings and planning sessions",
    ],
    requirements: [
      "MFA in Creative Writing or equivalent experience",
      "Minimum 2 years of editorial experience",
      "Strong knowledge of contemporary poetry",
      "Excellent written communication skills",
    ],
  },
  {
    id: "3",
    title: "Journal Section Editor",
    type: "Part-time",
    location: "Remote",
    description:
      "We're looking for a dedicated journal editor to help curate personal essays and narratives. The ideal candidate brings sensitivity, editorial rigour, and a genuine love for first-person storytelling.",
    responsibilities: [
      "Review journal submissions and provide detailed feedback",
      "Collaborate with the Journal Editor on section planning",
      "Write editorial notes and context for featured essays",
      "Participate in editorial meetings and planning sessions",
    ],
    requirements: [
      "Degree in English, Journalism, or equivalent experience",
      "Minimum 2 years of editorial experience",
      "Strong knowledge of essay and memoir forms",
      "Excellent written communication skills",
    ],
  },
];

// ---------------------------------------------------------------------------
// Submission types
// ---------------------------------------------------------------------------
export const SUBMISSION_TYPES: SubmissionType[] = [
  {
    category: "Journal",
    description: "Personal essays, reflections, and narratives (1,500–5,000 words).",
    deadline: "Rolling Submissions",
    responseTime: "2–3 Weeks",
  },
  {
    category: "Letters",
    description: "Correspondence that explores relationships, ideas, or moments in time (up to 3,000 words).",
    deadline: "Rolling Submissions",
    responseTime: "2–3 Weeks",
  },
  {
    category: "Images",
    description: "Photography or visual art that tells a story (submit up to 10 images).",
    deadline: "Rolling Submissions",
    responseTime: "2–3 Weeks",
  },
  {
    category: "Poetry",
    description: "Submit up to 5 poems (no more than 10 pages total).",
    deadline: "Rolling Submissions",
    responseTime: "2–3 Weeks",
  },
];

// ---------------------------------------------------------------------------
// Comments
// ---------------------------------------------------------------------------
export const SAMPLE_COMMENTS: Comment[] = [
  {
    id: "c1",
    author: "Sophia Williams",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b977?w=80&q=80",
    content:
      "As a poetry professor, I've seen my students discover contemporary voices through TikTok and Instagram that they never would have encountered in traditional anthologies. The canon is expanding, and that's exciting!",
    createdAt: "1 day ago",
    likes: 28,
  },
  {
    id: "c2",
    author: "Sophia Williams",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b977?w=80&q=80",
    content:
      "As a poetry professor, I've seen my students discover contemporary voices through TikTok and Instagram that they never would have encountered in traditional anthologies. The canon is expanding, and that's exciting!",
    createdAt: "1 day ago",
    likes: 44,
  },
  {
    id: "c3",
    author: "Sophia Williams",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b977?w=80&q=80",
    content:
      "As a poetry professor, I've seen my students discover contemporary voices through TikTok and Instagram that they never would have encountered in traditional anthologies. The canon is expanding, and that's exciting!",
    createdAt: "1 day ago",
    likes: 36,
  },
];
