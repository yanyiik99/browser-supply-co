"use client";

import { testimonials } from "@/data/testimonials";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeader from "@/components/ui/SectionHeader";
import StarRating from "@/components/ui/StarRating";
import ButtonAction from "@/components/ui/ButtonAction";
import { ArrowRight } from "lucide-react";

function TestimonialCard({ testimonial, delay = 0 }: { testimonial: (typeof testimonials)[0]; delay?: number }) {
  return (
    <FadeIn delay={delay}>
      <div className="flex flex-col gap-5 p-7 h-full border border-white/8 bg-[#0a0a0a]">
        {/* Stars */}
        <StarRating size="sm" />

        {/* Quote — no quotation marks, matching the image */}
        <p className="text-base text-white leading-snug flex-1">{testimonial.quote}</p>

        {/* Author */}
        <div className="flex items-center gap-3 pt-2 ">
          <div className={`size-8 rounded-full ${testimonial.avatarColor} shrink-0 flex items-center justify-center text-xs font-bold text-white`}>{testimonial.author[0]}</div>
          <p className="text-sm font-medium text-white/70">{testimonial.author}</p>
        </div>
      </div>
    </FadeIn>
  );
}

export default function TestimonialsSection() {
  // 9 testimonials for a clean 3×3 grid
  const grid = testimonials.slice(0, 9);

  return (
    <section className="bg-black pt-28 px-5 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <FadeIn className="flex items-end justify-between mb-12">
          <SectionHeader eyebrow="Has anyone else tried it?" title="Trusted by 2k+ customers around the globe." titleClassName="max-w-2xl" />
          <ButtonAction href="/live-examples" size="sm" className="hidden md:inline-flex shrink-0 ml-8">
            See real customer websites
            <ArrowRight className="size-3.5" />
          </ButtonAction>
        </FadeIn>

        {/* 3-column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border border-white/8">
          {grid.map((t, i) => (
            <TestimonialCard key={t.id} testimonial={t} delay={i * 0.05} />
          ))}
        </div>
      </div>
    </section>
  );
}
