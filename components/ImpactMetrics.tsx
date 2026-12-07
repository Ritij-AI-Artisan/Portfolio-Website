"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

function useCountUp(target: number, duration = 1600, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    const startTime = performance.now();
    const raf = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }, [start, target, duration]);
  return value;
}

const stats = [
  { prefix: "₹", value: 4, suffix: "Cr+", label: "Standalone deal pool", sub: "own accounts · Mitigata" },
  { prefix: "", value: 40, suffix: " SDRs", label: "Sales team end-to-end", sub: "HubSpot CRM built" },
  { prefix: "", value: 9, suffix: " GTM plays", label: "Signal-based motions", sub: "in production, 6 months" },
  { prefix: "", value: 5, suffix: "×", label: "Founder's Office", sub: "early-stage startups" },
];

function Stat({ prefix, value, suffix, label, sub, start }: typeof stats[0] & { start: boolean }) {
  const count = useCountUp(value, 1400, start);
  return (
    <div className="py-8 border-b border-[#D8D2C8] last:border-b-0">
      <p className="font-display font-black text-[#E85D04] leading-none mb-3"
        style={{ fontSize: "clamp(48px, 8vw, 88px)" }}>
        {prefix}{count}{suffix}
      </p>
      <p className="font-display font-semibold text-[#0C0B09] text-base mb-1">{label}</p>
      <p className="font-mono text-xs text-[#8C8580] uppercase tracking-wide">{sub}</p>
    </div>
  );
}

export default function ImpactMetrics() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} id="impact" className="bg-[#F7F2EA] py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="border-t border-[#D8D2C8] pt-10 mb-10 flex items-baseline justify-between">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <p className="font-mono text-xs text-[#8C8580] uppercase tracking-widest mb-1">Proof of impact</p>
            <h2 className="font-display font-black text-[#0C0B09] text-3xl sm:text-4xl">
              Numbers from production
            </h2>
          </motion.div>
          <span className="font-mono text-xs text-[#8C8580] hidden sm:block">real work · real results</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#D8D2C8]">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="sm:px-6 first:pl-0 last:pr-0"
            >
              <Stat {...s} start={inView} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
