"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { SplitReveal, FadeUp, EASE } from "./anim";
import { scrollToId } from "./SmoothScroll";

const faqs = [
  {
    q: "How do we get started?",
    a: "Send a few lines about your company, your revenue goal and what's broken today. I'll reply by email or WhatsApp with a first take and a time to talk.",
  },
  {
    q: "Is this full-time or project-based?",
    a: "Full-time, embedded in your Founder's Office as GTM engineer, AI automation specialist and operations arm. One role, owned end to end.",
  },
  {
    q: "Which time zones do you work?",
    a: "I work remotely and overlap with US and UK hours, so standups, calls and launches happen on your clock.",
  },
  {
    q: "What does the first month look like?",
    a: "Week one is an audit of funnel, CRM and data. By week two the system is mapped; by week four the first engines are live and reporting.",
  },
  {
    q: "Which tools do you work with?",
    a: "HubSpot, n8n, Make.com, VAPI, Clay, Apollo and Claude / OpenAI agents — but I'll work in your existing stack before adding anything new.",
  },
  {
    q: "Do you work with international teams?",
    a: "Yes — including a US financial consultancy where VAPI voice agents and multi-channel outreach lifted revenue 2% in 90 days.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-[#F7F2EA] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[38%_1fr] gap-10 lg:gap-16 items-start">
        <div className="lg:sticky lg:top-28">
          <h2 className="font-display font-semibold tracking-[-0.04em] text-[#0C0B09] text-[clamp(44px,6vw,84px)] leading-[0.98]">
            <SplitReveal text="Questions, answered" />
          </h2>
          <FadeUp delay={0.1} className="mt-8 bg-white rounded-[20px] p-4 flex gap-4 items-start border border-[#E4DED4]">
            <span className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0">
              <Image src="/profile.jpg" alt="" fill sizes="56px" className="object-cover object-[50%_25%]" />
            </span>
            <div>
              <p className="font-body text-sm text-[#0C0B09] leading-relaxed">
                Still deciding? Write a few lines about your pipeline and I&apos;ll reply with an honest take.
              </p>
              <button onClick={() => scrollToId("#contact")} className="mt-2 font-display font-semibold text-sm text-[#0C0B09] underline underline-offset-4 decoration-[#E85D04]">
                Write to me
              </button>
            </div>
          </FadeUp>
        </div>

        <div className="border-t border-[#0C0B09]">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <FadeUp key={f.q} delay={i * 0.04} className="border-b border-[#D8D2C8]">
                <button onClick={() => setOpen(isOpen ? null : i)} className="w-full flex items-center justify-between gap-6 py-6 text-left group">
                  <span className={`font-display font-semibold text-lg sm:text-xl transition-colors ${isOpen ? "text-[#0C0B09]" : "text-[#0C0B09]/80 group-hover:text-[#0C0B09]"}`}>
                    {f.q}
                  </span>
                  <span
                    className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isOpen ? "bg-[#E85D04] text-white rotate-45" : "border border-[#D8D2C8] text-[#0C0B09]"
                    }`}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.4, ease: EASE }} className="overflow-hidden">
                      <p className="font-body text-[15px] text-[#5E5852] leading-relaxed pb-6 pr-14">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
