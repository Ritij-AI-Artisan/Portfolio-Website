"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section ref={ref} className="relative overflow-hidden">
      {/* Orange hero panel — full width */}
      <div className="bg-[#E85D04] w-full relative">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-20">
          {/* Role label */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-mono text-xs text-[#111110]/60 uppercase tracking-widest pt-6 pb-4"
          >
            GTM Engineer &amp; AI Systems Builder
          </motion.p>

          {/* Layout: photo left on desktop, stacked on mobile */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:gap-0">
            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative w-full lg:w-[42%] shrink-0"
            >
              <div className="relative w-72 sm:w-80 lg:w-full max-w-sm mx-auto lg:mx-0 aspect-[3/4] rounded-t-2xl overflow-hidden">
                <Image
                  src="/profile.jpg"
                  alt="Ritij Srivastava"
                  fill
                  className="object-cover object-[center_10%]"
                  priority
                  sizes="(max-width: 1024px) 320px, 42vw"
                />
              </div>
            </motion.div>

            {/* Name — big display text */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:pl-8 pb-6 lg:pb-10 pt-4 lg:pt-0 self-end"
            >
              <h1 className="font-display font-black text-[#F7F2EA] uppercase leading-[0.88] tracking-tight"
                style={{ fontSize: "clamp(60px, 12vw, 150px)" }}>
                Ritij<br />Srivastava
              </h1>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Cream section below orange */}
      <div className="bg-[#F7F2EA]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="flex flex-col sm:flex-row sm:items-center gap-5"
          >
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => scrollTo("#systems")}
                className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-[#0C0B09] text-[#F7F2EA] font-display font-semibold text-sm rounded-full hover:bg-[#E85D04] transition-colors"
              >
                View my work
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
              <Link
                href="mailto:ritijsrivastava@icloud.com"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#D8D2C8] text-[#0C0B09] font-display font-semibold text-sm rounded-full hover:border-[#0C0B09] transition-colors"
              >
                Get in touch
              </Link>
            </div>
          </motion.div>
        </div>
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="border-t border-[#D8D2C8]" />
        </div>
      </div>
    </section>
  );
}
