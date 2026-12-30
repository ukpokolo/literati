"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";

const ICONS = {
  facebook: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
  twitter: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",
  linkedin: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  link: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71 M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71",
};

const BUTTON =
  "w-8 h-8 border border-border flex items-center justify-center text-ink-muted hover:text-gold hover:border-gold transition-colors";

function Icon({ path }: { path: string }) {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={path} />
    </svg>
  );
}

export default function ShareButtons({ title }: { title: string }) {
  const pathname = usePathname();
  const [copied, setCopied] = useState<"" | "Link copied" | "Couldn't copy the link">("");

  // The full address is only known in the browser, so build it on click.
  const share = (endpoint: string, params: (url: string) => Record<string, string>) => {
    const url = window.location.origin + pathname;
    window.open(
      `${endpoint}?${new URLSearchParams(params(url))}`,
      "_blank",
      "noopener,noreferrer,width=600,height=600"
    );
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin + pathname);
      setCopied("Link copied");
    } catch {
      setCopied("Couldn't copy the link");
    }
  };

  return (
    <>
      <button type="button" aria-label="Share on Facebook" className={BUTTON}
        onClick={() => share("https://www.facebook.com/sharer/sharer.php", (url) => ({ u: url }))}>
        <Icon path={ICONS.facebook} />
      </button>
      <button type="button" aria-label="Share on Twitter" className={BUTTON}
        onClick={() => share("https://twitter.com/intent/tweet", (url) => ({ url, text: title }))}>
        <Icon path={ICONS.twitter} />
      </button>
      <button type="button" aria-label="Share on LinkedIn" className={BUTTON}
        onClick={() => share("https://www.linkedin.com/sharing/share-offsite/", (url) => ({ url }))}>
        <Icon path={ICONS.linkedin} />
      </button>
      <button type="button" aria-label="Copy link" className={BUTTON} onClick={copy}>
        <Icon path={ICONS.link} />
      </button>
      <span role="status" className="text-xs font-sans text-ink-light">{copied}</span>
    </>
  );
}
