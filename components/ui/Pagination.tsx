"use client";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav aria-label="Pagination" className="flex items-center gap-2 justify-end">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={cn(
          "border border-border text-xs font-sans font-semibold uppercase tracking-widest px-4 py-2 transition-colors",
          currentPage === 1
            ? "opacity-40 cursor-not-allowed"
            : "hover:bg-ink hover:text-cream hover:border-ink"
        )}
        aria-label="Previous page"
      >
        <span className="flex items-center gap-1">
          <ChevronLeft size={12} /> Previous
        </span>
      </button>

      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          aria-current={p === currentPage ? "page" : undefined}
          className={cn(
            "w-9 h-9 text-xs font-sans font-semibold border transition-colors",
            p === currentPage
              ? "bg-ink text-cream border-ink"
              : "border-border hover:border-ink hover:bg-ink hover:text-cream"
          )}
        >
          {p}
        </button>
      ))}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={cn(
          "border border-border text-xs font-sans font-semibold uppercase tracking-widest px-4 py-2 transition-colors",
          currentPage === totalPages
            ? "opacity-40 cursor-not-allowed"
            : "hover:bg-ink hover:text-cream hover:border-ink"
        )}
        aria-label="Next page"
      >
        <span className="flex items-center gap-1">
          Next Page <ChevronRight size={12} />
        </span>
      </button>
    </nav>
  );
}
