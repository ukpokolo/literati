export type ContentCategory = "journals" | "poetry" | "letters" | "images";

export interface Author {
  name: string;
  slug: string;
  avatar?: string;
  bio?: string;
}

export interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content?: string;
  category: ContentCategory;
  subcategory?: string;
  author: Author;
  publishedAt: string;
  coverImage: string;
  featured?: boolean;
  views?: number;
  likes?: number;
  commentsCount?: number;
  tags?: string[];
}

export interface Comment {
  id: string;
  author: string;
  avatar?: string;
  content: string;
  createdAt: string;
  likes?: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo: string;
  number: string;
}

export interface JobOpening {
  id: string;
  title: string;
  type: "Part-time" | "Full-time" | "Contract";
  location: "Remote" | "On-site" | "Hybrid";
  description: string;
  responsibilities: string[];
  requirements: string[];
}

export interface SubmissionType {
  category: string;
  description: string;
  deadline: string;
  responseTime: string;
}

export type SortOrder = "newest" | "popular";
