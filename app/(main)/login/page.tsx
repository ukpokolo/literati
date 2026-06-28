"use client";
import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // WordPress JWT auth endpoint — wire up when CMS is live
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
  };

  return (
    <main className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="w-full max-w-sm space-y-8">
        <div className="text-center space-y-2">
          <Link href="/" className="font-serif font-black text-3xl text-ink">
            Literati
          </Link>
          <p className="text-sm font-sans text-ink-muted">Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4" aria-label="Login form">
          <div>
            <label htmlFor="login-email" className="text-xs font-sans font-bold uppercase tracking-widest text-ink-light block mb-1.5">
              Email
            </label>
            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={form.email}
              onChange={handleChange}
              className="w-full border border-border px-4 py-3 text-sm font-sans text-ink bg-white placeholder:text-ink-light focus:outline-none focus:border-gold transition-colors"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label htmlFor="login-password" className="text-xs font-sans font-bold uppercase tracking-widest text-ink-light">
                Password
              </label>
              <a href="#" className="text-xs font-sans text-gold hover:underline">
                Forgot password?
              </a>
            </div>
            <input
              id="login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              value={form.password}
              onChange={handleChange}
              className="w-full border border-border px-4 py-3 text-sm font-sans text-ink bg-white placeholder:text-ink-light focus:outline-none focus:border-gold transition-colors"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-ink text-white text-xs font-sans font-bold uppercase tracking-widest py-3.5 hover:bg-ink-muted transition-colors disabled:opacity-60"
          >
            {loading ? "Signing in…" : "Sign In"}
          </button>
        </form>

        <p className="text-center text-xs font-sans text-ink-muted">
          Don&apos;t have an account?{" "}
          <Link href="/subscribe" className="text-gold hover:underline font-semibold">
            Subscribe
          </Link>
        </p>
      </div>
    </main>
  );
}
