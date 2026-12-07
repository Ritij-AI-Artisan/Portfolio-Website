"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

export interface Project {
  id: number;
  number: string;
  title: string;
  category: string;
  metric: string;
  summary: string;
  accentColor: string;
  problem: string;
  architecture: string;
  nodeFlow: string[];
  stack: string[];
  outcomes: string;
}

const projects: Project[] = [
  {
    id: 1,
    number: "01",
    title: "End-to-End HubSpot CRM & 40-SDR Revenue Engine",
    category: "RevOps & CRM Architecture",
    metric: "₹4 Cr+ deal pool · 40 SDRs automated",
    summary:
      "Architected Mitigata's entire HubSpot CRM from scratch, cleaned legacy data, and built Claude Code routines automating daily EOD reporting across a 40-SDR org.",
    accentColor: "#10B981",
    problem:
      "Messy legacy CRM records, manual EOD reporting bottlenecks across 40 SDRs, and fragmented visibility across Marketing, KAMs, VPs of Sales, and the CBO.",
    architecture:
      "Defined all custom HubSpot properties, lifecycle definitions, validation rules, deal pipelines, and leadership dashboards from zero. Purged bad legacy data and standardized records. Built automated Claude Code routines generating rep-wise EOD reports on dials, meetings set/scheduled, and proposals generated. Trained the entire sales org on pitches for AI SOC, EDR/XDR, cyber liability insurance, red teaming, DFIR, VAPT, phishing simulation, and brand monitoring.",
    nodeFlow: ["Legacy Data Purge", "HubSpot Schema & Pipelines", "40-SDR Activity Capture", "Claude Code EOD Automation", "VP/CBO Live Dashboards"],
    stack: ["HubSpot CRM", "Claude Code", "Sales Ops", "Data Engineering", "Cybersecurity GTM"],
    outcomes: "₹4 Cr+ standalone deal pool driven through own accounts. Full 40-SDR org running on clean, automated CRM infrastructure with real-time leadership visibility.",
  },
  {
    id: 2,
    number: "02",
    title: "9 Signal-Based GTM Plays & ThreatOMeter Launch",
    category: "Signal-Based GTM & Product Launch",
    metric: "50+ RFQs in 30 days · 9 plays live",
    summary:
      "Built 9 trigger-based GTM motions around cyber breaches, funding rounds, IPO filings, and Product Hunt launches, plus led 0-to-1 GTM for ThreatOMeter.",
    accentColor: "#A1A1AA",
    problem:
      "Cold outbound without intent triggers suffered from low relevance. Needed a repeatable signal engine plus a zero-to-one launch motion for ThreatOMeter—Mitigata's tracking layer for CVEs, breaches, and advisories across 100+ sources.",
    architecture:
      "Designed and executed 9 signal-based plays in 6 months targeting companies experiencing breaches, new Product Hunt digital launches, upcoming IPOs, newly funded startups, and expanding cyber infrastructure spend. Owned ThreatOMeter's GTM via InfoSec Stack Exchange, Reddit, and security forums—50+ qualified leads and RFQs within 30 days of launch. Also built an automated talent-scouting workflow for HR prospecting.",
    nodeFlow: ["100+ CVE/Breach/Funding Feeds", "Signal Enrichment", "Account Prioritization", "InfoSec Community GTM", "50+ RFQs"],
    stack: ["Signal Intelligence", "ThreatOMeter", "Reddit / InfoSec GTM", "Outbound Sequencing", "HR Talent Automation"],
    outcomes: "50+ qualified leads and RFQs in 30 days post-launch. 9 repeatable signal-based GTM motions running in production.",
  },
  {
    id: 3,
    number: "03",
    title: "GenAdvisor — VAPI Voice AI & Multi-Channel GTM",
    category: "Voice AI Agents & US Pipeline",
    metric: "+2% revenue uplift in 90 days",
    summary:
      "Deployed VAPI AI voice qualification agents, personalized multi-channel outreach, and automated HubSpot scheduling for a Dallas-based financial consultancy.",
    accentColor: "#10B981",
    problem:
      "Manual lead qualification and inconsistent follow-up slowed conversion velocity for a Dallas, US financial advisory firm.",
    architecture:
      "Designed and deployed GenAdvisor—integrating VAPI conversational voice agents for automated inbound/outbound lead qualification, personalized email and LinkedIn DM outreach sequences, and automated HubSpot CRM pipeline progression with calendar scheduling and stakeholder follow-up. Built live KPI dashboards monitoring reply signals to iterate copy in real time.",
    nodeFlow: ["Multi-Channel Outreach (Email + LinkedIn)", "VAPI Voice AI Qualification", "Automated Calendar Booking", "HubSpot Pipeline & KPI Dashboard"],
    stack: ["VAPI Voice Agents", "HubSpot CRM", "LinkedIn Outreach", "Email Sequencing", "KPI Analytics"],
    outcomes: "+2% revenue uplift in 90 days. Fully automated lead qualification and scheduling pipeline running in production for a US client.",
  },
  {
    id: 4,
    number: "04",
    title: "CXO Automation Engine & LinkedIn Accelerator Funnel",
    category: "n8n AI Workflows & Founder Funnels",
    metric: "50+ paid signups ($200/ea) · 5+ hrs/wk saved",
    summary:
      "Built a production n8n workflow automating client onboarding, comms, invoicing, and CRM sync, alongside an AI LinkedIn branding engine driving $10,000+ in program sales.",
    accentColor: "#A1A1AA",
    problem:
      "Manual client onboarding, invoicing, and executive LinkedIn content production consumed founder bandwidth and capped cohort enrollment.",
    architecture:
      "Engineered the CXO Automation Engine in n8n to automate client onboarding, triggered communication sequences, invoicing, and bi-directional CRM data sync—eliminating 5+ hours/week of manual ops running continuously in production. Built an automated LinkedIn personal branding pipeline (topic research, drafting, scheduling, and posting) for CXO clients, driving 50+ paid enrollments at $200/user.",
    nodeFlow: ["Lead Capture", "n8n Onboarding & Invoicing Trigger", "CRM Sync", "AI LinkedIn Content Engine", "50+ Paid Enrollments"],
    stack: ["n8n", "AI Content Pipelines", "CRM Sync", "Automated Invoicing", "LinkedIn Growth"],
    outcomes: "50+ paid enrollments at $200/user ($10,000+ revenue). 5+ hours/week of founder time reclaimed via full automation.",
  },
  {
    id: 5,
    number: "05",
    title: "Founder's OS & 2,500-Partner HORECA Distribution",
    category: "Founder's Office & Omni-Channel Ops",
    metric: "2,500+ HORECA partners · 7 cities",
    summary:
      "Built executive operations infrastructure, Odoo ERP sync, full-stack digital growth (Meta, Shopify CRO, SEO, AI search visibility), and a 2,500+ venue partner network.",
    accentColor: "#10B981",
    problem:
      "Rapid multi-brand expansion required unified executive bandwidth protection, ERP alignment across logistics/pricing, export compliance, and rapid South India distribution scaling.",
    architecture:
      "Built the Founder's executive OS (dual-inbox priority triage, structured meeting cadence, Sintra AI design/outreach workflows, and deep-work protection). Synchronized Odoo ERP across logistics, pricing, and product pipelines. Scaled ChitChatChai from zero to 2,500+ hotels, cafes, and restaurants across 7 South Indian cities with vendor onboarding systems and field beat-plan playbooks. Owned Meta Ads, Shopify CRO, SEO, AI search visibility, email marketing, and international export/CHA compliance.",
    nodeFlow: ["Sintra AI & Executive OS", "Odoo ERP Sync", "Automated Vendor Onboarding", "2,500+ HORECA Venues", "Shopify/Meta/AI Search Growth"],
    stack: ["Odoo ERP", "Sintra AI", "Shopify CRO", "Meta Ads", "SEO & AI Search (GEO)", "Export Compliance"],
    outcomes: "2,500+ HORECA partners across 7 cities from zero. Full digital growth stack running: Meta, Shopify, SEO, GEO, and export compliance in production.",
  },
  {
    id: 6,
    number: "06",
    title: "Matching Algorithm & $99 Membership Funnel",
    category: "Algorithmic Ops & Paid GTM",
    metric: "500+ paid $99 memberships",
    summary:
      "Replaced manual spreadsheet triage with automated compatibility filtering and built the full-funnel GTM engine driving 500+ paid memberships.",
    accentColor: "#A1A1AA",
    problem:
      "Matchmakers were bogged down in manual spreadsheet filtering, while paid membership conversion lacked structured post-sales funnel orchestration.",
    architecture:
      "Built automated matching algorithms filtering candidates across age, community, and multi-variable preferences—freeing matchmakers to focus strictly on high-judgment human curation. Owned end-to-end GTM, Meta Ad campaign coordination, partnership integrations, and post-sales conversion funnels to drive 500+ sign-ups for the $99 Membership tier.",
    nodeFlow: ["Meta Ads & Partnerships", "Preference & Compatibility Algorithm", "Automated Matchmaker Shortlist", "Post-Sales Funnel", "500+ $99 Sign-ups"],
    stack: ["Matching Algorithms", "Meta Ads", "Post-Sales Funnels", "Partnership Ops", "Conversion Optimization"],
    outcomes: "500+ paid $99 memberships. Matchmaker productivity dramatically improved by eliminating manual spreadsheet triage.",
  },
  {
    id: 7,
    number: "07",
    title: "VertaFlow Agency & Live NIFTY50 Algo Trading Bot",
    category: "Bootstrapped Agency & Quantitative Python",
    metric: "13 live strategies · Global clients (US/EU/IN)",
    summary:
      "Founded and ran a profitable B2B AI automation agency serving US, European, and Indian clients, and engineered a live production NIFTY50 intraday trading system via Zerodha API.",
    accentColor: "#10B981",
    problem:
      "Needed end-to-end technical delivery across international B2B automation clients while building an automated algorithmic execution system for Indian index markets.",
    architecture:
      "Bootstrapped VertaFlow with zero external capital—scoping, building, and delivering voice agents, outbound pipelines, LinkedIn engines, and content systems across India, the US, and Europe while owning proposals, invoicing, and client delivery. Independently engineered a fully automated NIFTY50 intraday trading bot running 13 proprietary strategies integrated with the Zerodha Kite Connect API, backtested and live in production.",
    nodeFlow: ["Market Data Stream", "13 Proprietary Python Strategies", "Risk & Position Sizing Engine", "Zerodha Kite Connect API Execution"],
    stack: ["Python", "Zerodha Kite Connect API", "Backtesting", "VAPI / Voice AI", "Outbound Pipelines", "Agency Ops"],
    outcomes: "13 live trading strategies in production. Global B2B clients (US/EU/IN) served with zero outside capital. Full agency ops running independently.",
  },
];

// ---- Physics card wrapper (inline, specific to deck cards) ----
function DeckPhysicsWrapper({
  children,
  isActive,
  className = "",
}: {
  children: React.ReactNode;
  isActive: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0.5);
  const rawY = useMotionValue(0.5);
  const cfg = { stiffness: 200, damping: 22, mass: 0.8 };
  const sx = useSpring(rawX, cfg);
  const sy = useSpring(rawY, cfg);

  const rotX = useTransform(sy, [0, 1], isActive ? [10, -10] : [4, -4]);
  const rotY = useTransform(sx, [0, 1], isActive ? [-10, 10] : [-4, 4]);

  const dent = useTransform(
    [sx, sy],
    ([x, y]: number[]) =>
      `radial-gradient(circle 100px at ${x * 100}% ${y * 100}%, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.08) 52%, transparent 68%)`
  );
  const rim = useTransform(
    [sx, sy],
    ([x, y]: number[]) =>
      `radial-gradient(ellipse 110px 70px at ${(1 - x) * 100}% ${(1 - y) * 100}%, rgba(255,255,255,0.04) 0%, transparent 65%)`
  );

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isActive) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    rawX.set(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)));
    rawY.set(Math.max(0, Math.min(1, (e.clientY - r.top) / r.height)));
  };
  const onLeave = () => { rawX.set(0.5); rawY.set(0.5); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d", willChange: "transform" }}
      className={`relative ${className}`}
    >
      {children}
      <motion.div className="absolute inset-0 rounded-[inherit] pointer-events-none z-10" style={{ background: dent }} />
      <motion.div className="absolute inset-0 rounded-[inherit] pointer-events-none z-10" style={{ background: rim }} />
    </motion.div>
  );
}

// ---- Node pipeline ----
function NodeFlow({ nodes, accent }: { nodes: string[]; accent: string }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {nodes.map((n, i) => (
        <div key={n} className="flex items-center gap-1.5">
          <span
            className="font-mono text-[10px] px-2 py-1 rounded border"
            style={{ borderColor: `${accent}30`, color: accent, backgroundColor: `${accent}10` }}
          >
            {n}
          </span>
          {i < nodes.length - 1 && (
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2.5" opacity="0.4">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}

// ---- Case study modal ----
function CaseModal({ p, onClose }: { p: Project; onClose: () => void }) {
  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", fn);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", fn); document.body.style.overflow = ""; };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
      />
      <motion.div
        initial={{ y: 48, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 48, opacity: 0 }}
        transition={{ type: "spring", damping: 30, stiffness: 320 }}
        className="relative z-10 w-full sm:max-w-2xl max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-xl bg-[#0E0E10] border border-[#1C1C1E] shadow-2xl"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 px-6 pt-6 pb-5 bg-[#0E0E10] border-b border-[#1C1C1E]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="font-mono text-[10px] text-[#52525B] tracking-widest uppercase">{p.category}</span>
              <h2 className="font-display font-bold text-xl text-[#FAFAFA] mt-1 leading-tight">{p.title}</h2>
              <p className="font-mono text-xs mt-1" style={{ color: p.accentColor }}>{p.metric}</p>
            </div>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-[#1C1C1E] text-[#52525B] hover:text-[#A1A1AA] transition-colors flex-shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        <div className="px-6 py-6 space-y-6">
          <div>
            <p className="font-mono text-[10px] text-[#3f3f46] uppercase tracking-widest mb-2">Problem</p>
            <p className="font-body text-sm text-[#A1A1AA] leading-relaxed">{p.problem}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] text-[#3f3f46] uppercase tracking-widest mb-2">Architecture & Execution</p>
            <p className="font-body text-sm text-[#A1A1AA] leading-relaxed">{p.architecture}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] text-[#3f3f46] uppercase tracking-widest mb-3">System Pipeline</p>
            <div className="p-4 rounded-lg bg-black/40 border border-[#1C1C1E]">
              <NodeFlow nodes={p.nodeFlow} accent={p.accentColor} />
            </div>
          </div>
          <div>
            <p className="font-mono text-[10px] text-[#3f3f46] uppercase tracking-widest mb-3">Stack</p>
            <div className="flex flex-wrap gap-1.5">
              {p.stack.map((t) => (
                <span key={t} className="font-mono text-[10px] px-2 py-1 rounded bg-[#111114] border border-[#1C1C1E] text-[#71717A]">{t}</span>
              ))}
            </div>
          </div>
          <div className="p-4 rounded-lg border border-[#1C1C1E]">
            <p className="font-mono text-[10px] uppercase tracking-widest mb-2" style={{ color: p.accentColor }}>Outcomes</p>
            <p className="font-body text-sm text-[#A1A1AA] leading-relaxed">{p.outcomes}</p>
          </div>
          <div className="pt-2 pb-1 border-t border-[#1C1C1E] flex flex-col sm:flex-row sm:items-center gap-3">
            <p className="font-body text-sm text-[#52525B] flex-1">Want this built for your company?</p>
            <button
              onClick={() => { onClose(); setTimeout(() => document.querySelector("#work-with-me")?.scrollIntoView({ behavior: "smooth" }), 300); }}
              className="flex-shrink-0 px-4 py-2 bg-[#FAFAFA] hover:bg-white text-[#09090B] font-semibold rounded-lg text-sm font-body transition-colors"
            >
              Work with me
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ---- Single deck card ----
function DeckCard({
  project,
  relIdx,
  isActive,
  onActivate,
  onOpenModal,
}: {
  project: Project;
  relIdx: number;
  isActive: boolean;
  onActivate: () => void;
  onOpenModal: () => void;
}) {
  const absIdx = Math.abs(relIdx);
  const scale = isActive ? 1 : Math.max(0.93 - absIdx * 0.025, 0.86);
  const y = isActive ? 0 : Math.min(absIdx * 12, 32);
  const opacity = isActive ? 1 : Math.max(1 - absIdx * 0.28, 0.25);
  const zIndex = isActive ? 20 : 20 - absIdx;

  return (
    <motion.div
      layout
      style={{ position: "absolute", width: "100%", zIndex }}
      animate={{ scale, y, opacity, rotateX: isActive ? 0 : relIdx * -1.5 }}
      transition={{ type: "spring", damping: 28, stiffness: 220 }}
      onClick={isActive ? undefined : onActivate}
      className={!isActive ? "cursor-pointer" : ""}
    >
      <DeckPhysicsWrapper isActive={isActive} className="rounded-xl border border-[#1C1C1E] bg-[#0E0E10]">
        <div className="relative z-20 p-6 sm:p-8">
          <div className="flex items-start justify-between mb-6">
            <span className="font-mono text-[10px] text-[#52525B] tracking-widest uppercase">{project.category}</span>
            <span className="font-mono text-[10px]" style={{ color: project.accentColor }}>{project.metric}</span>
          </div>

          <div className="mb-1">
            <span className="font-display font-bold text-6xl sm:text-7xl" style={{ color: project.accentColor, opacity: 0.12 }}>
              {project.number}
            </span>
          </div>

          <h3 className="font-display font-bold text-xl sm:text-2xl text-[#FAFAFA] leading-tight mb-4">
            {project.title}
          </h3>
          <p className="font-body text-sm text-[#71717A] leading-relaxed mb-6">{project.summary}</p>

          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.stack.slice(0, 4).map((s) => (
              <span key={s} className="font-mono text-[10px] px-2 py-1 rounded bg-black/40 border border-[#1C1C1E] text-[#52525B]">{s}</span>
            ))}
            {project.stack.length > 4 && (
              <span className="font-mono text-[10px] px-2 py-1 rounded bg-black/40 border border-[#1C1C1E] text-[#52525B]">+{project.stack.length - 4}</span>
            )}
          </div>

          {isActive && (
            <button
              onClick={onOpenModal}
              className="inline-flex items-center gap-2 font-mono text-xs border border-[#27272A] hover:border-[#52525B] text-[#71717A] hover:text-[#A1A1AA] px-3 py-2 rounded-lg transition-colors"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              Full case study
            </button>
          )}
        </div>
      </DeckPhysicsWrapper>
    </motion.div>
  );
}

// ---- Grid card ----
function GridCard({ p, onOpen }: { p: Project; onOpen: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#0E0E10] border border-[#1C1C1E] rounded-xl p-5 cursor-pointer hover:border-[#27272A] transition-all group"
      onClick={onOpen}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[10px] text-[#52525B] uppercase tracking-widest">{p.category}</span>
        <span className="font-mono font-bold text-3xl" style={{ color: p.accentColor, opacity: 0.2 }}>{p.number}</span>
      </div>
      <h3 className="font-display font-semibold text-sm text-[#FAFAFA] mb-2 leading-snug">{p.title}</h3>
      <p className="font-mono text-[10px] mb-3" style={{ color: p.accentColor }}>{p.metric}</p>
      <p className="font-body text-xs text-[#52525B] line-clamp-2">{p.summary}</p>
    </motion.div>
  );
}

// ---- Main export ----
export default function SystemsDeck() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"deck" | "grid">("deck");
  const [modal, setModal] = useState<Project | null>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const goTo = useCallback(
    (idx: number) => setActiveIndex(((idx % projects.length) + projects.length) % projects.length),
    []
  );

  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (modal) return;
      if (e.key === "ArrowLeft") goTo(activeIndex - 1);
      if (e.key === "ArrowRight") goTo(activeIndex + 1);
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [activeIndex, modal, goTo]);

  const visible = projects
    .map((p, i) => ({ p, rel: i - activeIndex }))
    .filter(({ rel }) => Math.abs(rel) <= 2)
    .sort((a, b) => Math.abs(b.rel) - Math.abs(a.rel));

  return (
    <section id="systems" className="relative py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <span className="font-mono text-xs text-[#52525B] tracking-widest uppercase block mb-2">
            Flagship systems
          </span>
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#FAFAFA] tracking-tight">
              7 production systems
            </h2>
            <div className="inline-flex items-center gap-0.5 p-0.5 rounded-lg bg-[#0E0E10] border border-[#1C1C1E]">
              <button
                onClick={() => setViewMode("deck")}
                className={`px-3 py-1.5 rounded-md text-xs font-mono transition-colors ${viewMode === "deck" ? "bg-[#1C1C1E] text-[#FAFAFA]" : "text-[#52525B] hover:text-[#A1A1AA]"}`}
              >
                Deck
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={`px-3 py-1.5 rounded-md text-xs font-mono transition-colors ${viewMode === "grid" ? "bg-[#1C1C1E] text-[#FAFAFA]" : "text-[#52525B] hover:text-[#A1A1AA]"}`}
              >
                Grid
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {viewMode === "deck" ? (
            <motion.div key="deck" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {/* Deck container */}
              <div
                className="relative"
                style={{ height: 480, perspective: "1200px" }}
                onTouchStart={(e) => setTouchStart(e.touches[0].clientX)}
                onTouchEnd={(e) => {
                  if (touchStart === null) return;
                  const diff = touchStart - e.changedTouches[0].clientX;
                  if (Math.abs(diff) > 48) { if (diff > 0) goTo(activeIndex + 1); else goTo(activeIndex - 1); }
                  setTouchStart(null);
                }}
              >
                {visible.map(({ p, rel }) => (
                  <DeckCard
                    key={p.id}
                    project={p}
                    relIdx={rel}
                    isActive={rel === 0}
                    onActivate={() => goTo(activeIndex + rel)}
                    onOpenModal={() => setModal(p)}
                  />
                ))}
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between mt-8 px-1">
                <button
                  onClick={() => goTo(activeIndex - 1)}
                  className="p-2.5 border border-[#1C1C1E] hover:border-[#27272A] text-[#52525B] hover:text-[#A1A1AA] rounded-lg transition-colors bg-[#0E0E10]"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>

                <div className="flex items-center gap-4">
                  <div className="flex gap-1.5">
                    {projects.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => goTo(i)}
                        className={`rounded-full transition-all ${i === activeIndex ? "w-4 h-1.5 bg-[#FAFAFA]" : "w-1.5 h-1.5 bg-[#27272A] hover:bg-[#3f3f46]"}`}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-xs text-[#3f3f46]">{activeIndex + 1} / {projects.length}</span>
                </div>

                <button
                  onClick={() => goTo(activeIndex + 1)}
                  className="p-2.5 border border-[#1C1C1E] hover:border-[#27272A] text-[#52525B] hover:text-[#A1A1AA] rounded-lg transition-colors bg-[#0E0E10]"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>

            </motion.div>
          ) : (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
            >
              {projects.map((p) => (
                <GridCard key={p.id} p={p} onOpen={() => setModal(p)} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {modal && <CaseModal p={modal} onClose={() => setModal(null)} />}
      </AnimatePresence>
    </section>
  );
}
