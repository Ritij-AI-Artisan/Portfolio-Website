"use client";

import { SplitReveal, FadeUp, ImageTrail } from "./anim";
import { projects } from "@/lib/data";

const platforms = [
  { name: "n8n", note: "workflows" },
  { name: "HubSpot", note: "CRM" },
  { name: "VAPI", note: "voice AI" },
  { name: "Make.com", note: "automation" },
  { name: "Clay", note: "enrichment" },
  { name: "Apollo", note: "outbound" },
  { name: "Claude", note: "agents" },
];

const columns = [
  {
    title: "What I do",
    body: "Outbound engines, CRM architecture and AI automations built from a blank page — signal-based plays, n8n / Make workflows, voice agents and the reporting that ties it together.",
  },
  {
    title: "Who it's for",
    body: "Founders and early-stage teams across the US, UK and India who need revenue operations owned end to end — not another tool nobody maintains.",
  },
  {
    title: "What you get",
    body: "A pipeline that runs without babysitting, clean CRM data you can trust, and an operator in your Founder's Office from day one.",
    link: { label: "About me", href: "#about" },
  },
];

export default function Intro() {
  return (
    <section id="intro" className="bg-[#F7F2EA] pt-24 sm:pt-32 pb-16 sm:pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <ImageTrail images={projects.map((p) => p.image)}>
          <h2 className="font-display font-semibold tracking-[-0.035em] leading-[1.02] text-[clamp(36px,6.4vw,92px)] max-w-[15ch] sm:max-w-none">
            <SplitReveal text="Most revenue leaks between the first signal and the first call." className="text-[#0C0B09]" />{" "}
            <SplitReveal text="I build the systems that close the gap." className="text-[#8C8580]" delay={0.3} />
          </h2>
        </ImageTrail>

        <FadeUp delay={0.15} className="flex flex-wrap gap-2.5 mt-10 sm:mt-14">
          {platforms.map((p) => (
            <span
              key={p.name}
              className="group inline-flex items-center gap-2 pl-3 pr-3.5 py-2 bg-white border border-[#E4DED4] rounded-full hover:border-[#E85D04] hover:-translate-y-0.5 transition-all duration-300"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#E85D04]" />
              <span className="font-display font-semibold text-sm text-[#0C0B09]">{p.name}</span>
              <span className="font-mono text-[11px] italic text-[#8C8580]">{p.note}</span>
            </span>
          ))}
        </FadeUp>

        <div className="mt-16 sm:mt-24 border-t border-[#0C0B09] grid grid-cols-1 md:grid-cols-3">
          {columns.map((c, i) => (
            <FadeUp
              key={c.title}
              delay={i * 0.1}
              className={`pt-6 pb-8 md:pr-8 ${i > 0 ? "md:pl-8 md:border-l border-t md:border-t-0 border-[#D8D2C8]" : ""}`}
            >
              <h3 className="font-display font-semibold text-[#0C0B09] text-lg mb-3">{c.title}</h3>
              <p className="font-body text-[15px] text-[#5E5852] leading-relaxed">
                {c.body}{" "}
                {c.link && (
                  <a href={c.link.href} className="text-[#0C0B09] font-medium underline underline-offset-4 decoration-[#E85D04] hover:text-[#E85D04]">
                    {c.link.label}
                  </a>
                )}
              </p>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
