"use client";
import { cn } from "@/lib/utils";

const SUBCATEGORIES = ["All", "Personal", "Travel", "Academic", "Science & Technology"];

interface FilterTabsProps {
  active: string;
  onChange: (val: string) => void;
}

export default function FilterTabs({ active, onChange }: FilterTabsProps) {
  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by subcategory">
      {SUBCATEGORIES.map((sub) => (
        <button
          key={sub}
          role="tab"
          aria-selected={active === sub}
          onClick={() => onChange(sub)}
          className={cn(
            "px-4 py-2 text-xs font-sans font-semibold uppercase tracking-widest border transition-colors",
            active === sub
              ? "bg-ink text-cream border-ink"
              : "border-border text-ink-muted hover:border-ink hover:text-ink"
          )}
        >
          {sub}
        </button>
      ))}
    </div>
  );
}
