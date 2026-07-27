"use client";

import FadeIn from "@/components/ui/FadeIn";
import SectionHeader from "@/components/ui/SectionHeader";
import ButtonAction from "../ui/ButtonAction";

const STEP2_VIDEO = "/videos/step-2.mp4";
const STEP3_VIDEO = "/videos/step-3.mp4";

/* ─── Shared step badge ─────────────────────── */
function StepBadge({ label }: { label: string }) {
  return (
    <span
      style={{ background: "radial-gradient(86% 150% at 47%,#f800 0%,#ff880080 100%)" }}
      className="inline-flex items-center px-3 py-1 rounded-md text-[10px] font-bold tracking-widest uppercase bg-amber-900/80 text-[#f80] border border-amber-700/40"
    >
      {label}
    </span>
  );
}

/* ─── Step card shell ───────────────────────── */
function StepCard({ children, badge, title, description, delay = 0 }: { children: React.ReactNode; badge: string; title: string; description: string; delay?: number }) {
  return (
    <FadeIn delay={delay}>
      <div className="relative overflow-hidden rounded-2xl bg-[#0f0f0f] border border-white/10 flex flex-col h-[500px]">
        {/* Step badge */}
        <div className="absolute top-4 left-4 z-20">
          <StepBadge label={badge} />
        </div>

        {/* Visual area */}
        <div className="flex-1 relative overflow-hidden">{children}</div>

        {/* Gradient fade into text */}
        <div className="absolute bottom-[88px] left-0 right-0 h-20 bg-linear-to-t from-[#0f0f0f] to-transparent pointer-events-none z-10" />

        {/* Text */}
        <div className="relative z-20 px-6 pb-7 pt-0">
          <h3 className="font-display text-2xl font-bold text-white mb-2 leading-snug">{title}</h3>
          <p className="text-sm text-white/50 leading-relaxed">{description}</p>
        </div>
      </div>
    </FadeIn>
  );
}

/* ─── Step 1 mockup: template cards at angles ─── */
function PickTemplateMockup() {
  const cards = [
    { gradient: "from-zinc-100 to-white", dark: false, rotate: -14, x: -90, y: 40, z: 1 },
    { gradient: "from-stone-800 to-zinc-900", dark: true, rotate: -5, x: -28, y: 20, z: 2 },
    { gradient: "from-blue-950 to-indigo-950", dark: true, rotate: 4, x: 32, y: 30, z: 3 },
    { gradient: "from-amber-800 to-orange-900", dark: true, rotate: 12, x: 96, y: 16, z: 4 },
  ];

  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
      {cards.map((c, i) => (
        <div
          key={i}
          className={`absolute w-44 h-60 rounded-xl bg-linear-to-br ${c.gradient} border shadow-2xl overflow-hidden ${c.dark ? "border-white/10" : "border-black/10"}`}
          style={{ transform: `rotate(${c.rotate}deg) translate(${c.x}px, ${c.y}px)`, zIndex: c.z }}
        >
          {/* Chrome bar */}
          <div className={`h-5 flex items-center px-2 gap-1.5 ${c.dark ? "bg-black/25" : "bg-black/6"}`}>
            {[0, 1, 2].map((d) => (
              <div key={d} className={`size-1.5 rounded-full ${c.dark ? "bg-white/20" : "bg-black/15"}`} />
            ))}
          </div>
          {/* Skeleton content */}
          <div className="p-3 space-y-2">
            <div className={`h-2 w-3/4 rounded-sm ${c.dark ? "bg-white/20" : "bg-black/10"}`} />
            <div className={`h-1.5 w-1/2 rounded-sm ${c.dark ? "bg-white/10" : "bg-black/6"}`} />
            <div className={`h-20 rounded-md mt-2 ${c.dark ? "bg-white/5" : "bg-black/5"}`} />
            <div className={`h-1.5 w-5/6 rounded-sm ${c.dark ? "bg-white/10" : "bg-black/6"}`} />
            <div className={`h-1.5 w-2/3 rounded-sm ${c.dark ? "bg-white/8" : "bg-black/4"}`} />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Step 2 mockup: Framer editor UI ───────── */
function EditorMockup() {
  return (
    <div className="absolute inset-0 bg-[#181818] flex overflow-hidden">
      {/* Left sidebar */}
      {/* <div className="w-32 shrink-0 border-r border-white/8 bg-[#141414] flex flex-col text-[8px] text-white/50">
        <div className="px-2 py-2 border-b border-white/8 space-y-1">
          <div className="h-2 w-14 rounded-sm bg-white/15" />
          <div className="h-1.5 w-9 rounded-sm bg-white/8" />
        </div>

        <div className="p-1.5 space-y-0.5 overflow-hidden">
          {[
            { label: "Components", w: "60%" },
            { label: "Frames", w: "45%" },
            { label: "Traction", w: "52%" },
            { label: "Colors", w: "40%" },
            { label: "Size", w: "35%" },
            { label: "AF", w: "30%" },
            { label: "CI", w: "28%" },
          ].map((row) => (
            <div key={row.label} className="flex items-center gap-1.5 px-1 py-0.5">
              <div className="size-2 rounded-sm bg-white/15 shrink-0" />
              <div className="h-1.5 rounded-sm bg-white/20" style={{ width: row.w }} />
            </div>
          ))}

          <div className="flex items-center gap-1.5 px-1 py-0.5 rounded bg-orange-500/20">
            <div className="size-2 rounded-sm bg-orange-400 shrink-0" />
            <div className="h-1.5 w-[55%] rounded-sm bg-orange-300/50" />
          </div>

          {[{ w: "42%" }, { w: "38%" }].map((row, i) => (
            <div key={i} className="flex items-center gap-1.5 px-1 py-0.5">
              <div className="size-2 rounded-sm bg-white/15 shrink-0" />
              <div className="h-1.5 rounded-sm bg-white/20" style={{ width: row.w }} />
            </div>
          ))}
        </div>
      </div> */}

      {/* Canvas area */}
      {/* <div className="flex-1 relative bg-[#111] flex items-start justify-center pt-5 gap-2 px-3 overflow-hidden">
        {[0, 1, 2].map((i) => (
          <div key={i} className="w-[90px] shrink-0 rounded-md overflow-hidden border border-white/10">
            <div className="h-4 bg-[#1e1e1e] flex items-center px-1.5 gap-1">
              <div className="size-1 rounded-full bg-white/20" />
              <div className="h-1 flex-1 rounded-sm bg-white/10" />
            </div>
            <div className="bg-linear-to-b from-red-950 to-black p-2 h-28 flex flex-col gap-1">
              <div className="h-2 w-4/5 rounded-sm bg-white/30" />
              <div className="h-1.5 w-1/2 rounded-sm bg-white/15" />
              <div className="flex-1 rounded bg-red-900/40 mt-1" />
            </div>
          </div>
        ))}

        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-36 bg-[#202020] rounded-xl border border-white/15 overflow-hidden shadow-2xl">
          <div className="h-14" style={{ background: "linear-gradient(135deg, #ff6b35 0%, #e5000f 40%, #7209b7 100%)" }} />
          <div className="px-2 py-1.5 flex gap-1.5 border-b border-white/8">
            {["#ff0000", "#ff6b35", "#4a90d9", "#50c878", "#7209b7"].map((c) => (
              <div key={c} className="size-3 rounded-sm" style={{ background: c }} />
            ))}
          </div>
          <div className="px-2 py-1.5">
            <div className="h-2 rounded-sm w-full" style={{ background: "linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)" }} />
          </div>
        </div>
      </div> */}
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover object-top repeat-0">
        <source src={STEP2_VIDEO} type="video/mp4" />
      </video>
    </div>
  );
}

/* ─── Step 3 mockup: Publish dialog ─────────── */
function PublishMockup() {
  return (
    <div className="absolute inset-0 bg-[#141414] flex flex-col overflow-hidden">
      {/* Top toolbar */}
      {/* <div className="h-9 border-b border-white/10 flex items-center justify-end px-3 gap-1.5 shrink-0 bg-[#161616]">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="size-3 rounded-sm bg-white/15" />
        ))}
        <div className="flex-1" />
        <button className="px-2.5 py-1 text-[9px] rounded border border-white/20 text-white/60 leading-none">Invite</button>
        <button className="px-2.5 py-1 text-[9px] rounded bg-blue-500 text-white font-bold leading-none">Publish</button>
        <div className="text-white/30 text-xs ml-0.5">›</div>
      </div> */}

      {/* Background preview blurred */}
      {/* <div className="flex-1 relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-amber-900/60 via-orange-950/40 to-black scale-110 blur-sm" />

        
        <div className="absolute bottom-24 left-5 space-y-1 opacity-40">
          <div className="h-3 w-28 rounded bg-white/30" />
          <div className="h-2 w-20 rounded bg-white/20" />
        </div>

        
        <div className="absolute top-3 right-3 w-52 bg-[#1c1c1e] rounded-xl border border-white/15 shadow-2xl overflow-hidden">
          
          <div className="px-3 py-2.5 border-b border-white/8">
            <div className="flex items-center gap-1.5 mb-0.5">
              <div className="size-2 rounded-full bg-green-500" />
              <p className="text-[8px] text-white/70">little-tasks-786261.framer.app</p>
            </div>
            <p className="text-[7px] text-white/30 pl-3.5">1m ago · by Ramish Aziz</p>
          </div>

          
          <div className="px-3 py-2 border-b border-white/8 flex items-center gap-2">
            <div className="size-2 rounded-full bg-white/15" />
            <p className="text-[9px] text-white/50">No Changes</p>
            <div className="ml-auto text-[9px] text-white/30">›</div>
          </div>

          
          <div className="px-3 py-2 border-b border-white/8">
            <button className="w-full text-[9px] py-1.5 rounded-md border border-white/20 text-white/60">Get Free Domain</button>
          </div>

          
          <div className="px-3 py-2 border-b border-white/8">
            <button className="w-full text-[9px] py-2 rounded-md bg-blue-500 text-white font-bold">Update</button>
          </div>

          
          <div className="px-3 py-2">
            <p className="text-[7px] text-white/30 mb-1.5">Breakpoint</p>
            <div className="grid grid-cols-3 gap-1">
              {[
                ["Position", "7"],
                ["Width", "1200"],
                ["Height", "Fit"],
              ].map(([label, val]) => (
                <div key={label} className="bg-white/5 rounded px-1.5 py-1">
                  <p className="text-[7px] text-white/30 leading-none mb-0.5">{label}</p>
                  <p className="text-[8px] text-white/60 font-medium leading-none">{val}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div> */}

      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover object-top repeat-0">
        <source src={STEP3_VIDEO} type="video/mp4" />
      </video>
    </div>
  );
}

/* ─── Main section ───────────────────────────── */
export default function HowItWorksSection() {
  return (
    <section className="bg-black py-28 px-5 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <FadeIn className="mb-14">
          <SectionHeader eyebrow="How does it work?" title="Go live within 1 hour, not months, weeks or even days." titleClassName="max-w-2xl" />
        </FadeIn>

        {/* Step cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StepCard badge="Step 1" title="Pick a template." description="Browse the collection of expert-crafted templates and select one best for you." delay={0.08}>
            <PickTemplateMockup />
          </StepCard>

          <StepCard badge="Step 2" title="Make it yours." description="Change text, customize colors, and swap images with ease." delay={0.16}>
            <EditorMockup />
          </StepCard>

          <StepCard badge="Step 3" title="Go live instantly." description="Launch your site in seconds with just one click, all in one platform." delay={0.24}>
            <PublishMockup />
          </StepCard>
        </div>
      </div>
    </section>
  );
}
