"use client";

import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeader from "@/components/ui/SectionHeader";
import ButtonAction from "../ui/ButtonAction";
import { ArrowRight } from "lucide-react";
import { Card } from "../ui/card";
const CREATOR_VIDEO = "/videos/creator.mp4";

const stats = [
  { value: "6+", label: "Years building sites" },
  { value: "100+", label: "Websites made" },
  { value: "$100k+", label: "Revenue made in Framer" },
  { value: "2,000+", label: "Templates sold" },
];

export default function CreatorSection() {
  return (
    <section className="bg-black pb-28 px-5 md:px-8">
      <div className="max-w-7xl mx-auto">
        <FadeIn className="mb-14 flex flex-col md:flex-row items-end justify-between gap-6 md:gap-0">
          <SectionHeader eyebrow="Who is the designer?" title="Meet the creator behind the sites." titleClassName="max-w-xl" />
          <ButtonAction variant="primary">
            Book a coaching call with me
            <ArrowRight />
          </ButtonAction>
        </FadeIn>

        <Card className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-stretch overflow-hidden">
          {/* Left — Photo */}
          <FadeIn direction="left" delay={0.1}>
            <video autoPlay muted loop playsInline className="w-full h-full object-cover">
              <source src={CREATOR_VIDEO} type="video/mp4" />
            </video>
            {/* <div className="h-full aspect-3/4 lg:aspect-auto rounded-2xl overflow-hidden bg-linear-to-br from-amber-900 via-zinc-800 to-black flex items-end p-8">Photo content goes here</div> */}
          </FadeIn>

          {/* Right — Content */}
          <FadeIn direction="right" delay={0.15}>
            <div className="flex flex-col justify-between h-full py-4">
              {/* Top section — Founder badge & title */}
              <div>
                <span
                  style={{ background: "radial-gradient(86% 150% at 47%,#f800 0%,#ff880080 100%)" }}
                  className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-bold tracking-widest uppercase  text-[#FF8800] border border-amber-700/40 rounded-md mb-6"
                >
                  Founder
                </span>

                <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight mb-8">
                  Hey, I&apos;m Ramish
                  <br />
                  Designer & Creator
                </h2>

                {/* Bio text */}
                <div className="space-y-4 text-sm text-white/60 leading-relaxed">
                  <p>When I started my business, I realized speed was everything. Getting a website live meant getting customers through the door.</p>
                  <p>Luckily, I knew how to design and build sites, so what could have taken weeks only took me hours.</p>
                  <p>That first week, I had my website live, and sales rolling in.</p>
                  <p className="text-white/80 font-medium">Now, I&apos;m sharing my unfair advantage with other creative entrepreneurs so they can do the same. Launch faster without the cost or complexity.</p>
                </div>
              </div>

              {/* Bottom section — Stats grid */}
              <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6 mt-8">
                {stats.map((stat, i) => (
                  <FadeIn key={stat.label} delay={0.3 + i * 0.08}>
                    <div className="text-center py-4 px-3 border-r border-white/10 last:border-r-0">
                      <p className="font-display text-3xl font-bold text-white mb-1">{stat.value}</p>
                      <p className="text-xs text-white/50 leading-snug">{stat.label}</p>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          </FadeIn>
        </Card>
      </div>
    </section>
  );
}
