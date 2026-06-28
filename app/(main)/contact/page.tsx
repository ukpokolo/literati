"use client";
import { useState } from "react";
import BackLink from "@/components/ui/BackLink";
import CityScapeDecoration from "@/components/ui/CityScapeDecoration";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    // WordPress / REST API hook — swap endpoint when CMS is live
    await new Promise((r) => setTimeout(r, 900));
    setStatus("success");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <main>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-14">
        <BackLink href="/" />

        {/* Heading */}
        <section aria-labelledby="contact-heading">
          <h1
            id="contact-heading"
            className="font-serif font-black leading-tight mb-6"
            style={{ fontSize: "clamp(2.5rem, 7vw, 5rem)" }}
          >
            <span aria-hidden className="text-gold mr-3">✳</span>
            <span className="text-gold">CONTACT</span>{" "}
            <span className="text-ink">US</span>
          </h1>
          <p className="max-w-2xl text-sm font-sans text-ink-muted leading-relaxed">
            We'd love to hear from you! Whether you have questions, feedback, or simply want to
            connect with us, this is the place to reach out. Fill out the contact form below or use
            the provided email and social media links to get in touch. Your thoughts and suggestions
            help us improve and create content that truly resonates with our community.
          </p>
        </section>

        {/* Form + illustration */}
        <section
          aria-labelledby="form-heading"
          className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start"
        >
          <div>
            <h2
              id="form-heading"
              className="font-serif font-black text-2xl md:text-3xl text-ink mb-2"
            >
              <span className="text-gold">CONTACT</span> US &amp; WE CAN
              <br />
              WORK TOGETHER
            </h2>
            <p className="text-sm font-sans text-ink-muted mb-8">
              For longer enquiries, please send an email to{" "}
              <a
                href="mailto:info@literati.com.ng"
                className="text-gold underline underline-offset-4"
              >
                info@literati.com.ng
              </a>
              . Otherwise, you can reach us directly by filling out the form below:
            </p>

            {status === "success" ? (
              <div className="border border-gold bg-gold/10 px-6 py-8 text-center space-y-2">
                <p className="text-gold text-2xl" aria-live="polite">✓</p>
                <p className="font-serif font-bold text-lg text-ink">Message sent!</p>
                <p className="text-sm font-sans text-ink-muted">
                  We'll get back to you within 2–3 business days.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-4 text-xs font-sans font-bold uppercase tracking-widest text-ink border border-ink px-5 py-2 hover:bg-ink hover:text-white transition-colors"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-4"
                aria-label="Contact form"
              >
                <div>
                  <label htmlFor="name" className="sr-only">Your Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    required
                    className="w-full border border-border px-4 py-3 text-sm font-sans text-ink placeholder:text-ink-light bg-white focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="sr-only">Your Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Your Email"
                    required
                    className="w-full border border-border px-4 py-3 text-sm font-sans text-ink placeholder:text-ink-light bg-white focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="sr-only">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Your Message"
                    required
                    rows={6}
                    className="w-full border border-border px-4 py-3 text-sm font-sans text-ink placeholder:text-ink-light bg-white focus:outline-none focus:border-gold transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="bg-ink text-white text-xs font-sans font-bold uppercase tracking-widest px-8 py-3 hover:bg-ink-muted transition-colors disabled:opacity-60"
                >
                  {status === "loading" ? "Sending…" : "Submit Message"}
                </button>
              </form>
            )}
          </div>

          {/* Illustration side */}
          <div className="relative hidden lg:flex justify-center">
            <div aria-hidden className="absolute right-0 top-0 w-32 h-32 border border-border rounded-full" />
            <div aria-hidden className="absolute right-10 top-10 w-8 h-8 bg-gold/60 rounded-full" />
            <div className="relative z-10 w-72 h-80 bg-cream-dark rounded-sm flex items-center justify-center overflow-hidden">
              {/* Placeholder for the happy woman illustration from the design */}
              <div className="text-center space-y-2 px-6">
                <p className="text-4xl">😊</p>
                <p className="font-serif font-bold text-ink text-lg">We're here!</p>
                <p className="text-xs font-sans text-ink-muted leading-relaxed">
                  Our team typically responds within 2–3 business days.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Dot decorations */}
        <div aria-hidden className="flex gap-8">
          <div className="w-20 h-16 dot-grid opacity-40" />
        </div>
      </div>

      <CityScapeDecoration className="px-4" />
    </main>
  );
}
