import { cn } from "@/lib/utils";
import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  href?: string;
  className?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
  external?: boolean;
  "aria-label"?: string;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-ink text-white hover:bg-ink-muted active:scale-[0.98]",
  outline:
    "border border-ink text-ink bg-transparent hover:bg-ink hover:text-white active:scale-[0.98]",
  ghost:
    "text-ink hover:underline underline-offset-4 bg-transparent",
};

const sizes: Record<Size, string> = {
  sm: "text-xs px-3 py-1.5 tracking-widest",
  md: "text-xs px-5 py-2.5 tracking-widest",
  lg: "text-sm px-7 py-3.5 tracking-widest",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  className,
  type = "button",
  onClick,
  disabled,
  external,
  "aria-label": ariaLabel,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center gap-2 font-sans font-semibold uppercase transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2",
    variants[variant],
    sizes[size],
    disabled && "opacity-50 pointer-events-none",
    className
  );

  if (href) {
    const externalProps = external
      ? { target: "_blank", rel: "noopener noreferrer" }
      : {};
    return (
      <Link href={href} className={classes} aria-label={ariaLabel} {...externalProps}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
