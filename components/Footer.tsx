"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#111110] overflow-hidden">
      {/* Big name */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-6">
        <p
          className="font-display font-black text-[#1C1B19] uppercase leading-none select-none"
          style={{ fontSize: "clamp(60px, 20vw, 220px)" }}
        >
          Ritij
        </p>
      </div>

      {/* Links row */}
      <div className="border-t border-[#2A2926]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            <div>
              <p className="font-mono text-[10px] text-[#4A4844] uppercase tracking-widest mb-3">Navigate</p>
              <div className="flex flex-col gap-2">
                {[
                  { label: "Work", href: "#systems" },
                  { label: "Experience", href: "#experience" },
                  { label: "Stack", href: "#stack" },
                  { label: "Contact", href: "#contact" },
                ].map((l) => (
                  <button
                    key={l.href}
                    onClick={() => document.querySelector(l.href)?.scrollIntoView({ behavior: "smooth" })}
                    className="text-left font-body text-sm text-[#8C8580] hover:text-[#F7F2EA] transition-colors"
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-[10px] text-[#4A4844] uppercase tracking-widest mb-3">Role</p>
              <div className="flex flex-col gap-2">
                {["GTM Engineer", "AI Automation", "Revenue Ops", "Founder's Office"].map((r) => (
                  <span key={r} className="font-body text-sm text-[#8C8580]">{r}</span>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-[10px] text-[#4A4844] uppercase tracking-widest mb-3">Connect</p>
              <div className="flex flex-col gap-2">
                <Link
                  href="https://www.linkedin.com/in/ritij-srivastava/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-sm text-[#8C8580] hover:text-[#F7F2EA] transition-colors"
                >
                  LinkedIn
                </Link>
                <Link
                  href="mailto:ritijsrivastava@icloud.com"
                  className="font-mono text-xs text-[#8C8580] hover:text-[#F7F2EA] transition-colors break-all"
                >
                  ritijsrivastava@icloud.com
                </Link>
                <Link
                  href="https://wa.me/918299014156"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-[#8C8580] hover:text-[#F7F2EA] transition-colors"
                >
                  +91 82990 14156
                </Link>
              </div>
            </div>

            <div>
              <p className="font-mono text-[10px] text-[#4A4844] uppercase tracking-widest mb-3">Download</p>
              <Link
                href="/Resume-Ritij.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download
                className="inline-flex items-center gap-2 font-body text-sm text-[#8C8580] hover:text-[#E85D04] transition-colors"
              >
                Resume PDF
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#2A2926]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-5 flex items-center justify-between">
          <span className="font-mono text-[10px] text-[#4A4844]">
            Ritij Srivastava · GTM Engineer & AI Systems Builder
          </span>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="font-mono text-[10px] text-[#4A4844] hover:text-[#8C8580] transition-colors"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
