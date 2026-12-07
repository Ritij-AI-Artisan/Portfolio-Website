"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { SplitReveal, FadeUp } from "./anim";
import { processImages } from "@/lib/data";

const steps = [
  {
    n: "01",
    when: "Week 1",
    title: "Discover",
    body: "Audit the funnel, CRM and data. Agree the revenue goal, the ICP and the signals worth chasing before anything gets built.",
    image: processImages.discover,
  },
  {
    n: "02",
    when: "Week 2",
    title: "Map",
    body: "Design the system on paper: triggers, enrichment, routing, sequences and the dashboards that prove it works.",
    image: processImages.map,
  },
  {
    n: "03",
    when: "Weeks 2–4",
    title: "Build",
    body: "Ship it in production — HubSpot, n8n / Make, AI agents — wired together and tested against real leads.",
    image: processImages.build,
  },
  {
    n: "04",
    when: "Week 4 →",
    title: "Run & scale",
    body: "Hand the team a system that runs itself, then stay embedded to iterate on what the numbers say.",
    image: processImages.launch,
  },
];

function StepCard({ s, i }: { s: (typeof steps)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const dark = i === 1 || i === 2;

  return (
    <FadeUp delay={(i % 2) * 0.1}>
      <div
        ref={ref}
        className={`group relative h-[440px] sm:h-[520px] rounded-[26px] overflow-hidden ${dark ? "bg-[#111110]" : "bg-[#E85D04]"}`}
      >
        <motion.div style={{ y }} className="absolute -inset-y-[12%] inset-x-0">
          <Image
            src={s.image}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className={`object-cover transition-all duration-700 group-hover:scale-105 ${dark ? "opacity-40 group-hover:opacity-60" : ""}`}
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute top-5 left-6 right-6 flex justify-between font-mono text-xs text-white/80">
          <span>{s.n}</span>
          <span>{s.when}</span>
        </div>
        <div className="absolute left-6 right-6 bottom-6 text-white">
          <h3 className="font-display font-semibold text-[44px] sm:text-[56px] leading-none tracking-[-0.03em]">{s.title}</h3>
          <p className="font-body text-[15px] text-white/80 leading-relaxed mt-3 max-w-md">{s.body}</p>
        </div>
      </div>
    </FadeUp>
  );
}

export default function Process() {
  return (
    <section id="process" className="bg-[#F7F2EA] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-10 sm:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h2 className="font-display font-semibold tracking-[-0.04em] text-[#0C0B09] text-[clamp(44px,6.5vw,92px)] leading-[0.98] max-w-[13ch]">
            <SplitReveal text="Thirty days, first call to running system" />
          </h2>
          <FadeUp className="md:max-w-xs md:text-right">
            <p className="font-body text-[15px] text-[#5E5852] leading-relaxed">
              A typical Founder&apos;s Office engagement. Bigger rebuilds are scoped in the first week.
            </p>
          </FadeUp>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          {steps.map((s, i) => (
            <StepCard key={s.n} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
