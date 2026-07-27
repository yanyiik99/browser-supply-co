"use client";

import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";
const MATT_VIDEO = "/videos/matt.mp4";

export default function SocialProofSection() {
  return (
    <section className="bg-black py-28 px-5 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Matt’s story */}
        <div className=" grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <FadeIn direction="left">
            <div className="relative aspect-4/3  overflow-hidden bg-linear-to-br from-amber-900 via-orange-900 to-stone-900 py-20">
              <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover">
                <source src={MATT_VIDEO} type="video/mp4" />
              </video>
            </div>
          </FadeIn>

          <FadeIn direction="right" delay={0.15}>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-6 leading-snug">Matt launched his new site in less than 1 hour.</h3>
            <div className="space-y-4 text-white/60 text-sm leading-relaxed">
              <p>From burning out on 12-hour gym shifts to running his own online coaching business, on his own terms.</p>
              <p>Matt had tried the agency route before. Thousands of dollars later, he had a terrible site and zero control over it.</p>
              <p>I showed him the right template. We sat in a café, he made the edits himself, and launched in 1 hour.</p>
              <p className="font-medium text-white/80">No design skills. No coding. Barely any laptop experience. Didn&apos;t need any.</p>
            </div>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link href="/templates/reformr" className="inline-flex items-center px-5 py-2.5 text-sm font-medium bg-white text-black rounded-full hover:bg-white/90 transition-colors">
                View template Matt used
              </Link>
              <Link href="/live-examples" className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-white border border-white/20 rounded-full hover:bg-white/5 transition-colors">
                View other customers&apos; sites
              </Link>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
