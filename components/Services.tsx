"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { SplitReveal, FadeUp, EASE } from "./anim";
import { projects } from "@/lib/data";

const services = [
  {
    title: "GTM engineering",
    body: "Signal-based outbound engines: breach, funding and hiring triggers routed into sequenced, personalised plays.",
    image: projects[1].image,
  },
  {
    title: "CRM architecture",
    body: "HubSpot built from a blank schema — clean data, pipelines and dashboards leadership actually opens.",
    image: projects[0].image,
  },
  {
    title: "AI automation",
    body: "n8n, Make.com and Claude agents that replace manual ops: enrichment, reporting, routing and follow-ups.",
    image: projects[5].image,
  },
  {
    title: "Voice AI agents",
    body: "VAPI agents that qualify inbound and outbound leads and book straight into your calendar.",
    image: projects[2].image,
  },
  {
    title: "Revenue operations",
    body: "Process design, KPI tracking and the operating cadence that keeps a founder-led team shipping.",
    image: projects[4].image,
  },
];

export default function Services() {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="bg-[#F7F2EA] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-10 sm:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h2 className="font-display font-semibold tracking-[-0.04em] text-[#0C0B09] text-[clamp(48px,7.5vw,104px)] leading-[0.95]">
            <SplitReveal text="Five things I do well" />
          </h2>
          <FadeUp className="md:max-w-xs md:text-right">
            <p className="font-body text-[15px] text-[#5E5852] leading-relaxed">
              One operator from the first call to a running system: strategy, build and support.
            </p>
          </FadeUp>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_38%] gap-10 lg:gap-14 items-start">
          <div className="border-t border-[#0C0B09]">
            {services.map((s, i) => (
              <FadeUp key={s.title} delay={i * 0.05}>
                <div
                  onMouseEnter={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className="group relative grid grid-cols-[36px_1fr] md:grid-cols-[48px_1fr_minmax(200px,34%)] gap-x-4 gap-y-2 items-baseline py-6 sm:py-7 border-b border-[#D8D2C8] cursor-default"
                >
                  <span className={`font-mono text-xs transition-colors ${active === i ? "text-[#E85D04]" : "text-[#8C8580]"}`}>0{i + 1}</span>
                  <h3
                    className={`font-display font-semibold tracking-[-0.03em] text-[32px] sm:text-[44px] lg:text-[48px] leading-none transition-all duration-500 ${
                      active === i ? "text-[#0C0B09] translate-x-2" : "text-[#0C0B09]/35"
                    }`}
                  >
                    {s.title}
                  </h3>
                  <p className="col-start-2 md:col-start-3 font-body text-sm text-[#5E5852] leading-relaxed">{s.body}</p>
                  <span
                    className="absolute left-0 bottom-[-1px] h-[2px] bg-[#E85D04] transition-all duration-700"
                    style={{ width: active === i ? "100%" : "0%" }}
                  />
                </div>
              </FadeUp>
            ))}
          </div>

          <div className="hidden lg:block sticky top-28">
            <div className="relative aspect-[4/5] rounded-[26px] overflow-hidden bg-[#E85D04]">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={active}
                  initial={{ clipPath: "inset(100% 0 0 0)", scale: 1.15 }}
                  animate={{ clipPath: "inset(0% 0 0 0)", scale: 1 }}
                  exit={{ opacity: 0.6 }}
                  transition={{ duration: 0.8, ease: EASE }}
                  className="absolute inset-0"
                >
                  <Image src={services[active].image} alt="" fill sizes="38vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </motion.div>
              </AnimatePresence>
              <div className="absolute left-5 bottom-5 right-5 flex items-center justify-between text-white z-10">
                <span className="font-display font-semibold text-xl">{services[active].title}</span>
                <span className="font-mono text-xs bg-white/15 backdrop-blur-md px-3 py-1.5 rounded-full">
                  0{active + 1} / 05
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
