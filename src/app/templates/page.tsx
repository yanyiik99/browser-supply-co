"use client";

import Link from "next/link";
import { templates } from "@/data/templates";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FadeIn from "@/components/ui/FadeIn";
import FramerBadge from "@/components/ui/FramerBadge";
import PricingSection from "@/components/sections/PricingSection";
import QuizSection from "@/components/sections/QuizSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import SocialProofSection from "@/components/sections/SocialProofSection";

export default function TemplatesPage() {
  return (
    <>
      <Navbar />
      <main className="bg-black min-h-screen">
        {/* Hero Section */}
        <section className="py-28 px-5 md:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Badge */}
            <FadeIn className="mb-6">
              <FramerBadge label="Framer Templates" animate={false} />
            </FadeIn>

            {/* Heading */}
            <FadeIn delay={0.1} className="mb-16">
              <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[1.1] tracking-tight text-white max-w-3xl">Browse premium website templates.</h1>
            </FadeIn>

            {/* Templates Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {templates.map((template, i) => (
                <FadeIn key={template.id} delay={i * 0.05}>
                  <Link href={template.href} className="group block">
                    {/* Card */}
                    <div className="relative overflow-hidden rounded-2xl mb-4 h-80 flex flex-col justify-between">
                      {/* Background gradient mockup */}
                      <div className={`absolute inset-0 bg-linear-to-br ${template.gradient}`} style={{ opacity: 0.9 }} />

                      {/* Badge */}
                      {template.badge && (
                        <div className="absolute top-4 left-4 z-10">
                          <span className="inline-flex items-center px-2.5 py-1 text-[10px] font-bold tracking-widest uppercase bg-green-500/90 text-white rounded-md">{template.badge}</span>
                        </div>
                      )}

                      {/* Content overlay */}
                      <div className="relative z-10 p-6 flex flex-col justify-between h-full">
                        {/* Top - browser bar simulation */}
                        <div className="flex items-center gap-1">
                          <div className="size-2 rounded-full bg-white/40" />
                          <div className="h-0.5 w-8 rounded-sm bg-white/20" />
                        </div>

                        {/* Bottom - template info preview */}
                        <div>
                          <p className={`text-[10px] font-medium uppercase tracking-wider mb-2 ${template.darkCard ? "text-white/40" : "text-black/40"}`}>{template.category}</p>
                          <p className={`text-base font-semibold leading-tight ${template.textColor}`}>{template.tagline}</p>
                        </div>
                      </div>

                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                    </div>

                    {/* Template Info */}
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-semibold text-white">{template.name}</h3>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-white/70">
                        <span>{template.category}</span>
                        <span>•</span>
                        <span className="font-medium text-white">${template.price} USD</span>
                      </div>
                    </div>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      </main>
      <PricingSection />
      <QuizSection />
      <TestimonialsSection />
      <SocialProofSection />
      <Footer />
    </>
  );
}
