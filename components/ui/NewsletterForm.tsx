"use client";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface NewsletterFormProps {
  variant?: "dark" | "light";
  className?: string;
}

export default function NewsletterForm({ variant = "dark", className }: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    // WordPress / REST API hook point — swap with real endpoint when CMS is ready
    await new Promise((r) => setTimeout(r, 800));
    setStatus("success");
    setLoading(false);
    setEmail("");
  };

  const isDark = variant === "dark";

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("flex gap-0", className)}
      aria-label="Newsletter subscription"
      noValidate
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email Address"
        required
        disabled={loading || status === "success"}
        className={cn(
          "flex-1 min-w-0 px-4 py-3 text-sm font-sans border focus:outline-none focus:ring-1 focus:ring-gold",
          isDark
            ? "bg-white/10 border-white/30 text-white placeholder:text-white/50"
            : "bg-white border-border text-ink placeholder:text-ink-light"
        )}
      />
      <button
        type="submit"
        disabled={loading || status === "success"}
        className={cn(
          "px-5 py-3 text-xs font-sans font-bold uppercase tracking-widest transition-colors shrink-0",
          isDark
            ? "bg-white text-ink hover:bg-cream"
            : "bg-ink text-white hover:bg-ink-muted",
          (loading || status === "success") && "opacity-60 cursor-not-allowed"
        )}
      >
        {status === "success" ? "Subscribed!" : loading ? "..." : "Subscribe"}
      </button>
    </form>
  );
}
