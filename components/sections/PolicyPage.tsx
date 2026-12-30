import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import BackLink from "@/components/ui/BackLink";
import CityScapeDecoration from "@/components/ui/CityScapeDecoration";
import Sparkle from "@/components/ui/Sparkle";

export interface PolicySection {
  heading: string;
  body: string | string[];
}

interface PolicyPageProps {
  title: string;
  accentWord: string;
  lastUpdated: string;
  intro: string;
  sections: PolicySection[];
  relatedLinks?: { label: string; href: string }[];
}

export default function PolicyPage({
  title,
  accentWord,
  lastUpdated,
  intro,
  sections,
  relatedLinks,
}: PolicyPageProps) {
  const titleWithoutAccent = title.replace(accentWord, "").trim();

  return (
    <main>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        <BackLink href="/" />

        {/* Heading */}
        <section aria-labelledby="policy-heading">
          <h1
            id="policy-heading"
            className="font-serif font-black leading-tight mb-4"
            style={{ fontSize: "clamp(2.5rem, 7vw, 5rem)" }}
          >
            <Sparkle className="text-gold mr-3" />
            <span className="text-gold">{accentWord}</span>{" "}
            <span className="text-ink">{titleWithoutAccent}</span>
          </h1>
          <p className="text-xs font-sans font-semibold uppercase tracking-widest text-ink-light mb-6 flex items-center gap-2">
            Last Updated <Sparkle className="text-gold" /> {lastUpdated}
          </p>
          <p className="max-w-2xl text-sm font-sans text-ink-muted leading-relaxed">{intro}</p>
        </section>

        {/* Decorative dots */}
        <div aria-hidden className="absolute right-8 top-48 w-20 h-40 dot-grid opacity-30 pointer-events-none hidden lg:block" />

        {/* Policy sections */}
        <article className="max-w-3xl space-y-8 prose-literati">
          {sections.map(({ heading, body }) => (
            <section key={heading}>
              <h2 className="font-sans font-black text-sm uppercase tracking-widest text-ink mb-3">
                {heading}
              </h2>
              {Array.isArray(body) ? (
                <ul className="space-y-2">
                  {body.map((item, i) => (
                    <li key={i} className="flex gap-2 text-sm font-sans text-ink-muted leading-relaxed">
                      <span aria-hidden className="shrink-0">•</span> {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm font-sans text-ink-muted leading-relaxed">{body}</p>
              )}
            </section>
          ))}
        </article>

        {/* Related policy links */}
        {relatedLinks && relatedLinks.length > 0 && (
          <nav
            aria-label="Related policies"
            className="flex flex-wrap gap-4 pt-6 border-t border-border"
          >
            {relatedLinks.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="inline-flex items-center gap-1.5 border border-border text-xs font-sans font-bold uppercase tracking-widest px-5 py-2.5 hover:border-ink hover:bg-ink hover:text-white transition-colors"
              >
                {label} <ArrowUpRight size={12} />
              </Link>
            ))}
          </nav>
        )}
      </div>

      <CityScapeDecoration className="px-4" />
    </main>
  );
}
