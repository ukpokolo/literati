"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, X, Menu } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Journal", href: "/journals" },
  { label: "Letters", href: "/letters" },
  { label: "Poetry", href: "/poetry" },
  { label: "Images", href: "/images" },
  { label: "Join Our Team", href: "/join" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-cream border-b border-border transition-shadow",
        scrolled && "shadow-sm"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <Link
            href="/"
            className="font-serif font-black text-xl text-ink tracking-tight shrink-0"
            aria-label="Literati home"
          >
            Literati
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Main navigation" className="hidden lg:block">
            <ul className="flex items-center gap-6">
              {NAV_LINKS.map(({ label, href }) => {
                const isActive =
                  href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      className={cn(
                        "text-xs font-sans font-medium uppercase tracking-wider transition-colors hover:text-gold",
                        isActive
                          ? "text-ink underline underline-offset-4 decoration-gold decoration-2"
                          : "text-ink-muted"
                      )}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Search toggle */}
            <button
              aria-label={searchOpen ? "Close search" : "Open search"}
              onClick={() => setSearchOpen((v) => !v)}
              className="p-2 text-ink hover:text-gold transition-colors"
            >
              {searchOpen ? <X size={16} /> : <Search size={16} />}
            </button>

            {/* Desktop auth */}
            <div className="hidden sm:flex items-center gap-2">
              <Link
                href="/login"
                className="text-xs font-sans font-semibold text-ink uppercase tracking-widest px-3 py-1.5 border border-transparent hover:border-border transition-colors"
              >
                Login ↓
              </Link>
              <Link
                href="/subscribe"
                className="text-xs font-sans font-semibold text-white bg-ink uppercase tracking-widest px-4 py-2 hover:bg-ink-muted transition-colors"
              >
                Subscribe
              </Link>
            </div>

            {/* Hamburger */}
            <button
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
              className="p-2 text-ink lg:hidden"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="py-3 border-t border-border">
            <form
              role="search"
              onSubmit={(e) => {
                e.preventDefault();
                if (searchQuery.trim()) {
                  window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
                }
              }}
            >
              <label htmlFor="site-search" className="sr-only">
                Search articles
              </label>
              <input
                id="site-search"
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles…"
                className="w-full bg-transparent text-sm font-sans text-ink placeholder:text-ink-light focus:outline-none"
              />
            </form>
          </div>
        )}
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden bg-cream border-t border-border"
        >
          <ul className="flex flex-col py-4 px-4 gap-1">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="block py-2.5 text-sm font-sans font-medium uppercase tracking-wider text-ink-muted hover:text-ink"
                >
                  {label}
                </Link>
              </li>
            ))}
            <li className="pt-3 flex gap-2">
              <Link
                href="/login"
                className="text-xs font-sans font-semibold text-ink uppercase tracking-widest px-4 py-2 border border-border"
              >
                Login
              </Link>
              <Link
                href="/subscribe"
                className="text-xs font-sans font-semibold text-white bg-ink uppercase tracking-widest px-4 py-2"
              >
                Subscribe
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
