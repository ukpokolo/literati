import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import BackLink from "@/components/ui/BackLink";
import CityScapeDecoration from "@/components/ui/CityScapeDecoration";
import { SUBMISSION_TYPES } from "@/lib/data";
import Sparkle from "@/components/ui/Sparkle";

export const metadata: Metadata = { title: "Submissions — Write With Us" };

const FORMATTING_RULES = [
  "All written submissions should be in a standard font (Times New Roman, Arial, or Calibri), 12-point size, double-spaced.",
  "Include a brief bio (50–100 words) and cover letter with your submission.",
  "For images, submit high-resolution files (300 dpi minimum) in JPEG or TIFF format.",
  "Please remove all identifying information from the manuscript itself for blind review.",
  "We accept simultaneous submissions, but please notify us immediately if your work is accepted elsewhere.",
];

export default function SubmissionsPage() {
  return (
    <main>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
        <BackLink href="/" />

        {/* Hero */}
        <section aria-labelledby="submissions-heading">
          <h1
            id="submissions-heading"
            className="font-serif font-black leading-tight mb-6"
            style={{ fontSize: "clamp(2.5rem, 7vw, 5.5rem)" }}
          >
            <Sparkle className="text-gold mr-3" />
            <span className="text-gold">WRITE</span>{" "}
            <span className="text-ink">WITH US</span>
          </h1>
          <div className="max-w-2xl space-y-4 text-sm font-sans text-ink-muted leading-relaxed">
            <p>
              Literati welcomes submissions from writers and artists at all stages of their careers.
              We&apos;re particularly interested in work that pushes boundaries, explores the human
              experience in fresh ways, and represents diverse perspectives.
            </p>
            <p>
              Before submitting, we strongly recommend that you familiarise yourself with our
              publication by reading recent issues to get a sense of the work we publish.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 mt-8">
            {["Guidelines", "Process", "FAQ"].map((label) => (
              <a
                key={label}
                href={`#${label.toLowerCase()}`}
                className="inline-flex items-center gap-1.5 border border-ink bg-ink text-cream text-xs font-sans font-bold uppercase tracking-widest px-5 py-3 hover:bg-ink-muted transition-colors"
              >
                {label} <ArrowUpRight size={12} />
              </a>
            ))}
          </div>
        </section>

        {/* Submission Guidelines */}
        <section id="guidelines" aria-labelledby="guidelines-heading">
          {/* Decorative circles */}
          <div className="relative">
            <div aria-hidden className="absolute -right-8 -top-8 w-36 h-36 border border-border rounded-full pointer-events-none" />
            <div aria-hidden className="absolute -right-2 top-4 w-7 h-7 bg-gold/60 rounded-full pointer-events-none" />
          </div>

          <h2
            id="guidelines-heading"
            className="font-serif font-black text-center text-3xl md:text-4xl text-ink mb-10"
          >
            <span className="text-gold">SUBMISSION</span> GUIDELINES
          </h2>

          <div className="space-y-6 max-w-3xl mx-auto">
            {SUBMISSION_TYPES.map((type) => (
              <div
                key={type.category}
                className="border border-border p-6 space-y-4"
              >
                <h3 className="font-sans font-bold text-sm uppercase tracking-widest text-ink">
                  {type.category}
                </h3>
                <p className="text-sm font-sans text-ink-muted">{type.description}</p>
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div>
                    <p className="text-xs font-sans font-bold uppercase tracking-widest text-ink mb-1">
                      Deadline
                    </p>
                    <p className="text-xs font-sans text-ink-muted">• {type.deadline}</p>
                  </div>
                  <div>
                    <p className="text-xs font-sans font-bold uppercase tracking-widest text-ink mb-1">
                      Response Time
                    </p>
                    <p className="text-xs font-sans text-ink-muted">• {type.responseTime}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Formatting Guidelines */}
        <section id="process" aria-labelledby="formatting-heading" className="relative">
          <div aria-hidden className="absolute left-0 top-8 w-24 h-24 dot-grid opacity-40 pointer-events-none" />
          <div aria-hidden className="absolute right-0 bottom-0 w-24 h-24 dot-grid opacity-40 pointer-events-none" />

          <h2
            id="formatting-heading"
            className="font-serif font-black text-center text-3xl md:text-4xl text-ink mb-10"
          >
            <span className="text-gold">FORMATTING</span> GUIDELINES
          </h2>

          <ul className="max-w-3xl mx-auto space-y-4">
            {FORMATTING_RULES.map((rule, i) => (
              <li key={i} className="flex gap-3 text-sm font-sans text-ink-muted leading-relaxed">
                <Sparkle className="text-gold shrink-0 mt-0.5" />
                {rule}
              </li>
            ))}
          </ul>
        </section>

        {/* CTA */}
        <section
          className="text-center py-12 space-y-4"
          aria-labelledby="submit-cta-heading"
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <Sparkle className="text-gold text-2xl" />
            <h2 id="submit-cta-heading" className="font-serif font-black text-2xl text-ink">
              READY TO{" "}
              <span className="text-gold">WRITE WITH US?</span>
            </h2>
          </div>
          <div className="w-24 h-0.5 bg-ink mx-auto" />
          <p className="text-sm font-sans text-ink-muted max-w-sm mx-auto">
            We use a streamlined submission process to make it easy for you to share your work
            with us.
          </p>
          <a
            href="mailto:submissions@literati.com.ng"
            className="inline-flex items-center gap-2 bg-ink text-cream text-xs font-sans font-bold uppercase tracking-widest px-8 py-4 hover:bg-ink-muted transition-colors"
          >
            Submit Your Work
          </a>
        </section>
      </div>

      <CityScapeDecoration className="px-4" />
    </main>
  );
}
