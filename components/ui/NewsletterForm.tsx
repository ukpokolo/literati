"use client";
import { useId } from "react";
import { cn } from "@/lib/utils";

interface NewsletterFormProps {
  variant?: "dark" | "light";
  className?: string;
}

// The WordPress.com blog ID of the site readers subscribe to
const BLOG_ID = "74036539";

// Posts straight to WordPress.com, which opens in a new tab and shows the
// reader what happens next. It emails subscribers when a post is published.
export default function NewsletterForm({ variant = "dark", className }: NewsletterFormProps) {
  const id = useId();
  const isDark = variant === "dark";

  return (
    <form
      action="https://subscribe.wordpress.com"
      method="post"
      target="_blank"
      className={cn("flex gap-0", className)}
      aria-label="Newsletter subscription"
    >
      <input type="hidden" name="action" value="subscribe" />
      <input type="hidden" name="blog_id" value={BLOG_ID} />
      <input type="hidden" name="source" value="literati" />
      <input type="hidden" name="sub-type" value="widget" />
      <label htmlFor={id} className="sr-only">
        Email address
      </label>
      <input
        id={id}
        name="email"
        type="email"
        placeholder="Email Address"
        required
        className={cn(
          "flex-1 min-w-0 px-4 py-3 text-sm font-sans border focus:outline-none focus:ring-1 focus:ring-gold",
          isDark
            ? "bg-white/10 border-white/30 text-white placeholder:text-white/50"
            : "bg-surface border-border text-ink placeholder:text-ink-light"
        )}
      />
      <button
        type="submit"
        className={cn(
          "px-5 py-3 text-xs font-sans font-bold uppercase tracking-widest transition-colors shrink-0",
          isDark ? "bg-white text-night hover:bg-white/90" : "bg-ink text-cream hover:bg-ink-muted"
        )}
      >
        Subscribe
      </button>
    </form>
  );
}
