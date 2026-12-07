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
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const filtered = active === "all" ? tools : tools.filter((t) => t.cat === active);

  return (
    <section ref={ref} id="stack" className="bg-[#F7F2EA] py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="border-t border-[#D8D2C8] pt-10 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <p className="font-mono text-xs text-[#8C8580] uppercase tracking-widest mb-1">Tools & stack</p>
            <h2 className="font-display font-black text-[#0C0B09] text-3xl sm:text-4xl">Capability matrix</h2>
          </motion.div>
        </div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap gap-2 mb-8"
        >
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors border ${
                active === c.id
                  ? "bg-[#0C0B09] text-[#F7F2EA] border-[#0C0B09]"
                  : "text-[#8C8580] border-[#D8D2C8] hover:border-[#0C0B09] hover:text-[#0C0B09]"
              }`}
            >
              {c.label}
            </button>
          ))}
        </motion.div>

        {/* Tags */}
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
                className="font-mono text-xs px-3 py-1.5 rounded-lg border border-[#D8D2C8] bg-[#EDE8DF] text-[#8C8580] hover:border-[#E85D04] hover:text-[#E85D04] transition-colors cursor-default"
              >
                {t.name}
              </motion.span>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="font-mono text-[10px] text-[#8C8580] mt-5">
          {filtered.length} of {tools.length} tools
        </p>
      </div>
    </section>
  );
}
