"use client";

import { motion } from "framer-motion";
import { templates } from "@/data/templates";
import StarRating from "@/components/ui/StarRating";
import ButtonAction from "@/components/ui/ButtonAction";
import FramerBadge from "@/components/ui/FramerBadge";
import { makeStaggerContainer, staggerItem, EASE_OUT } from "@/lib/animations";

/* ─── Avatar group placeholder ─── */
const avatarColors = ["bg-blue-500", "bg-purple-500", "bg-green-500", "bg-orange-500"];

function AvatarGroup() {
  return (
    <div className="flex items-center -space-x-3">
      {avatarColors.map((color, i) => (
        <div key={i} className={`size-7 rounded-full ${color} border-2 border-black ring-0 overflow-hidden flex items-center justify-center text-[10px] font-bold text-white`}>
          {String.fromCharCode(65 + i)}
        </div>
      ))}
    </div>
  );
}

/* ─── Template preview card (hero background) ─── */
function TemplatePreviewCard({ template }: { template: (typeof templates)[0] }) {
  return (
    <div className={`relative aspect-3/2 rounded-sm overflow-hidden bg-linear-to-br ${template.gradient} flex flex-col p-4`}>
      {/* Fake browser bar */}
      <div className={`flex items-center gap-1 mb-3 ${template.darkCard ? "opacity-30" : "opacity-20"}`}>
        <div className="size-2 rounded-full bg-current opacity-60" />
        <div className="size-2 rounded-full bg-current opacity-40" />
        <div className="size-2 rounded-full bg-current opacity-30" />
      </div>

      {/* Badge */}
      {template.badge && <span className={`absolute top-3 right-3 text-[9px] font-semibold px-2 py-0.5 rounded-full ${template.darkCard ? "bg-white/15 text-white/80" : "bg-black/10 text-black/60"}`}>{template.badge}</span>}

      <div className="mt-auto">
        <p className={`text-[10px] font-medium uppercase tracking-wider mb-1 ${template.darkCard ? "text-white/40" : "text-black/40"}`}>{template.category}</p>
        <p className={`text-sm font-bold leading-tight ${template.textColor}`}>{template.tagline}</p>
      </div>
    </div>
  );
}

/* ─── Hero Section ─────────────────────────── */
export default function HeroSection() {
  const containerVariants = makeStaggerContainer(0.1, 0.2);

  return (
    <section className="relative bg-black overflow-hidden">
      {/* ── Hero text area ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 pt-32 pb-12">
        <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-4xl">
          {/* Badge */}
          <FramerBadge label="Framer Templates" animate />

          {/* Heading */}
          <motion.h1 variants={staggerItem} transition={{ duration: 0.6, ease: EASE_OUT }} className="font-display text-[clamp(2.75rem,6vw,5.5rem)] font-extrabold leading-[1.05] tracking-tight text-white mb-10">
            No back-and-forth with AI. <br className="hidden sm:block" />
            Pick, edit, publish.
          </motion.h1>
        </motion.div>
      </div>
      <div className="max-w-7xl mx-auto px-5 md:px-8 pb-12">
        {/* CTAs + Rating */}
        <motion.div variants={staggerItem} transition={{ duration: 0.6, ease: EASE_OUT }} className="flex flex-wrap justify-between items-center gap-4">
          <div className="flex flex-wrap gap-3">
            <ButtonAction href="/templates">Pick your template</ButtonAction>
            <ButtonAction href="https://browsersupply.typeform.com/template-quiz" external variant="secondary">
              Or get matched with the perfect one
            </ButtonAction>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2.5 ml-1">
            <AvatarGroup />
            <div className="flex items-center gap-1.5">
              <StarRating count={1} size="sm" />
              <span className="text-xs font-semibold text-white/80 uppercase tracking-wider">Rated 4.92/5</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── Gradient fade ── */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-linear-to-t from-black to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-48 bg-linear-to-b from-black to-transparent z-10 pointer-events-none" />

      {/* ── Template preview grid ── */}
      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.5, ease: EASE_OUT }} className="relative z-0 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-3  pb-8">
        {templates.map((tpl) => (
          <TemplatePreviewCard key={tpl.id} template={tpl} />
        ))}
      </motion.div>
    </section>
  );
}
