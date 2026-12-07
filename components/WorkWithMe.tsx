"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import PhysicsCard from "./PhysicsCard";

export default function WorkWithMe() {
  const [copied, setCopied] = useState(false);
  const headerRef = useRef(null);
  const hInView = useInView(headerRef, { once: true, margin: "-50px" });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("ritijsrivastava@icloud.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { setCopied(false); }
  };

  return (
    <section id="work-with-me" className="relative py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={hInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="font-mono text-xs text-[#52525B] tracking-widest uppercase block mb-2">
            Engagement
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#FAFAFA] tracking-tight">
            Work with me
          </h2>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.45 }}
          className="mb-10"
        >
          <PhysicsCard intensity={0.9} className="rounded-xl border border-[#1C1C1E] bg-[#0E0E10]">
            <div className="relative z-20 p-6 md:p-8">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span className="font-mono text-[10px] text-[#52525B] uppercase tracking-widest">Full-time · Remote</span>
              </div>

              <h3 className="font-display font-bold text-xl text-[#FAFAFA] mb-2">
                Founder&apos;s Office — GTM Engineer / AI Automation Specialist
              </h3>
              <p className="text-xs text-[#52525B] font-mono mb-6">
                Your operations arm. I embed inside your team, own the systems, and make the revenue machine run.
              </p>

              <ul className="space-y-2.5 mb-8 md:grid md:grid-cols-2 md:gap-x-8 md:space-y-0">
                {[
                  "Available immediately — zero ramp-up",
                  "Works US & UK hours — overlap where it matters",
                  "Full ownership of CRM, AI agents, outbound engines",
                  "Signal-based GTM, n8n/Make automation, HubSpot buildouts",
                  "5× Founder's Office experience across early-stage startups",
                  "Built for founders who don't want to babysit their ops",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-[#71717A] font-body md:mb-2.5">
                    <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0 bg-emerald-500" />
                    {item}
                  </li>
                ))}
              </ul>

              <button
                onClick={copyEmail}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#FAFAFA] hover:bg-white text-[#09090B] font-semibold rounded-lg text-sm font-body transition-colors"
              >
                {copied ? "Email copied" : "Email me now"}
              </button>
            </div>
          </PhysicsCard>
        </motion.div>

        {/* Direct access strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="border border-[#1C1C1E] rounded-xl p-5 bg-[#0E0E10]"
        >
          <p className="font-mono text-[10px] text-[#3f3f46] uppercase tracking-widest mb-4">Direct access</p>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/Resume-Ritij.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#FAFAFA] hover:bg-white text-[#09090B] font-semibold rounded-lg text-xs font-body transition-colors"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Resume PDF
            </Link>

            <Link
              href="https://www.linkedin.com/in/ritij-srivastava/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 border border-[#1C1C1E] hover:border-[#27272A] text-[#71717A] hover:text-[#A1A1AA] rounded-lg text-xs font-body transition-colors"
            >
              LinkedIn
            </Link>

            <button
              onClick={copyEmail}
              className="inline-flex items-center gap-2 px-4 py-2 border border-[#1C1C1E] hover:border-[#27272A] text-[#71717A] hover:text-[#A1A1AA] rounded-lg text-xs font-mono transition-colors"
            >
              {copied ? (
                <span className="text-emerald-500">Copied</span>
              ) : (
                "ritijsrivastava@icloud.com"
              )}
            </button>

            <Link
              href="https://wa.me/918299014156"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 border border-[#1C1C1E] hover:border-[#27272A] text-[#71717A] hover:text-[#A1A1AA] rounded-lg text-xs font-mono transition-colors"
            >
              +91 82990 14156
            </Link>
          </div>
        </motion.div>

        {/* Footer line */}
        <p className="font-mono text-[10px] text-[#3f3f46] mt-8">
          Ritij Srivastava · GTM Engineer &amp; AI Systems Builder
        </p>
      </div>
    </section>
  );
}
