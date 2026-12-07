import { IMG } from "@/components/anim";

export const projects = [
  {
    number: "01",
    title: "Mitigata",
    subtitle: "HubSpot CRM & 40-SDR revenue engine",
    type: "CRM Architecture",
    summary:
      "Architected Mitigata's HubSpot CRM from scratch, purged legacy data, and built Claude Code routines that automate daily EOD reporting across a 40-SDR org.",
    tags: ["HubSpot", "Claude Code", "Sales Ops", "Data Engineering"],
    stat: "₹4Cr+",
    statLabel: "deal pool, 40 SDRs automated",
    image: IMG("photo-1551288049-bebda4e38f71"),
    outcomes: "₹4 Cr+ standalone deal pool. Full 40-SDR org on clean, automated CRM with real-time leadership dashboards.",
    nodeFlow: ["Legacy Data Purge", "HubSpot Schema", "SDR Activity Capture", "Claude EOD Automation", "VP/CBO Dashboards"],
    dark: false,
  },
  {
    number: "02",
    title: "Signal GTM",
    subtitle: "9 trigger-based plays & ThreatOMeter launch",
    type: "Signal GTM",
    summary:
      "Built 9 trigger-based GTM motions around cyber breaches, funding rounds, IPO filings and Product Hunt launches — plus 0-to-1 GTM for ThreatOMeter.",
    tags: ["Signal Intelligence", "Outbound Sequencing", "Reddit GTM"],
    stat: "50+",
    statLabel: "RFQs in 30 days",
    image: IMG("photo-1614064641938-3bbee52942c7"),
    outcomes: "50+ qualified leads in 30 days. 9 repeatable signal-based GTM motions in production.",
    nodeFlow: ["CVE / Breach Feeds", "Signal Enrichment", "Account Prioritization", "Community GTM", "50+ RFQs"],
    dark: true,
  },
  {
    number: "03",
    title: "GenAdvisor",
    subtitle: "VAPI voice AI & multi-channel GTM, US",
    type: "Voice AI",
    summary:
      "Deployed VAPI voice qualification agents, personalised multi-channel outreach and automated HubSpot scheduling for a US-based financial consultancy.",
    tags: ["VAPI", "HubSpot", "LinkedIn", "Email Sequencing"],
    stat: "+2%",
    statLabel: "revenue uplift in 90 days",
    image: IMG("photo-1553775282-20af80779df7"),
    outcomes: "+2% revenue uplift in 90 days. Fully automated lead qualification pipeline for a US client.",
    nodeFlow: ["Multi-Channel Outreach", "VAPI Voice Qualification", "Calendar Booking", "HubSpot Pipeline"],
    dark: false,
  },
  {
    number: "04",
    title: "UrbanMatch",
    subtitle: "Founding team — GTM, BD & events",
    type: "Founding Ops",
    summary:
      "One of 4 founding team members. Owned GTM, BD, event ops and investor pitching, and built the brand from zero — including 41 offline events.",
    tags: ["GTM", "Partnerships", "Events", "Brand"],
    stat: "2,069",
    statLabel: "users · 413 matches · 41 events",
    image: IMG("photo-1540575467063-178a50c2df87"),
    outcomes: "2,069 platform users. 413 matches made. 41 events. Full investor pitch deck and business case.",
    nodeFlow: ["Brand Zero → Launch", "Event Ops (41)", "BD Partnerships", "User Acquisition", "Investor Prep"],
    dark: true,
  },
  {
    number: "05",
    title: "PRODG Global",
    subtitle: "Operations manager, B2B",
    type: "Executive Ops",
    summary:
      "Owned cross-functional ops — governance frameworks, process design, risk & compliance and hiring coordination across global teams.",
    tags: ["Process Design", "Odoo ERP", "Risk & Compliance"],
    stat: "Ops",
    statLabel: "governance, risk & hiring systems",
    image: IMG("photo-1542744173-8e7e53415bb0"),
    outcomes: "Governance workflows deployed. Hiring and onboarding systems built. KPI dashboards live.",
    nodeFlow: ["Governance Workflows", "Odoo ERP Integration", "Risk Frameworks", "KPI Tracking"],
    dark: false,
  },
  {
    number: "06",
    title: "Zarp Labs",
    subtitle: "AI automation & CRM systems",
    type: "AI Automation",
    summary:
      "End-to-end GTM and automation systems — CRM buildouts, outbound automation on n8n / Make.com and AI-assisted workflows for client acquisition.",
    tags: ["n8n", "Make.com", "HubSpot", "AI Agents"],
    stat: "AI",
    statLabel: "full-stack GTM automation",
    image: IMG("photo-1555066931-4365d14bab8c"),
    outcomes: "Production-grade automation systems. CRM fully operational. Outbound engine live.",
    nodeFlow: ["n8n / Make Automation", "CRM Architecture", "Outbound Engine", "AI Workflows"],
    dark: true,
  },
  {
    number: "07",
    title: "Vertaflow",
    subtitle: "Shopify growth & Meta ads, D2C",
    type: "D2C Growth",
    summary:
      "Shopify store optimisation, Meta Ads and email marketing for a D2C brand — focused on CRO, conversion funnels and paid acquisition.",
    tags: ["Meta Ads", "Shopify CRO", "Email"],
    stat: "D2C",
    statLabel: "CRO + paid acquisition",
    image: IMG("photo-1566576721346-d4a3b4eaeb55"),
    outcomes: "Conversion rate improved. Meta campaigns profitable. Email automation live.",
    nodeFlow: ["Shopify CRO Audit", "Meta Ads Campaigns", "Email Sequences", "Performance Dashboards"],
    dark: false,
  },
];

export type Project = (typeof projects)[number];

export const processImages = {
  discover: IMG("photo-1517048676732-d65bc937f952", 1200),
  map: IMG("photo-1598520106830-8c45c2035460", 1200),
  build: IMG("photo-1460925895917-afdab827c52f", 1200),
  launch: IMG("photo-1758691737492-48e8fdd336f7", 1200),
};
