import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import BackLink from "@/components/ui/BackLink";
import CityScapeDecoration from "@/components/ui/CityScapeDecoration";
import { JOB_OPENINGS } from "@/lib/data";
import type { JobOpening } from "@/types";
import Sparkle from "@/components/ui/Sparkle";

export const metadata: Metadata = { title: "Join Our Team" };

function JobCard({ job }: { job: JobOpening }) {
  return (
    <article className="border border-border p-6 space-y-5">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <h3 className="font-sans font-black text-base text-ink uppercase tracking-wide">
          {job.title}
        </h3>
        <div className="flex gap-2 shrink-0">
          <span className="border border-border text-xs font-sans font-semibold px-3 py-1 text-ink-muted">
            {job.type}
          </span>
          <span className="border border-border text-xs font-sans font-semibold px-3 py-1 text-ink-muted">
            {job.location}
          </span>
        </div>
      </div>

      <p className="text-sm font-sans text-ink-muted leading-relaxed">{job.description}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <p className="text-xs font-sans font-black uppercase tracking-widest text-ink mb-2">
            Responsibilities
          </p>
          <ul className="space-y-1">
            {job.responsibilities.map((r) => (
              <li key={r} className="flex gap-2 text-xs font-sans text-ink-muted leading-relaxed">
                <span aria-hidden className="shrink-0">•</span> {r}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-sans font-black uppercase tracking-widest text-ink mb-2">
            Requirements
          </p>
          <ul className="space-y-1">
            {job.requirements.map((r) => (
              <li key={r} className="flex gap-2 text-xs font-sans text-ink-muted leading-relaxed">
                <span aria-hidden className="shrink-0">•</span> {r}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <a
          href="mailto:jobs@literati.com.ng"
          className="inline-flex items-center gap-1.5 border border-ink text-xs font-sans font-bold uppercase tracking-widest px-5 py-2.5 hover:bg-ink hover:text-white transition-colors"
        >
          Apply for this position <ArrowUpRight size={12} />
        </a>
      </div>
    </article>
  );
}

export default function JoinPage() {
  return (
    <main>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
        <BackLink href="/" />

        {/* Hero */}
        <section aria-labelledby="join-heading">
          <h1
            id="join-heading"
            className="font-serif font-black leading-tight mb-6"
            style={{ fontSize: "clamp(2rem, 6vw, 4.5rem)" }}
          >
            <Sparkle className="text-gold mr-3" />
            <span className="text-gold">WHY</span>{" "}
            <span className="text-ink">JOIN LITERATI</span>
          </h1>
          <p className="max-w-2xl text-sm font-sans text-ink-muted leading-relaxed mb-8">
            At Literati, we&apos;re building more than just a literary magazine — we&apos;re cultivating a
            community where creativity, critical thinking, and cultural engagement flourish. Our
            team members are passionate about literature and committed to elevating diverse voices
            and innovative writing. We value collaboration, inclusivity, and fresh perspectives.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#opportunities"
              className="inline-flex items-center gap-1.5 border border-ink text-xs font-sans font-bold uppercase tracking-widest px-5 py-3 hover:bg-ink hover:text-white transition-colors"
            >
              Explore Opportunities <ArrowUpRight size={12} />
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-1.5 bg-ink text-white text-xs font-sans font-bold uppercase tracking-widest px-5 py-3 hover:bg-ink-muted transition-colors"
            >
              Contact Us
            </a>
          </div>
        </section>

        {/* Current Opportunities */}
        <section id="opportunities" aria-labelledby="opportunities-heading" className="relative">
          {/* Decorative */}
          <div aria-hidden className="absolute -right-4 top-0 w-36 h-36 border border-border rounded-full pointer-events-none" />
          <div aria-hidden className="absolute -right-0 top-12 w-8 h-8 bg-gold/60 rounded-full pointer-events-none" />

          <h2
            id="opportunities-heading"
            className="font-serif font-black text-center text-3xl md:text-4xl text-ink mb-10"
          >
            <span className="text-gold">CURRENT</span> OPPORTUNITIES
          </h2>

          <div className="space-y-6 max-w-4xl mx-auto">
            {JOB_OPENINGS.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </section>

        {/* Dot decorations */}
        <div aria-hidden className="flex justify-between pointer-events-none">
          <div className="w-20 h-20 dot-grid opacity-40" />
          <div className="w-8 h-8 bg-gold/60 rounded-full self-end" />
        </div>
      </div>

      <CityScapeDecoration className="px-4" />
    </main>
  );
}
