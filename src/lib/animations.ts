import type { Variants } from "framer-motion";

// ── Ease constant ──────────────────────────────────────────
// Using `as const` so TypeScript narrows to the literal "easeOut"
// instead of widening to string, which is what caused the Variants errors.
export const EASE_OUT = "easeOut" as const;

// ── Primitive variants ─────────────────────────────────────

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -24 },
  show: { opacity: 1, x: 0 },
};

export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 24 },
  show: { opacity: 1, x: 0 },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1 },
};

// ── Stagger helpers ────────────────────────────────────────

/**
 * Container variant that staggers its children.
 * @param stagger - delay between each child (seconds)
 * @param initialDelay - delay before the first child starts
 */
export function makeStaggerContainer(stagger = 0.1, initialDelay = 0.15): Variants {
  return {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: initialDelay } },
  };
}

/** Pair with makeStaggerContainer — individual child item. */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};
