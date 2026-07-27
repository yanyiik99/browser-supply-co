import { cn } from "@/lib/utils";

export interface SectionHeaderProps {
  /** Small uppercase label above the heading */
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  /** Extra classes applied only to the h2 */
  titleClassName?: string;
}

/**
 * Reusable section heading — eyebrow label + h2 + optional subtitle.
 * Wrap in <FadeIn> for scroll-triggered animation.
 */
export default function SectionHeader({ eyebrow, title, subtitle, align = "left", className, titleClassName }: SectionHeaderProps) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      <span
        style={{ background: "radial-gradient(86% 150% at 47%, #668cff00 0%, #668cff80 100%)" }}
        className="inline-flex items-center gap-2 px-3 py-1.5  text-xs font-medium tracking-wider uppercase text-white/80 border border-[#668cff40] rounded-sm backdrop-blur-sm"
      >
        <p className="text-xs text-[#8ea9fad9] uppercase tracking-widest font-semibold ">{eyebrow}</p>
      </span>
      <h2 className={cn("font-display mt-10 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-tight text-white", titleClassName)}>{title}</h2>
      {subtitle && <p className="mt-4 text-sm text-white/55 leading-relaxed">{subtitle}</p>}
    </div>
  );
}
