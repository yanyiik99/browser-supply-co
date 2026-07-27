import { motion } from "framer-motion";
import { staggerItem, EASE_OUT } from "@/lib/animations";

interface FramerBadgeProps {
  label: string;
  icon?: React.ReactNode;
  variant?: "framer" | "success";
  animate?: boolean;
}

function FramerIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z" />
    </svg>
  );
}

export default function FramerBadge({ label, icon, variant = "framer", animate = true }: FramerBadgeProps) {
  const content = (
    <span
      style={variant === "framer" ? { background: "radial-gradient(86% 150% at 47%, #668cff00 0%, #668cff80 100%)" } : {}}
      className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium tracking-wider uppercase backdrop-blur-sm rounded-sm border ${
        variant === "framer" ? "text-white/80 border-[#668cff40]" : "text-white/80 border-emerald-500/30 bg-emerald-900/40"
      }`}
    >
      {variant === "framer" && !icon && <FramerIcon className="size-3.5 text-[#668cff] shrink-0" />}
      {label}
    </span>
  );

  if (!animate) {
    return <div className="mb-8">{content}</div>;
  }

  return (
    <motion.div variants={staggerItem} transition={{ duration: 0.6, ease: EASE_OUT }} className="mb-8">
      {content}
    </motion.div>
  );
}
