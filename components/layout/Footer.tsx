import Link from "next/link";
import NewsletterForm from "@/components/ui/NewsletterForm";


const PAGES_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Journal", href: "/journals" },
  { label: "Letters", href: "/letters" },
  { label: "Poetry", href: "/poetry" },
  { label: "Images", href: "/images" },
  { label: "Join Our Team", href: "/join" },
];

const SERVICES_LINKS = [
  { label: "Submissions", href: "/submissions" },
  { label: "Write With Us", href: "/submissions" },
  { label: "Advertise", href: "/contact" },
];

const EXTRAS_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Plagiarism Policy", href: "/plagiarism" },
  { label: "Contact Us", href: "/contact" },
];

const SOCIAL_LINKS = [
  { label: "Facebook", href: "#", path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" },
  { label: "Twitter", href: "#", path: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" },
  { label: "Instagram", href: "#", path: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zm1.5-4.87h.01M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2z" },
  { label: "YouTube", href: "#", path: "M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58zM10 15.5v-7l6 3.5-6 3.5z" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white" aria-label="Site footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* CTA column */}
          <div className="space-y-4">
            <p className="text-sm font-sans text-white/70 leading-relaxed">
              Want to work with us?
            </p>
            <h3 className="font-serif font-bold text-2xl leading-tight">
              Request a call from our team.
            </h3>
            <div className="space-y-2">
              <input
                type="text"
                placeholder="Name"
                className="w-full bg-white/10 border border-white/20 px-3 py-2.5 text-sm font-sans text-white placeholder:text-white/40 focus:outline-none focus:border-gold"
                aria-label="Your name"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full bg-white/10 border border-white/20 px-3 py-2.5 text-sm font-sans text-white placeholder:text-white/40 focus:outline-none focus:border-gold"
                aria-label="Your email"
              />
              <button className="w-full bg-white text-ink text-xs font-sans font-bold uppercase tracking-widest py-3 hover:bg-cream transition-colors">
                Send a request
              </button>
            </div>
          </div>

          {/* Pages */}
          <div>
            <h4 className="text-xs font-sans font-bold uppercase tracking-widest text-white/50 mb-4">
              Pages
            </h4>
            <ul className="space-y-2.5">
              {PAGES_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm font-sans text-white/70 hover:text-white transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services + Extras */}
          <div className="space-y-8">
            <div>
              <h4 className="text-xs font-sans font-bold uppercase tracking-widest text-white/50 mb-4">
                Services
              </h4>
              <ul className="space-y-2.5">
                {SERVICES_LINKS.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm font-sans text-white/70 hover:text-white transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-sans font-bold uppercase tracking-widest text-white/50 mb-4">
                Extras
              </h4>
              <ul className="space-y-2.5">
                {EXTRAS_LINKS.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm font-sans text-white/70 hover:text-white transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact + Newsletter */}
          <div className="space-y-6">
            <div>
              <h4 className="text-xs font-sans font-bold uppercase tracking-widest text-white/50 mb-4">
                Contact Us
              </h4>
              <address className="not-italic space-y-1 text-sm font-sans text-white/70">
                <p>+1 (000) 000-00-78</p>
                <p>+1 (000) 000-00-78</p>
                <p>info@literati.com.ng</p>
                <p>Lagos, Nigeria</p>
              </address>
            </div>

            <div>
              <p className="text-xs font-sans text-white/50 mb-3 uppercase tracking-widest">
                Newsletter
              </p>
              <NewsletterForm variant="dark" />
            </div>

            <div className="flex gap-3 pt-2">
              {SOCIAL_LINKS.map(({ path, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/60 transition-colors"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d={path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Wordmark + bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/10">
          <p className="font-serif text-6xl font-black text-white/5 text-center select-none tracking-tight">
            Literati
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-4">
            <nav aria-label="Footer legal links">
              <ul className="flex flex-wrap gap-4 justify-center sm:justify-start">
                {[
                  { label: "Submissions", href: "/submissions" },
                  { label: "Contact Us", href: "/contact" },
                  { label: "Terms of Use", href: "/terms" },
                  { label: "Privacy Policy", href: "/privacy" },
                  { label: "Plagiarism Policy", href: "/plagiarism" },
                ].map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-xs font-sans text-white/40 hover:text-white/70 transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <p className="text-xs font-sans text-white/30 whitespace-nowrap">
              ALL RIGHTS RESERVED © THE PUBLIC KNOWLEDGE COMPANY 2016–2025
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
