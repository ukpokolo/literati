import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 space-y-6">
      <p className="font-serif font-black text-8xl text-gold/30 select-none">404</p>
      <h1 className="font-serif font-black text-3xl text-ink">Page Not Found</h1>
      <p className="text-sm font-sans text-ink-muted max-w-xs leading-relaxed">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-ink text-white text-xs font-sans font-bold uppercase tracking-widest px-6 py-3 hover:bg-ink-muted transition-colors"
      >
        Back to Home
      </Link>
    </main>
  );
}
