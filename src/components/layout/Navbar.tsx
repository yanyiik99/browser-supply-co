"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Rocket, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Templates", href: "/templates" },
  { label: "Live examples", href: "/live-examples" },
  { label: "Support", href: "/support" },
  { label: "Blog", href: "/blog" },
  { label: "Example Data", href: "/example-data" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={cn("fixed top-0 py-3 left-0 right-0 z-50 transition-all duration-300", scrolled ? "bg-black/80 backdrop-blur-md border-b border-white/5" : "bg-transparent")}>
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-15 flex items-center justify-between gap-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0 group" aria-label="Browser.supply home">
          <Rocket className="size-5 text-white" />
          <span className="text-sm font-semibold tracking-tight text-white">Browser.supply</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm text-white font-semibold hover:text-white/60 transition-colors duration-150">
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Social icons */}
          <div className="hidden sm:flex items-center gap-2">
            <a href="https://x.com/ramishdotdesign" target="_blank" rel="noopener noreferrer" className="p-1.5 text-white/60 hover:text-white transition-colors" aria-label="Follow on X">
              <XIcon className="size-4" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="p-1.5 text-white/60 hover:text-white transition-colors" aria-label="Watch on YouTube">
              <YoutubeIcon className="size-4" />
            </a>
          </div>

          {/* Bundle CTA */}
          <Link href="/bundle" className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium bg-white text-black rounded-full hover:bg-white/90 transition-colors duration-150 shrink-0">
            Bundle
          </Link>

          {/* Mobile menu toggle */}
          <button className="md:hidden p-1.5 text-white/70 hover:text-white" onClick={() => setMobileOpen((v) => !v)} aria-label="Toggle menu">
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-md border-t border-white/10">
          <nav className="flex flex-col px-5 py-4 gap-4">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-white/80 hover:text-white transition-colors py-1" onClick={() => setMobileOpen(false)}>
                {link.label}
              </Link>
            ))}
            <div className="flex items-center gap-4 pt-2 border-t border-white/10">
              <a href="https://x.com/ramishdotdesign" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">
                <XIcon className="size-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">
                <YoutubeIcon className="size-4" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

/* ─── SVG Icons ─────────────────────────────── */

function BrowserIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path
        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"
        fill="currentColor"
      />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.742l7.737-8.835L1.254 2.25H8.08l4.259 5.633L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}
