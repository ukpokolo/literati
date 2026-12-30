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

export default function Footer() {
  return (
    <footer className="bg-night text-white" aria-label="Site footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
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
            <p className="text-xs font-sans text-white/30 text-center sm:text-right">
              ALL RIGHTS RESERVED © THE PUBLIC KNOWLEDGE COMPANY 2016–2026
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
