"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import { fadeInUp, fadeInLeft, fadeInRight, fadeIn, EASE_OUT } from "@/lib/animations";
import type { Variants } from "framer-motion";

type Direction = "up" | "left" | "right" | "none";

const VARIANTS: Record<Direction, Variants> = {
  up: fadeInUp,
  left: fadeInLeft,
  right: fadeInRight,
  none: fadeIn,
};

export interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  /** Seconds to delay the animation after entering view */
  delay?: number;
  duration?: number;
  direction?: Direction;
  /** Only animate once (default: true) */
  once?: boolean;
}

/**
 * Wraps children in a scroll-triggered fade/slide animation.
 * Replaces the repetitive useRef + useInView + motion.div pattern.
 */
export default function FadeIn({ children, className, delay = 0, duration = 0.6, direction = "up", once = true }: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, margin: "-80px 0px" });

  return (
    <motion.div ref={ref} variants={VARIANTS[direction]} initial="hidden" animate={inView ? "show" : "hidden"} transition={{ duration, ease: EASE_OUT, delay }} className={cn(className)}>
      {children}
    </motion.div>
  );
}
