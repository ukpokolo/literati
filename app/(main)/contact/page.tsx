"use client";
import { useState } from "react";
import BackLink from "@/components/ui/BackLink";
import CityScapeDecoration from "@/components/ui/CityScapeDecoration";
import Sparkle from "@/components/ui/Sparkle";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  // There's no mail server yet, so hand the message to the visitor's email app.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`);
    window.location.href = `mailto:info@literati.com.ng?subject=${subject}&body=${body}`;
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
            <Sparkle className="text-gold mr-3" />
            <span className="text-gold">CONTACT</span>{" "}
            <span className="text-ink">US</span>
          </h1>
          <p className="max-w-2xl text-sm font-sans text-ink-muted leading-relaxed">
            We&apos;d love to hear from you! Whether you have questions, feedback, or simply want to
            connect with us, this is the place to reach out. Fill out the contact form below or use
            the email address below to get in touch. Your thoughts and suggestions
            help us improve and create content that truly resonates with our community.
          </p>
        </section>

        {/* Form + illustration */}
        <section
          aria-labelledby="form-heading"
          className="max-w-xl"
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

            <form
              onSubmit={handleSubmit}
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
                  className="w-full border border-border px-4 py-3 text-sm font-sans text-ink placeholder:text-ink-light bg-surface focus:outline-none focus:border-gold transition-colors"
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
                  className="w-full border border-border px-4 py-3 text-sm font-sans text-ink placeholder:text-ink-light bg-surface focus:outline-none focus:border-gold transition-colors"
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
                  className="w-full border border-border px-4 py-3 text-sm font-sans text-ink placeholder:text-ink-light bg-surface focus:outline-none focus:border-gold transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="bg-ink text-cream text-xs font-sans font-bold uppercase tracking-widest px-8 py-3 hover:bg-ink-muted transition-colors"
              >
                Open in email app
              </button>
              <p className="text-xs font-sans text-ink-light">
                This opens your email app with the message ready to send.
              </p>
            </form>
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
