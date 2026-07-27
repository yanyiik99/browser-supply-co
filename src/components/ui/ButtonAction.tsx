import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ComponentPropsWithoutRef } from "react";

// ── Variant map ───────────────────────────────────────────

const variants = {
  primary: "bg-white text-black hover:bg-white/90 border border-transparent",
  secondary: "bg-transparent text-white border border-white/25 hover:bg-white/5",
  ghost: "bg-transparent text-white/70 border border-transparent hover:text-white hover:bg-white/5",
} as const;

const sizes = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
} as const;

// ── Types ─────────────────────────────────────────────────

type Variant = keyof typeof variants;
type Size = keyof typeof sizes;

interface BaseProps {
  variant?: Variant;
  size?: Size;
  /** Full-width block button */
  full?: boolean;
  className?: string;
  children: React.ReactNode;
}

/** Render as <Link> / <a> */
interface LinkProps extends BaseProps {
  href: string;
  /** Opens in a new tab and adds rel="noopener noreferrer" */
  external?: boolean;
  /** Disallow button-specific props when used as a link */
  type?: never;
  disabled?: never;
}

/** Render as <button> */
interface ButtonProps extends BaseProps, Omit<ComponentPropsWithoutRef<"button">, keyof BaseProps | "href"> {
  href?: never;
  external?: never;
}

type ButtonActionProps = LinkProps | ButtonProps;

// ── Component ─────────────────────────────────────────────

/**
 * Unified action button / link.
 *
 * Usage:
 *   <ButtonAction href="/templates">Pick your template</ButtonAction>
 *   <ButtonAction href="https://…" external variant="secondary">Quiz</ButtonAction>
 *   <ButtonAction variant="ghost" onClick={…}>Cancel</ButtonAction>
 */
export default function ButtonAction({ variant = "primary", size = "md", full = false, className, children, ...rest }: ButtonActionProps) {
  const base = cn(
    // Layout
    "inline-flex items-center justify-center gap-2",
    "rounded-full font-semibold",
    // Interaction
    "active:scale-95 transition-all duration-150",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50",
    "disabled:pointer-events-none disabled:opacity-50",
    // Variant + size
    variants[variant],
    sizes[size],
    full && "w-full",
    className,
  );

  if ("href" in rest && rest.href !== undefined) {
    const { href, external, ...linkRest } = rest as LinkProps;
    return (
      <Link href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className={base} {...(linkRest as object)}>
        {children}
      </Link>
    );
  }

  const { ...btnRest } = rest as ButtonProps;
  return (
    <button className={base} {...btnRest}>
      {children}
    </button>
  );
}
