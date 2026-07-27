"use client";

import { testimonials } from "@/data/testimonials";
import FadeIn from "@/components/ui/FadeIn";
import StarRating from "@/components/ui/StarRating";

export default function FeaturedTestimonialSection() {
  const featured = testimonials[0];

  return (
    <section className="bg-black py-32 px-5 md:px-8 flex items-center justify-center">
      <div className="max-w-2xl mx-auto text-center">
        <FadeIn>
          <StarRating size="lg" className="justify-center mb-8" />

          <blockquote className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-bold text-white leading-snug mb-8">&ldquo;{featured.quote}&rdquo;</blockquote>

          <div className="flex items-center justify-center gap-3">
            <div className={`size-10 rounded-full ${featured.avatarColor} flex items-center justify-center text-sm font-bold text-white`}>{featured.author[0]}</div>
            <p className="text-sm font-semibold text-white/80">{featured.author}</p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
