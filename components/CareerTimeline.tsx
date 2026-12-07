"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import PhysicsCard from "./PhysicsCard";

const roles = [
  {
    company: "Mitigata",
    logo: "/logos/mitigata.png",
    role: "GTM Engineer (Founder's Office)",
    period: "Jun 2026 – Nov 2026",
    location: "Bengaluru, India",
    accent: "#10B981",
    achievements: [
      "Architected HubSpot CRM from scratch for 40-SDR org; built Claude Code EOD automation",
      "Drove ₹4 Cr+ standalone deal pool via own outbound accounts",
      "Built 9 signal-based GTM plays (breach, funding, IPO, Product Hunt triggers)",
      "Led 0-to-1 ThreatOMeter GTM via InfoSec communities — 50+ RFQs in 30 days",
    ],
  },
  {
    company: "PRODG GLOBAL",
    logo: "/logos/prodg.png",
    role: "Operations Manager – Founder's Office",
    period: "Nov 2025 – May 2026",
    location: "Andhra Pradesh, India",
    accent: "#A1A1AA",
    achievements: [
      "Scaled ChitChatChai from zero to 2,500+ HORECA partners across 7 South Indian cities",
      "Built Founder's executive OS: dual-inbox triage, Sintra AI workflows, deep-work protection",
      "Synced Odoo ERP across logistics, pricing, and product pipelines",
      "Owned Meta Ads, Shopify CRO, SEO, AI search visibility (GEO), and export compliance",
    ],
  },
  {
    company: "UrbanMatch",
    logo: "/logos/urbanmatch.png",
    role: "Founder's Office – Generalist",
    period: "Jun 2025 – Oct 2025",
    location: "Mumbai, India",
    accent: "#A1A1AA",
    achievements: [
      "Built automated compatibility filtering algorithms to replace manual spreadsheet triage",
      "Drove 500+ paid $99 membership sign-ups via full-funnel GTM and post-sales ops",
      "Coordinated Meta Ad campaigns, partnership integrations, and conversion funnels",
    ],
  },
  {
    company: "Zarp Labs",
    logo: "/logos/zarplabs.png",
    role: "Founder's Office – Operations & Automation",
    period: "Mar 2025 – Jun 2025",
    location: "Gurugram, India",
    accent: "#10B981",
    achievements: [
      "Engineered CXO Automation Engine in n8n (onboarding, invoicing, CRM sync) — 5+ hrs/wk saved",
      "Built AI LinkedIn branding pipeline driving 50+ paid $200/user CXO Accelerator enrollments",
      "Deployed and managed end-to-end automation stack in production",
    ],
  },
  {
    company: "Yellowtribe",
    logo: "/logos/yellowtribe.png",
    role: "Founder's Office – Remote Operations",
    period: "Jan 2025 – Mar 2025",
    location: "Remote (US Client)",
    accent: "#A1A1AA",
    achievements: [
      "Deployed VAPI AI voice qualification agents for Dallas-based financial advisory firm",
      "Built GenAdvisor: personalized email + LinkedIn + voice AI qualification stack",
      "Achieved +2% revenue uplift in 90 days via automated HubSpot pipeline + KPI dashboards",
    ],
  },
  {
    company: "VertaFlow",
    logo: "/logos/vertaflow.png",
    role: "Founder",
    period: "Aug 2023 – Dec 2025",
    location: "India (Global Clients)",
    accent: "#10B981",
    achievements: [
      "Bootstrapped B2B AI automation agency serving US, European, and Indian clients",
      "Delivered voice agents, outbound pipelines, LinkedIn engines, and content automation systems",
      "Engineered live NIFTY50 intraday algo trading bot — 13 proprietary strategies via Zerodha Kite Connect API",
    ],
  },
];

function TimelineItem({ role, index }: { role: (typeof roles)[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="relative pl-8 pb-6 last:pb-0"
    >
      {/* Spine */}
      {index < roles.length - 1 && (
        <div className="absolute left-3 top-5 bottom-0 w-px bg-[#1C1C1E]" />
      )}

      {/* Dot */}
      <div
        className="absolute left-[9px] top-[7px] w-2.5 h-2.5 rounded-full border-2 border-[#09090B]"
        style={{ backgroundColor: role.accent }}
      />

      <PhysicsCard intensity={0.6} className="rounded-xl border border-[#1C1C1E] bg-[#0E0E10]">
        <div
          className="relative z-20 p-4 cursor-pointer select-none"
          onClick={() => setExpanded(!expanded)}
        >
          <div className="flex items-start gap-3">
            {/* Logo */}
            <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-[#111114] border border-[#1C1C1E] overflow-hidden relative">
              <Image
                src={role.logo}
                alt={role.company}
                fill
                className="object-contain p-1.5"
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="font-display font-semibold text-sm text-[#FAFAFA]">{role.company}</p>
                  <p className="font-body text-xs text-[#71717A] mt-0.5">{role.role}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[10px] text-[#52525B]">{role.period}</p>
                  <p className="font-mono text-[10px] text-[#3f3f46] mt-0.5">{role.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-1 mt-2">
                <motion.svg
                  animate={{ rotate: expanded ? 90 : 0 }}
                  transition={{ duration: 0.18 }}
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#3f3f46"
                  strokeWidth="2.5"
                >
                  <polyline points="9 18 15 12 9 6" />
                </motion.svg>
                <span className="font-mono text-[10px] text-[#3f3f46]">
                  {expanded ? "hide" : "details"}
                </span>
              </div>
            </div>
          </div>

          <AnimatePresence>
            {expanded && (
              <motion.ul
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="mt-4 space-y-2 overflow-hidden"
              >
                {role.achievements.map((a, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.04 }}
                    className="flex items-start gap-2 text-xs text-[#71717A] font-body"
                  >
                    <span
                      className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0"
                      style={{ backgroundColor: role.accent }}
                    />
                    {a}
                  </motion.li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </PhysicsCard>
    </motion.div>
  );
}

export default function CareerTimeline() {
  const headerRef = useRef(null);
  const hInView = useInView(headerRef, { once: true, margin: "-50px" });
  const eduRef = useRef(null);
  const eduInView = useInView(eduRef, { once: true, margin: "-50px" });

  const coursework = [
    "Technology Entrepreneurship",
    "Machine Learning",
    "Data Structures & Algorithms",
    "Linear Integrated Circuits",
  ];

  return (
    <section id="experience" className="relative py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={hInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="font-mono text-xs text-[#52525B] tracking-widest uppercase block mb-2">
            Career
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#FAFAFA] tracking-tight">
            5 Founder&apos;s Office roles, 2 years
          </h2>
        </motion.div>

        <div className="relative">
          {roles.map((role, i) => (
            <TimelineItem key={role.company} role={role} index={i} />
          ))}
        </div>

        {/* Education */}
        <motion.div
          ref={eduRef}
          initial={{ opacity: 0, y: 20 }}
          animate={eduInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          className="mt-6"
        >
          <PhysicsCard intensity={0.6} className="rounded-xl border border-[#1C1C1E] bg-[#0E0E10]">
            <div className="relative z-20 p-4">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-[#111114] border border-[#1C1C1E] overflow-hidden relative">
                  <Image src="/logos/vit.png" alt="VIT" fill className="object-contain p-1" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap justify-between gap-2">
                    <div>
                      <p className="font-display font-semibold text-sm text-[#FAFAFA]">
                        B.Tech — Electronics &amp; Communication Engineering
                      </p>
                      <p className="font-body text-xs text-[#71717A] mt-0.5">
                        Vellore Institute of Technology (VIT)
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-[10px] text-[#52525B]">Oct 2022 – Oct 2026</p>
                      <p className="font-mono text-xs text-emerald-500 font-semibold mt-0.5">CGPA 8.46</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {coursework.map((c) => (
                      <span
                        key={c}
                        className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#111114] border border-[#1C1C1E] text-[#52525B]"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </PhysicsCard>
        </motion.div>
      </div>
    </section>
  );
}
