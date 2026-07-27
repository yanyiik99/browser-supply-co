"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { templates } from "@/data/templates";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeader from "../ui/SectionHeader";
import ButtonAction from "../ui/ButtonAction";
import { EASE_OUT } from "@/lib/animations";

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

export default function QuizSection() {
  return (
    <div className="relative z-10 ">
      {/* ── Template preview grid ── */}
      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.5, ease: EASE_OUT }} className="relative z-0 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-3 pb-8 ">
        {templates.map((tpl) => (
          <TemplatePreviewCard key={tpl.id} template={tpl} />
        ))}
      </motion.div>
      <div
        className="absolute top-0 left-0 right-0 h-screen z-10 pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(#000 10%, #0000 100%), linear-gradient(#0000 0%, #000 121%)",
        }}
      />
      <section className=" py-4 px-5 md:px-8 relative z-10 -top-96">
        <div className="max-w-7xl flex flex-col md:flex-row mx-auto">
          <div className="flex justify-between max-w-2xl">
            <FadeIn className="mb-14 text-start ">
              <SectionHeader eyebrow="60-second quiz" title="Not sure which template is for you?" align="left" titleClassName="text-[clamp(1.75rem,3.5vw,2.75rem)] max-w-2xl" />
              <p className="text-white/85">Answer a few short questions and get matched with a website template perfect for your business, with 30% off.</p>
            </FadeIn>
          </div>
          <div className="w-100 flex items-center justify-end">
            <ButtonAction variant="primary" href="/quiz">
              Take the Quiz <ArrowRight />
            </ButtonAction>
          </div>
        </div>
      </section>
    </div>
  );
}
