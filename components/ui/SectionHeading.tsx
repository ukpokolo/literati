import Sparkle from "@/components/ui/Sparkle";

import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  children: React.ReactNode;
  className?: string;
  level?: 1 | 2 | 3;
}

export default function SectionHeading({
  children,
  className,
  level = 2,
}: SectionHeadingProps) {
  const Tag = `h${level}` as "h1" | "h2" | "h3";
  return (
    <Tag
      className={cn(
        "font-serif font-black text-3xl text-ink inline-flex items-center gap-2 section-underline pb-2",
        className
      )}
    >
      <Sparkle className="text-gold text-2xl" />
      {children}
    </Tag>
  );
}
