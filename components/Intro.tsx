"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";

export default function Intro() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("ritijsrivastava@icloud.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { setCopied(false); }
  };

  return (
    <section ref={ref} className="bg-[#F7F2EA] py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 lg:gap-20">

          {/* Left: intro text */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="font-display font-bold text-[#0C0B09] leading-[1.1] mb-8"
              style={{ fontSize: "clamp(28px, 4.5vw, 52px)" }}
            >
              Hi, I&apos;m{" "}
              <span className="text-[#E85D04]">Ritij</span>. I build fast,
              automated GTM systems for founders and startups.
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-3 mb-10"
            >
              {[
                "Signal-based outbound — not spray-and-pray",
                "AI automation with n8n, Make.com & HubSpot",
                "Full revenue ops ownership, zero babysitting",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="w-5 h-px bg-[#E85D04] shrink-0" />
                  <span className="font-mono text-xs text-[#8C8580] uppercase tracking-wide">{item}</span>
                </div>
              ))}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-[#8C8580] text-base font-body leading-relaxed max-w-lg"
            >
              I&apos;ve embedded inside 5 Founder&apos;s Offices across cybersecurity,
              fintech, D2C, and B2B SaaS — building the systems founders needed but
              couldn&apos;t find anyone to own end to end.
            </motion.p>
          </div>

          {/* Right: resume card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col gap-4"
          >
            {/* Resume card */}
            <div className="bg-[#EDE8DF] rounded-2xl p-6 border border-[#D8D2C8]">
              <p className="font-mono text-[10px] text-[#8C8580] uppercase tracking-widest mb-3">Résumé</p>
              <p className="font-display font-bold text-[#0C0B09] text-lg mb-0.5">Ritij Srivastava</p>
              <p className="font-body text-sm text-[#8C8580] mb-5">GTM Engineer · AI Systems Builder</p>
              <Link
                href="/Resume-Ritij.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download
                className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-[#0C0B09] text-[#F7F2EA] font-display font-semibold text-sm rounded-full hover:bg-[#E85D04] transition-colors"
              >
                Download CV
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              </Link>
              <p className="font-mono text-[10px] text-[#8C8580] mt-3">View PDF · 1 page</p>
            </div>

            {/* Availability */}
            <div className="bg-[#EDE8DF] rounded-2xl p-5 border border-[#D8D2C8]">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-[#E85D04] shrink-0" />
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#E85D04]">Available for work</span>
              </div>
              <p className="font-body text-sm text-[#8C8580]">Full-time remote · US &amp; UK hours</p>
              <button
                onClick={copyEmail}
                className="mt-3 font-mono text-xs text-[#0C0B09] hover:text-[#E85D04] transition-colors underline underline-offset-4"
              >
                {copied ? "Copied ✓" : "ritijsrivastava@icloud.com"}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
