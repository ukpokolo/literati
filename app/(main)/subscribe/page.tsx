import type { Metadata } from "next";
import NewsletterForm from "@/components/ui/NewsletterForm";
import BackLink from "@/components/ui/BackLink";
import Sparkle from "@/components/ui/Sparkle";

export const metadata: Metadata = { title: "Subscribe" };

const BENEFITS = [
  "Daily curated articles from our Journals, Poetry, Letters & Images sections",
  "Early access to new features and content series",
  "Exclusive writing prompts delivered to your inbox",
  "Community event invitations and contributor spotlights",
  "Zero spam — unsubscribe any time, no questions asked",
];

export default function SubscribePage() {
  return (
    <main>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 space-y-10">
        <BackLink href="/" />

        <div className="space-y-4">
          <h1 className="font-serif font-black text-4xl md:text-5xl text-ink leading-tight">
            Stay in the{" "}
            <span className="text-gold">loop.</span>
          </h1>
          <p className="text-sm font-sans text-ink-muted leading-relaxed">
            Join thousands of readers who get the best of Literati delivered straight to their
            inbox. No noise — just the stories, poems, and perspectives worth your time.
          </p>
        </div>

        <ul className="space-y-3">
          {BENEFITS.map((b) => (
            <li key={b} className="flex gap-3 text-sm font-sans text-ink-muted leading-relaxed">
              <Sparkle className="text-gold shrink-0" />
              {b}
            </li>
          ))}
        </ul>

        <div className="border-t border-border pt-8">
          <p className="text-xs font-sans font-bold uppercase tracking-widest text-ink-light mb-4">
            Your email address
          </p>
          <NewsletterForm variant="light" className="max-w-md" />
          <p className="text-xs font-sans text-ink-light mt-3">
            By subscribing you agree to our{" "}
            <a href="/privacy" className="underline hover:text-gold transition-colors">
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
