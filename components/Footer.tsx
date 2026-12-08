"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { SplitReveal, FadeUp, ArrowCircle, EASE, Magnetic } from "./anim";
import { scrollToId } from "./SmoothScroll";

const EMAIL = "ritij.sri@ritij.in";

export default function Footer() {
  const nameRef = useRef(null);
  const nameIn = useInView(nameRef, { once: true, margin: "-40px" });
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* Closing CTA */}
      <section className="bg-[#F7F2EA] pt-20 pb-24 sm:pt-28 sm:pb-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 text-center">
          <h2 className="font-display font-semibold tracking-[-0.04em] text-[#0C0B09] text-[clamp(40px,7vw,104px)] leading-[0.98] max-w-[16ch] mx-auto">
            <SplitReveal text="Your next revenue system starts with one short email." accent={["email"]} />
          </h2>
          <FadeUp delay={0.2} className="mt-10 flex flex-col items-center gap-4">
            <Magnetic strength={0.35}>
            <a href={`mailto:${EMAIL}`} className="group inline-flex items-center gap-3 pl-6 pr-1.5 py-1.5 bg-[#0C0B09] text-white font-display font-semibold rounded-full hover:shadow-[0_14px_40px_-12px_rgba(232,93,4,0.7)] transition-shadow">
              Write to me <ArrowCircle size={36} />
            </a>
            </Magnetic>
            <span className="inline-flex items-center gap-2 font-mono text-xs text-[#5E5852]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2BB673]" /> Available now · US &amp; UK hours
            </span>
          </FadeUp>
        </div>
      </section>

      <footer className="bg-[#111110] text-[#F7F2EA] rounded-t-[28px] overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20">
          <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-12">
            <div>
              <p className="font-mono text-[11px] text-[#8C8580] uppercase tracking-widest mb-4">Say hello</p>
              <button onClick={copy} className="group flex items-center gap-4 text-left">
                <span className="font-display font-semibold tracking-tight text-[clamp(24px,3.6vw,48px)] leading-tight break-all group-hover:text-[#E85D04] transition-colors">
                  {copied ? "Copied to clipboard ✓" : EMAIL}
                </span>
                <ArrowCircle size={40} />
              </button>
              <p className="mt-6 inline-flex items-center gap-2 font-body text-sm text-[#F7F2EA]">
                <span className="w-2 h-2 rounded-full bg-[#2BB673]" /> Available for full-time roles
              </p>
              <p className="font-body text-sm text-[#8C8580] mt-1">Remote · overlapping US &amp; UK hours</p>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div>
                <p className="font-mono text-[11px] text-[#8C8580] uppercase tracking-widest mb-4">Site</p>
                <ul className="space-y-2">
                  {[
                    ["Work", "#systems"],
                    ["Services", "#services"],
                    ["About", "#about"],
                    ["Résumé", "#experience"],
                  ].map(([l, h]) => (
                    <li key={h}>
                      <button onClick={() => scrollToId(h)} className="font-body text-sm hover:text-[#E85D04] transition-colors">
                        {l}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-mono text-[11px] text-[#8C8580] uppercase tracking-widest mb-4">Role</p>
                <ul className="space-y-2 font-body text-sm">
                  {["GTM engineer", "AI automation", "Revenue ops", "Founder's Office"].map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-mono text-[11px] text-[#8C8580] uppercase tracking-widest mb-4">Follow</p>
                <ul className="space-y-2 font-body text-sm">
                  <li>
                    <Link href="https://www.linkedin.com/in/ritij-srivastava/" target="_blank" rel="noopener noreferrer" className="hover:text-[#E85D04] transition-colors">
                      LinkedIn
                    </Link>
                  </li>
                  <li>
                    <Link href="https://wa.me/918299014156" target="_blank" rel="noopener noreferrer" className="hover:text-[#E85D04] transition-colors">
                      WhatsApp
                    </Link>
                  </li>
                  <li>
                    <Link href="/Resume-Ritij.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-[#E85D04] transition-colors">
                      Résumé PDF
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-[#2A2926] mt-14" />
        </div>

        {/* Giant name */}
        <div ref={nameRef} className="px-3 sm:px-6 overflow-hidden" aria-hidden>
          <p className="font-display font-bold tracking-[-0.06em] leading-[0.78] text-[38vw] flex justify-center select-none pt-6">
            {"Ritij".split("").map((ch, i) => (
              <span key={i} className="inline-block overflow-hidden">
                <motion.span
                  className="inline-block"
                  initial={{ y: "100%" }}
                  animate={nameIn ? { y: 0 } : {}}
                  transition={{ duration: 1, ease: EASE, delay: i * 0.07 }}
                >
                  {ch}
                </motion.span>
              </span>
            ))}
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between font-body text-xs text-[#8C8580]">
          <span>© Ritij Srivastava. GTM engineer &amp; AI systems builder.</span>
          <button onClick={() => scrollToId("#top")} className="hover:text-[#F7F2EA] transition-colors">
            Back to top ↑
          </button>
        </div>
      </footer>
    </>
  );
}
