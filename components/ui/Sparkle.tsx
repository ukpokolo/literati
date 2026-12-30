/** Decorative four-point sparkle. Sized to the text around it and drawn in its colour.
 *  An SVG rather than a symbol character, which phones turn into a green emoji. */
export default function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`inline-block size-[1em] shrink-0 align-[-0.125em] ${className}`}
    >
      <path d="M12 1c.9 6.6 4.4 10.1 11 11-6.6.9-10.1 4.4-11 11-.9-6.6-4.4-10.1-11-11 6.6-.9 10.1-4.4 11-11Z" />
    </svg>
  );
}
