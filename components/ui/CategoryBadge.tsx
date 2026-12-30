import { cn } from "@/lib/utils";
import type { ContentCategory } from "@/types";
import Sparkle from "@/components/ui/Sparkle";

interface CategoryBadgeProps {
  category: ContentCategory | string;
  className?: string;
}

export default function CategoryBadge({ category, className }: CategoryBadgeProps) {
  return (
    <span className={cn("category-badge", className)}>
      <Sparkle />
      {String(category).charAt(0).toUpperCase() + String(category).slice(1)}
    </span>
  );
}
