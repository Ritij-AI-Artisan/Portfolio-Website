"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { SplitReveal, FadeUp, ArrowCircle, EASE } from "./anim";

const roles = [
  {
    company: "Mitigata",
    logo: "/logos/mitigata.png",
    role: "GTM Engineer — Founder's Office",
    period: "Jun 2026 – Nov 2026",
    location: "Bengaluru, India",
    type: "Founder's Office",
    achievements: [
      "Architected entire HubSpot CRM from scratch for 40-SDR org",
      "Built Claude Code routines for automated EOD reporting",
      "Drove ₹4 Cr+ standalone deal pool through own accounts",
      "Designed 9 signal-based GTM plays (breaches, funding, IPO triggers)",
      "Led 0-to-1 GTM for ThreatOMeter — 50+ RFQs in 30 days",
      "Trained full 40-SDR org across cybersecurity product lines",
    ],
  },
  {
    company: "PRODG Global",
    logo: "/logos/prodg.png",
    role: "Operations Manager — Founder's Office",
    period: "Nov 2025 – May 2026",
    location: "Andhra Pradesh, India",
    type: "Founder's Office",
    achievements: [
      "Owned cross-functional ops for B2B operations",
      "Built governance frameworks and risk & compliance workflows",
      "Managed Odoo ERP and cross-functional team coordination",
      "Drove hiring coordination and onboarding systems",
      "Deployed KPI tracking and performance dashboards",
    ],
  },
  {
    company: "UrbanMatch",
    logo: "/logos/urbanmatch.png",
    role: "Founder's Office — Generalist",
    period: "Jun 2025 – Oct 2025",
    location: "Mumbai, India",
    type: "Founding Team",
    achievements: [
      "Joined as 1 of 4 founding team members",
      "Owned GTM, BD, event ops and investor pitching",
      "Built brand from zero — 2,069 users, 413 matches",
      "Executed 41 offline events across Mumbai",
      "Built full investor pitch deck and business case",
    ],
  },
  {
    company: "Zarp Labs",
    logo: "/logos/zarplabs.png",
    role: "GTM & AI Automation Specialist",
    period: "Jan 2025 – May 2025",
    location: "Remote",
    type: "AI Automation",
    achievements: [
      "Built end-to-end GTM and automation systems",
      "CRM architecture with HubSpot",
      "Outbound automation with n8n and Make.com",
      "AI-assisted workflows for client acquisition",
      "Deployed VAPI voice agents for GenAdvisor (US client)",
    ],
  },
  {
    company: "Yellow Tribe",
    logo: "/logos/yellowtribe.png",
    role: "Founder's Office — GTM",
    period: "Sep 2024 – Dec 2024",
    location: "Remote",
    type: "Founder's Office",
    achievements: [
      "Supported GTM and growth strategy",
      "Built outbound systems and lead generation workflows",
      "Market intelligence and competitive analysis",
      "Signal-based prospecting and outreach",
    ],
  },
  {
    company: "Vertaflow",
    logo: "/logos/vertaflow.png",
    role: "D2C Growth & Paid Acquisition",
    period: "Jun 2024 – Aug 2024",
    location: "Remote",
    type: "D2C Growth",
    achievements: [
      "Shopify CRO and conversion funnel optimization",
      "Meta Ads campaign management and optimization",
      "Email marketing automation setup",
      "Performance dashboards and reporting",
    ],
  },
];

const education = {
  school: "Vellore Institute of Technology (VIT)",
  logo: "/logos/vit.png",
  degree: "B.Tech — Electronics & Communication Engineering",
  period: "Oct 2022 – Oct 2026",
  cgpa: "CGPA 8.46",
  courses: ["Technology Entrepreneurship", "Machine Learning", "Data Structures & Algorithms", "Linear Integrated Circuits"],
};

function RoleCard({ role, index }: { role: typeof roles[0]; index: number }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 15 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="border-b border-[#D8D2C8]"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left py-5 flex items-start gap-4 group"
      >
        <div className="w-9 h-9 rounded-lg bg-[#EDE8DF] border border-[#D8D2C8] overflow-hidden shrink-0 relative mt-0.5">
          <Image src={role.logo} alt={role.company} fill className="object-contain p-1" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1">
            <span className="font-display font-bold text-[#0C0B09] text-base">{role.company}</span>
            <span className="font-mono text-[10px] text-[#E85D04] uppercase tracking-widest bg-[#E85D04]/10 px-2 py-0.5 rounded">
              {role.type}
            </span>
          </div>
          <p className="font-body text-sm text-[#8C8580]">{role.role}</p>
          <p className="font-mono text-xs text-[#8C8580] mt-1">{role.location}</p>
        </div>
        <span className="hidden sm:block font-mono text-xs text-[#8C8580] shrink-0 mt-1">{role.period}</span>
        <span className={`shrink-0 w-7 h-7 rounded-full border flex items-center justify-center transition-all duration-300 ${open ? "rotate-45 bg-[#E85D04] border-[#E85D04] text-white" : "border-[#D8D2C8] text-[#0C0B09]"}`}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14" /></svg>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <ul className="pb-5 pl-4 ml-9 space-y-2">
              {role.achievements.map((a) => (
                <li key={a} className="flex items-start gap-2 text-sm font-body text-[#8C8580]">
                  <span className="mt-2 w-1 h-1 rounded-full bg-[#E85D04] shrink-0" />
                  {a}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}


export default function CareerTimeline() {
  const [eduOpen, setEduOpen] = useState(false);

  return (
    <section id="experience" className="bg-[#F7F2EA] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-12 sm:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h2 className="font-display font-semibold tracking-[-0.04em] text-[#0C0B09] text-[clamp(48px,7.5vw,104px)] leading-[0.95]">
            <SplitReveal text="My résumé" />
          </h2>
          <FadeUp className="md:max-w-xs md:text-right">
            <p className="font-body text-[15px] text-[#5E5852] leading-relaxed">
              The short version: roles, education and what shipped. Tap any role for detail.
            </p>
          </FadeUp>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(320px,38%)_1fr] gap-8 lg:gap-14 items-start">
          <FadeUp className="lg:sticky lg:top-28">
            <div className="bg-[#111110] rounded-[26px] p-7 sm:p-9 text-[#F7F2EA] relative overflow-hidden">
              <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full bg-[#E85D04]/25 blur-3xl animate-breathe" />
              <p className="relative font-mono text-[11px] text-[#8C8580] tracking-widest">Ritij Srivastava</p>
              <p className="relative font-display font-semibold text-[28px] sm:text-[34px] leading-[1.08] tracking-tight mt-4">
                GTM engineer building revenue systems for founders, end to end.
              </p>
              <div className="relative grid grid-cols-3 gap-4 mt-10 border-t border-[#2A2926] pt-6">
                {[
                  ["5×", "Founder's Office"],
                  ["2+", "years shipping"],
                  ["8.46", "CGPA, VIT"],
                ].map(([n, l]) => (
                  <div key={l}>
                    <p className="font-display font-semibold text-2xl text-[#E85D04]">{n}</p>
                    <p className="font-mono text-[10px] text-[#8C8580] uppercase tracking-wider mt-1">{l}</p>
                  </div>
                ))}
              </div>
              <Link
                href="/Resume-Ritij.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative mt-10 flex items-center justify-between pl-5 pr-1.5 py-1.5 bg-[#F7F2EA] text-[#0C0B09] font-display font-semibold text-sm rounded-full"
              >
                Download CV
                <ArrowCircle />
              </Link>
              <p className="relative font-mono text-[10px] text-[#8C8580] uppercase tracking-widest mt-4">PDF · 1 page · India · Remote</p>
            </div>
          </FadeUp>

          <div>
            <div className="border-t border-[#0C0B09]">
              {roles.map((role, i) => (
                <RoleCard key={role.company} role={role} index={i} />
              ))}
            </div>

            <FadeUp className="mt-10">
              <p className="font-mono text-xs text-[#8C8580] uppercase tracking-widest mb-4">Education</p>
              <div className="border border-[#D8D2C8] rounded-2xl overflow-hidden bg-white">
                <button onClick={() => setEduOpen(!eduOpen)} className="w-full text-left p-5 hover:bg-[#F7F2EA] transition-colors flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#EDE8DF] border border-[#D8D2C8] overflow-hidden shrink-0 relative">
                    <Image src={education.logo} alt={education.school} fill sizes="40px" className="object-contain p-1.5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-display font-bold text-[#0C0B09] text-base leading-tight">{education.degree}</p>
                    <p className="font-body text-sm text-[#8C8580] mt-0.5">{education.school}</p>
                    <p className="font-mono text-xs text-[#8C8580] mt-1">
                      {education.period} · <span className="text-[#E85D04] font-semibold">{education.cgpa}</span>
                    </p>
                  </div>
                  <span className={`shrink-0 w-7 h-7 rounded-full border border-[#D8D2C8] flex items-center justify-center text-[#0C0B09] transition-transform duration-300 ${eduOpen ? "rotate-45 bg-[#E85D04] border-[#E85D04] text-white" : ""}`}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14" /></svg>
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {eduOpen && (
                    <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.35, ease: EASE }} className="overflow-hidden">
                      <div className="border-t border-[#D8D2C8] px-5 py-4 flex flex-wrap gap-2">
                        {education.courses.map((c) => (
                          <span key={c} className="font-mono text-xs text-[#5E5852] bg-[#F7F2EA] border border-[#D8D2C8] px-3 py-1.5 rounded-lg">{c}</span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
