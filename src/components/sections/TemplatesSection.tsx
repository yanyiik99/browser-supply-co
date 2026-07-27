"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { templates } from "@/data/templates";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeader from "@/components/ui/SectionHeader";
import ButtonAction from "../ui/ButtonAction";

function TemplateCard({ template }: { template: (typeof templates)[0] }) {
  return (
    <Link href={template.href} className="group block">
      {/* Card preview */}
      <div className={`relative aspect-4/3 rounded-2xl overflow-hidden bg-linear-to-br ${template.gradient} mb-3 transition-transform duration-300 group-hover:scale-[1.02]`}>
        {/* Browser chrome */}
        <div className={`absolute top-0 left-0 right-0 h-7 flex items-center px-3 gap-1.5 ${template.darkCard ? "bg-black/20" : "bg-black/5"}`}>
          <div className={`size-2 rounded-full ${template.darkCard ? "bg-white/20" : "bg-black/15"}`} />
          <div className={`size-2 rounded-full ${template.darkCard ? "bg-white/15" : "bg-black/10"}`} />
          <div className={`size-2 rounded-full ${template.darkCard ? "bg-white/10" : "bg-black/8"}`} />
          <div className={`ml-2 h-3 flex-1 max-w-30 rounded-sm ${template.darkCard ? "bg-white/10" : "bg-black/8"}`} />
        </div>

        {/* New badge */}
        {template.badge && (
          <span className={`absolute top-10 right-3 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${template.darkCard ? "bg-blue-500 text-white" : "bg-blue-500 text-white"}`}>{template.badge}</span>
        )}

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <p className={`text-[10px] font-medium uppercase tracking-widest mb-1 ${template.darkCard ? "text-white/40" : "text-black/40"}`}>{template.category}</p>
          <p className={`text-sm font-bold leading-snug ${template.textColor}`}>{template.tagline}</p>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Card info */}
      <div className="flex items-center justify-between px-1">
        <div>
          <p className="text-2xl font-semibold text-white mb-4">{template.name}</p>
          <div className="flex items-center gap-4">
            <p className="text-xs text-white/40">{template.category}</p>
            <span className="text-sm font-medium text-white/70">${template.price}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function TemplatesSection() {
  return (
    <section className="bg-black py-24 px-5 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <FadeIn className="flex items-end justify-between mb-12">
          <SectionHeader eyebrow="Which template is for me?" title="Premium templates built to drive results." titleClassName="text-[clamp(1.75rem,3.5vw,2.75rem)] max-w-xl" />
          <ButtonAction href="/templates" size="md" className="hidden md:inline-flex">
            View all
          </ButtonAction>

          {/* <Link href="/templates" className="hidden md:inline-flex items-center gap-2 text-sm font-medium text-white/60 hover:text-white transition-colors shrink-0 ml-8">
            View all <ArrowRight className="size-4" />
          </Link> */}
        </FadeIn>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {templates.slice(0, 3).map((template, i) => (
            <FadeIn key={template.id} delay={i * 0.08}>
              <TemplateCard template={template} />
            </FadeIn>
          ))}
        </div>

        {/* Mobile view all */}
        <FadeIn delay={0.4} className="mt-10 text-center md:hidden">
          <Link href="/templates" className="inline-flex items-center gap-2 text-sm font-medium text-white/60 hover:text-white transition-colors">
            View all templates <ArrowRight className="size-4" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
