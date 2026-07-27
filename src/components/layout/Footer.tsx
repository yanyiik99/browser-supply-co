import Link from "next/link";
import { X, Music } from "lucide-react";

const footerLinks = [
  { label: "Templates", href: "/templates" },
  { label: "Quiz", href: "https://browsersupply.typeform.com/template-quiz" },
  { label: "Live examples", href: "/live-examples" },
  { label: "Support", href: "/support" },
  { label: "Bundle", href: "/bundle" },
  { label: "Privacy", href: "/privacy" },
  { label: "Blog", href: "/blog" },
];

const socialLinks = [
  { icon: X, href: "https://x.com/ramishdotdesign", label: "Twitter" },
  { icon: Music, href: "https://youtube.com", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-16 px-5 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Top section: Left brand + Right links */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-12">
          {/* Left: Brand info + socials */}
          <div>
            <h2 className="text-lg font-semibold text-white mb-2">Browser.supply</h2>
            <p className="text-sm text-white/60 mb-6 max-w-sm">Launch your online business with a premium Framer website template.</p>
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2">
                <a href="https://x.com/ramishdotdesign" target="_blank" rel="noopener noreferrer" className="p-1.5 text-white/60 hover:text-white transition-colors" aria-label="Follow on X">
                  <XIcon className="size-4" />
                </a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="p-1.5 text-white/60 hover:text-white transition-colors" aria-label="Watch on YouTube">
                  <YoutubeIcon className="size-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Links in two columns */}
          <div className="grid grid-cols-2 gap-8">
            {/* Column 1 */}
            <nav className="flex flex-col gap-3.5">
              {footerLinks.slice(0, 4).map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="text-sm text-white/60 hover:text-white transition-colors duration-150"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Column 2 */}
            <nav className="flex flex-col gap-3.5">
              {footerLinks.slice(4).map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="text-sm text-white/60 hover:text-white transition-colors duration-150"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom section: Copyright + Created by */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8 border-t border-white/10">
          <p className="text-xs text-white/30" suppressHydrationWarning>
            © {new Date().getFullYear()} browser.supply. Framer website templates
          </p>
          <div className="flex items-center gap-2 text-xs text-white/60">
            <span>Created by</span>
            <Link href="https://x.com/ramishdotdesign" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <div className="size-5 rounded-full bg-gradient-to-br from-orange-400 to-amber-600 flex items-center justify-center text-[10px] font-bold text-white">R</div>
              <span>Ramish Aziz</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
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
