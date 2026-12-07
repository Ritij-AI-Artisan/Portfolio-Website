"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const projects = [
  {
    id: 1,
    number: "01",
    title: "End-to-End HubSpot CRM & 40-SDR Revenue Engine",
    type: "CRM Architecture",
    metric: "₹4 Cr+ deal pool · 40 SDRs automated",
    summary: "Architected Mitigata's entire HubSpot CRM from scratch, cleaned legacy data, and built Claude Code routines automating daily EOD reporting across a 40-SDR org.",
    stack: ["HubSpot CRM", "Claude Code", "Sales Ops", "Data Engineering"],
    outcomes: "₹4 Cr+ standalone deal pool. Full 40-SDR org on clean, automated CRM with real-time leadership dashboards.",
    nodeFlow: ["Legacy Data Purge", "HubSpot Schema", "SDR Activity Capture", "Claude EOD Automation", "VP/CBO Dashboards"],
  },
  {
    id: 2,
    number: "02",
    title: "9 Signal-Based GTM Plays & ThreatOMeter Launch",
    type: "Signal GTM",
    metric: "50+ RFQs in 30 days · 9 plays live",
    summary: "Built 9 trigger-based GTM motions around cyber breaches, funding rounds, IPO filings, and Product Hunt launches — plus 0-to-1 GTM for ThreatOMeter.",
    stack: ["Signal Intelligence", "ThreatOMeter", "Outbound Sequencing", "Reddit GTM"],
    outcomes: "50+ qualified leads in 30 days. 9 repeatable signal-based GTM motions in production.",
    nodeFlow: ["CVE / Breach Feeds", "Signal Enrichment", "Account Prioritization", "Community GTM", "50+ RFQs"],
  },
  {
    id: 3,
    number: "03",
    title: "GenAdvisor — VAPI Voice AI & Multi-Channel GTM",
    type: "Voice AI · US Pipeline",
    metric: "+2% revenue uplift in 90 days",
    summary: "Deployed VAPI AI voice qualification agents, personalized multi-channel outreach, and automated HubSpot scheduling for a US-based financial consultancy.",
    stack: ["VAPI Voice Agents", "HubSpot CRM", "LinkedIn Outreach", "Email Sequencing"],
    outcomes: "+2% revenue uplift in 90 days. Fully automated lead qualification pipeline for a US client.",
    nodeFlow: ["Multi-Channel Outreach", "VAPI Voice Qualification", "Calendar Booking", "HubSpot Pipeline"],
  },
  {
    id: 4,
    number: "04",
    title: "UrbanMatch Founding Team — Full Ops Build",
    type: "Founding Ops",
    metric: "2,069 users · 413 matches · 41 events",
    summary: "Joined as 1 of 4 founding team members. Owned GTM, BD, event ops, investor pitching, and built the brand from zero — including 41 offline events.",
    stack: ["GTM", "BD & Partnerships", "Event Operations", "Brand Building"],
    outcomes: "2,069 platform users. 413 matches made. 41 events. Full investor pitch deck and business case.",
    nodeFlow: ["Brand Zero → Launch", "Event Ops (41)", "BD Partnerships", "User Acquisition", "Investor Prep"],
  },
  {
    id: 5,
    number: "05",
    title: "PRODG Global — Operations Manager",
    type: "Executive Ops",
    metric: "Process automation · Risk management",
    summary: "Owned cross-functional ops for PRODG's B2B operations — governance frameworks, process design, risk & compliance, and hiring coordination across global teams.",
    stack: ["Process Design", "Risk & Compliance", "Odoo ERP", "Cross-functional Ops"],
    outcomes: "Governance workflows deployed. Hiring and onboarding systems built. KPI dashboards live.",
    nodeFlow: ["Governance Workflows", "Odoo ERP Integration", "Risk Frameworks", "KPI Tracking"],
  },
  {
    id: 6,
    number: "06",
    title: "Zarp Labs — AI Automation & CRM Systems",
    type: "AI Automation",
    metric: "Full-stack GTM systems",
    summary: "Built end-to-end GTM and automation systems — including CRM buildouts, outbound automation with n8n/Make.com, and AI-assisted workflows for client acquisition.",
    stack: ["n8n", "Make.com", "HubSpot", "AI Automation"],
    outcomes: "Production-grade automation systems. CRM fully operational. Outbound engine live.",
    nodeFlow: ["n8n / Make Automation", "CRM Architecture", "Outbound Engine", "AI Workflows"],
  },
  {
    id: 7,
    number: "07",
    title: "Vertaflow — Shopify Growth & Meta Ads",
    type: "D2C Growth",
    metric: "CRO + paid acquisition",
    summary: "Drove Shopify store optimization, Meta Ads campaigns, and email marketing for a D2C brand — focused on CRO, conversion funnels, and paid acquisition.",
    stack: ["Meta Ads", "Shopify CRO", "Email Marketing", "Canva"],
    outcomes: "Conversion rate improved. Meta campaigns profitable. Email automation live.",
    nodeFlow: ["Shopify CRO Audit", "Meta Ads Campaigns", "Email Sequences", "Performance Dashboards"],
  },
];

function ProjectCard({ project, index, onOpen }: { project: typeof projects[0]; index: number; onOpen: (p: typeof projects[0]) => void }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: index * 0.06 }}
    >
      <button
        onClick={() => onOpen(project)}
        className="w-full text-left group border-b border-[#D8D2C8] py-7 hover:bg-[#EDE8DF] transition-colors px-4 -mx-4 rounded-lg"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-5 flex-1 min-w-0">
            <span className="font-mono text-xs text-[#8C8580] shrink-0 mt-1">{project.number} / 07</span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="font-mono text-[10px] text-[#E85D04] uppercase tracking-widest bg-[#E85D04]/10 px-2 py-0.5 rounded">
                  {project.type}
                </span>
              </div>
              <h3 className="font-display font-bold text-[#0C0B09] text-lg sm:text-xl leading-tight mb-2 group-hover:text-[#E85D04] transition-colors">
                {project.title}
              </h3>
              <p className="font-mono text-xs text-[#8C8580]">{project.metric}</p>
            </div>
          </div>
          <div className="shrink-0 w-8 h-8 rounded-full border border-[#D8D2C8] flex items-center justify-center text-[#8C8580] group-hover:bg-[#E85D04] group-hover:border-[#E85D04] group-hover:text-white transition-all mt-1">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </button>
    </motion.div>
  );
}

function Modal({ project, onClose }: { project: typeof projects[0]; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-[#0C0B09]/60 backdrop-blur-sm" />
      <motion.div
        initial={{ y: "100%", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: "100%", opacity: 0 }}
        transition={{ type: "spring", damping: 32, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 bg-[#F7F2EA] w-full sm:max-w-2xl max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl"
      >
        <div className="sticky top-0 bg-[#F7F2EA] border-b border-[#D8D2C8] px-6 py-4 flex items-center justify-between">
          <div>
            <span className="font-mono text-[10px] text-[#E85D04] uppercase tracking-widest">{project.type}</span>
            <p className="font-mono text-xs text-[#8C8580]">{project.number} / 07</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full border border-[#D8D2C8] flex items-center justify-center text-[#8C8580] hover:bg-[#EDE8DF] transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 space-y-6">
          <h2 className="font-display font-black text-[#0C0B09] text-2xl sm:text-3xl leading-tight">
            {project.title}
          </h2>

          <div>
            <p className="font-mono text-[10px] text-[#8C8580] uppercase tracking-widest mb-2">The situation</p>
            <p className="font-body text-[#0C0B09] text-sm leading-relaxed">{project.summary}</p>
          </div>

          {/* Pipeline */}
          <div>
            <p className="font-mono text-[10px] text-[#8C8580] uppercase tracking-widest mb-3">System pipeline</p>
            <div className="flex flex-wrap gap-2">
              {project.nodeFlow.map((node, i) => (
                <div key={node} className="flex items-center gap-2">
                  <span className="font-mono text-xs text-[#0C0B09] bg-[#EDE8DF] border border-[#D8D2C8] px-3 py-1.5 rounded-lg">
                    {node}
                  </span>
                  {i < project.nodeFlow.length - 1 && (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#8C8580" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Stack */}
          <div>
            <p className="font-mono text-[10px] text-[#8C8580] uppercase tracking-widest mb-3">Stack</p>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span key={s} className="font-mono text-xs text-[#E85D04] bg-[#E85D04]/10 px-3 py-1.5 rounded-lg border border-[#E85D04]/20">
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Outcomes */}
          <div className="bg-[#EDE8DF] rounded-xl p-4">
            <p className="font-mono text-[10px] text-[#8C8580] uppercase tracking-widest mb-2">Outcomes</p>
            <p className="font-body text-[#0C0B09] text-sm leading-relaxed">{project.outcomes}</p>
          </div>

          <div className="pt-2 border-t border-[#D8D2C8] flex items-center justify-between">
            <p className="font-body text-sm text-[#8C8580]">Want this built for your team?</p>
            <button
              onClick={() => { onClose(); setTimeout(() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }), 300); }}
              className="font-display font-semibold text-sm text-[#E85D04] hover:underline"
            >
              Work with me →
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function SystemsDeck() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [openProject, setOpenProject] = useState<typeof projects[0] | null>(null);

  return (
    <>
      <section ref={ref} id="systems" className="bg-[#F7F2EA] py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="border-t border-[#D8D2C8] pt-10 mb-10 flex items-baseline justify-between">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              <p className="font-mono text-xs text-[#8C8580] uppercase tracking-widest mb-1">Flagship systems</p>
              <h2 className="font-display font-black text-[#0C0B09] text-3xl sm:text-4xl">
                Selected work<sup className="font-mono text-sm text-[#8C8580] ml-1 font-normal">(7)</sup>
              </h2>
            </motion.div>
            <span className="font-mono text-xs text-[#8C8580] hidden sm:block">click any to expand</span>
          </div>

          <div>
            {projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} onOpen={setOpenProject} />
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {openProject && <Modal project={openProject} onClose={() => setOpenProject(null)} />}
      </AnimatePresence>
    </>
  );
}
