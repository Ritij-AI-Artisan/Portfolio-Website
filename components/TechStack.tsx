"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const categories = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & Automation" },
  { id: "systems", label: "Systems & Ops" },
  { id: "data", label: "Data & Analytics" },
  { id: "marketing", label: "Marketing & GTM" },
  { id: "people", label: "People & Finance" },
];

const tools = [
  { name: "n8n", cat: "ai" },
  { name: "Make.com", cat: "ai" },
  { name: "VAPI Voice Agents", cat: "ai" },
  { name: "HubSpot Automation", cat: "ai" },
  { name: "Claude Code", cat: "ai" },
  { name: "Prompt Engineering", cat: "ai" },
  { name: "ChatGPT", cat: "ai" },
  { name: "Sintra AI", cat: "ai" },
  { name: "Python Automation", cat: "ai" },
  { name: "Zerodha Kite Connect", cat: "ai" },
  { name: "Process Design", cat: "systems" },
  { name: "Risk & Compliance", cat: "systems" },
  { name: "Cross-functional Ops", cat: "systems" },
  { name: "Odoo ERP", cat: "systems" },
  { name: "HubSpot CRM", cat: "systems" },
  { name: "Governance Workflows", cat: "systems" },
  { name: "Incident Prevention", cat: "systems" },
  { name: "KPI Tracking", cat: "data" },
  { name: "Performance Dashboards", cat: "data" },
  { name: "Market Intelligence", cat: "data" },
  { name: "Backtesting", cat: "data" },
  { name: "Data Synthesis", cat: "data" },
  { name: "Competitive Analysis", cat: "data" },
  { name: "Signal-Based Outbound", cat: "marketing" },
  { name: "Meta Ads", cat: "marketing" },
  { name: "Email Marketing Automation", cat: "marketing" },
  { name: "SEO & GEO (AI Search)", cat: "marketing" },
  { name: "Shopify CRO", cat: "marketing" },
  { name: "Webflow", cat: "marketing" },
  { name: "Canva", cat: "marketing" },
  { name: "Instantly", cat: "marketing" },
  { name: "Hiring Coordination", cat: "people" },
  { name: "Onboarding Systems", cat: "people" },
  { name: "Invoicing", cat: "people" },
  { name: "Proposal Management", cat: "people" },
  { name: "Stakeholder Comms", cat: "people" },
  { name: "Executive Operations", cat: "people" },
];

export default function TechStack() {
  const [active, setActive] = useState("all");
  const headerRef = useRef(null);
  const hInView = useInView(headerRef, { once: true, margin: "-50px" });

  const filtered = active === "all" ? tools : tools.filter((t) => t.cat === active);

  return (
    <section id="stack" className="relative py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={hInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="font-mono text-xs text-[#52525B] tracking-widest uppercase block mb-2">
            Stack
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#FAFAFA] tracking-tight">
            Capability matrix
          </h2>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-1.5 mb-8">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors border ${
                active === c.id
                  ? "bg-[#1C1C1E] text-[#FAFAFA] border-[#27272A]"
                  : "text-[#52525B] border-[#1C1C1E] hover:text-[#A1A1AA] hover:border-[#27272A]"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Tools */}
        <motion.div layout className="flex flex-wrap gap-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((t) => (
              <motion.span
                key={t.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.15 }}
                className="font-mono text-xs px-3 py-1.5 rounded-lg border border-[#1C1C1E] bg-[#0E0E10] text-[#71717A] hover:border-[#27272A] hover:text-[#A1A1AA] transition-colors cursor-default"
              >
                {t.name}
              </motion.span>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="font-mono text-[10px] text-[#3f3f46] mt-5">
          {filtered.length} of {tools.length} tools
        </p>
      </div>
    </section>
  );
}
