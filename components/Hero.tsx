"use client";

import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0.5);
  const rawY = useMotionValue(0.5);
  const sx = useSpring(rawX, { stiffness: 180, damping: 22, mass: 0.7 });
  const sy = useSpring(rawY, { stiffness: 180, damping: 22, mass: 0.7 });
  const rotateX = useTransform(sy, [0, 1], [8, -8]);
  const rotateY = useTransform(sx, [0, 1], [-8, 8]);
  const dent = useTransform(
    [sx, sy],
    ([x, y]: number[]) =>
      `radial-gradient(circle 90px at ${x * 100}% ${y * 100}%, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.08) 50%, transparent 68%)`
  );
  const rim = useTransform(
    [sx, sy],
    ([x, y]: number[]) =>
      `radial-gradient(ellipse 100px 60px at ${(1 - x) * 100}% ${(1 - y) * 100}%, rgba(255,255,255,0.04) 0%, transparent 65%)`
  );

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = cardRef.current?.getBoundingClientRect();
    if (!r) return;
    rawX.set(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)));
    rawY.set(Math.max(0, Math.min(1, (e.clientY - r.top) / r.height)));
  };
  const onLeave = () => { rawX.set(0.5); rawY.set(0.5); };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("ritijsrivastava@icloud.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { setCopied(false); }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[65%_35%] gap-12 lg:gap-20 items-center">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-7"
          >
            {/* Name */}
            <div>
              <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-[72px] text-[#FAFAFA] tracking-tight leading-[0.95] mb-4">
                Ritij<br />Srivastava
              </h1>
              <p className="font-mono text-sm text-[#52525B] tracking-wide">
                GTM Engineer &amp; AI Systems Builder
              </p>
            </div>

            {/* Statement */}
            <p className="text-[#71717A] text-base sm:text-lg leading-relaxed font-body max-w-lg border-l border-[#27272A] pl-4">
              Chaos is the input. Working infrastructure is the output. I build automated outbound engines, n8n/AI workflows, and HubSpot revenue pipelines from scratch that run without babysitting.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-2.5 pt-1">
              <Link
                href="/Resume-Ritij.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#FAFAFA] hover:bg-white text-[#09090B] font-semibold rounded-lg text-sm font-body transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Resume
              </Link>

              <Link
                href="https://www.linkedin.com/in/ritij-srivastava/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-transparent hover:bg-[#0E0E10] text-[#A1A1AA] hover:text-[#FAFAFA] border border-[#27272A] rounded-lg text-sm font-body transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </Link>

              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-2 px-4 py-2 bg-transparent hover:bg-[#0E0E10] text-[#A1A1AA] hover:text-[#FAFAFA] border border-[#27272A] rounded-lg text-sm font-body transition-colors"
              >
                {copied ? (
                  <>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span className="text-emerald-500 font-mono text-xs">Copied</span>
                  </>
                ) : (
                  <>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="9" y="9" width="13" height="13" rx="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                    <span className="font-mono text-xs">ritijsrivastava@icloud.com</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Right — Portrait */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex justify-center lg:justify-end"
          >
            <motion.div
              ref={cardRef}
              onMouseMove={onMove}
              onMouseLeave={onLeave}
              style={{ rotateX, rotateY, transformStyle: "preserve-3d", willChange: "transform" }}
              className="relative w-64 sm:w-72"
            >
              <div className="bg-[#0E0E10] border border-[#1C1C1E] rounded-xl overflow-hidden relative">
                {/* Actual photo */}
                <div className="relative aspect-[3/4]">
                  <Image
                    src="/profile.jpg"
                    alt="Ritij Srivastava"
                    fill
                    className="object-cover object-top"
                    priority
                  />
                  {/* Subtle bottom gradient for text legibility */}
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0E0E10] to-transparent" />
                  {/* Name overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="font-mono text-xs text-[#52525B]">Ritij Srivastava</p>
                    <p className="font-mono text-[10px] text-[#3f3f46] mt-0.5">GTM · AI Systems · US &amp; UK hours</p>
                  </div>
                </div>

                {/* Dent + rim overlays */}
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: dent }}
                />
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: rim }}
                />

                {/* Corner marks */}
                {(["top-0 left-0", "top-0 right-0", "bottom-0 left-0", "bottom-0 right-0"] as const).map((pos) => (
                  <div key={pos} className={`absolute ${pos} w-3 h-3 m-2 opacity-30`}>
                    <div className="absolute top-0 left-0 w-full h-px bg-[#52525B]" />
                    <div className="absolute top-0 left-0 h-full w-px bg-[#52525B]" />
                  </div>
                ))}
              </div>

              {/* Side stats — raw data labels */}
              <div className="mt-3 grid grid-cols-3 gap-2">
                {[
                  { v: "2 yrs", l: "Experience" },
                  { v: "5×", l: "Founder's Office" },
                  { v: "8.46", l: "CGPA · VIT" },
                ].map((s) => (
                  <div
                    key={s.l}
                    className="bg-[#0E0E10] border border-[#1C1C1E] rounded-lg p-2 text-center"
                  >
                    <p className="font-mono text-xs font-semibold text-[#FAFAFA]">{s.v}</p>
                    <p className="font-mono text-[9px] text-[#52525B] mt-0.5 leading-tight">{s.l}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
