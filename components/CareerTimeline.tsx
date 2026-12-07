"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";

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
        className="w-full text-left py-5 hover:bg-[#EDE8DF] transition-colors px-4 -mx-4 rounded-lg flex items-start gap-4"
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
          <p className="font-mono text-xs text-[#8C8580] mt-1">{role.period} · {role.location}</p>
        </div>
        <svg
          width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8C8580" strokeWidth="2"
          className={`shrink-0 mt-1 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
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
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [eduOpen, setEduOpen] = useState(false);

  return (
    <section ref={ref} id="experience" className="bg-[#F7F2EA] py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="border-t border-[#D8D2C8] pt-10 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <p className="font-mono text-xs text-[#8C8580] uppercase tracking-widest mb-1">Career</p>
            <h2 className="font-display font-black text-[#0C0B09] text-3xl sm:text-4xl">Experience</h2>
          </motion.div>
        </div>

        <div className="mb-10">
          {roles.map((role, i) => (
            <RoleCard key={role.company} role={role} index={i} />
          ))}
        </div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <p className="font-mono text-xs text-[#8C8580] uppercase tracking-widest mb-4">Education</p>
          <div className="border border-[#D8D2C8] rounded-2xl overflow-hidden">
            <button
              onClick={() => setEduOpen(!eduOpen)}
              className="w-full text-left p-5 hover:bg-[#EDE8DF] transition-colors flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-lg bg-[#EDE8DF] border border-[#D8D2C8] overflow-hidden shrink-0 relative">
                <Image src={education.logo} alt={education.school} fill className="object-contain p-1.5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-display font-bold text-[#0C0B09] text-base leading-tight">{education.degree}</p>
                <p className="font-body text-sm text-[#8C8580] mt-0.5">{education.school}</p>
                <p className="font-mono text-xs text-[#8C8580] mt-1">{education.period}</p>
                <p className="font-mono text-xs text-[#E85D04] mt-1 font-semibold">{education.cgpa}</p>
              </div>
              <svg
                width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8C8580" strokeWidth="2"
                className={`shrink-0 mt-1 transition-transform duration-200 ${eduOpen ? "rotate-180" : ""}`}
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            <AnimatePresence initial={false}>
              {eduOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-[#D8D2C8] px-5 py-4">
                    <p className="font-mono text-[10px] text-[#8C8580] uppercase tracking-widest mb-3">Relevant coursework</p>
                    <div className="flex flex-wrap gap-2">
                      {education.courses.map((c) => (
                        <span key={c} className="font-mono text-xs text-[#8C8580] bg-[#EDE8DF] border border-[#D8D2C8] px-3 py-1.5 rounded-lg">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
