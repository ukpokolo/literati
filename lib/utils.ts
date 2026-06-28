import { clsx, type ClassValue } from "clsx";
import type { ContentCategory } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatDate(dateStr: string): string {
  return dateStr;
}

export function categoryLabel(category: ContentCategory): string {
  return (
    {
      journals: "Journals",
      poetry: "Poetry",
      letters: "Letters",
      images: "Images",
    }[category] ?? category
  );
}

export function categoryHref(category: ContentCategory): string {
  return `/${category}`;
}

export function postHref(category: ContentCategory, slug: string): string {
  return `/${category}/${slug}`;
}

export function formatNumber(n: number): string {
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  return n.toString();
}
