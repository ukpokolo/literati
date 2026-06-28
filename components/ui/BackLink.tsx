import Link from "next/link";
import { ChevronLeft } from "lucide-react";

interface BackLinkProps {
  href: string;
  label?: string;
}

export default function BackLink({ href, label = "Back to Home" }: BackLinkProps) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold uppercase tracking-widest text-ink-muted hover:text-ink transition-colors"
    >
      <ChevronLeft size={14} />
      {label}
    </Link>
  );
}
