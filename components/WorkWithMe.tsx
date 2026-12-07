"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";

export default function WorkWithMe() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("ritijsrivastava@icloud.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { setCopied(false); }
  };

  return (
    <section ref={ref} id="contact" className="bg-[#F7F2EA] py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="border-t border-[#D8D2C8] pt-10 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <p className="font-mono text-xs text-[#8C8580] uppercase tracking-widest mb-1">Engagement</p>
            <h2 className="font-display font-black text-[#0C0B09] text-3xl sm:text-4xl">Work with me</h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Role card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-[#EDE8DF] rounded-2xl p-6 sm:p-8 border border-[#D8D2C8]"
          >
            <div className="flex items-center gap-2 mb-5">
              <span className="w-2 h-2 rounded-full bg-[#E85D04]" />
              <span className="font-mono text-[10px] text-[#E85D04] uppercase tracking-widest">Full-time · Remote</span>
            </div>

            <h3 className="font-display font-black text-[#0C0B09] text-xl mb-2">
              Founder&apos;s Office
            </h3>
            <p className="font-body text-sm text-[#8C8580] mb-6 leading-relaxed">
              GTM Engineer · AI Automation Specialist · Operations Arm.<br />
              I embed, I own, I build — so you can focus on the company.
            </p>

            <ul className="space-y-3 mb-8">
              {[
                "Available immediately — zero ramp-up",
                "Works US & UK hours — overlap where it matters",
                "Full ownership: CRM, AI agents, outbound engines",
                "Signal-based GTM, n8n / Make automation, HubSpot buildouts",
                "5× Founder's Office across early-stage startups",
                "Built for founders who don't want to babysit their ops",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm font-body text-[#8C8580]">
                  <span className="mt-2 w-1 h-1 rounded-full bg-[#E85D04] shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <button
              onClick={copyEmail}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-[#0C0B09] text-[#F7F2EA] font-display font-semibold text-sm rounded-full hover:bg-[#E85D04] transition-colors"
            >
              {copied ? "Email copied ✓" : "Email me now"}
            </button>
          </motion.div>

          {/* Direct access */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex flex-col gap-4"
          >
            <div className="bg-[#EDE8DF] rounded-2xl p-6 border border-[#D8D2C8] flex-1">
              <p className="font-mono text-[10px] text-[#8C8580] uppercase tracking-widest mb-5">Direct access</p>
              <div className="space-y-3">
                <Link
                  href="/Resume-Ritij.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="flex items-center justify-between p-3 rounded-xl bg-[#F7F2EA] border border-[#D8D2C8] hover:border-[#E85D04] transition-colors group"
                >
                  <div>
                    <p className="font-display font-semibold text-sm text-[#0C0B09]">Resume PDF</p>
                    <p className="font-mono text-[10px] text-[#8C8580]">Download · 1 page</p>
                  </div>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8C8580" strokeWidth="2.5" className="group-hover:stroke-[#E85D04] transition-colors">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                </Link>

                <Link
                  href="https://www.linkedin.com/in/ritij-srivastava/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-[#F7F2EA] border border-[#D8D2C8] hover:border-[#E85D04] transition-colors group"
                >
                  <div>
                    <p className="font-display font-semibold text-sm text-[#0C0B09]">LinkedIn</p>
                    <p className="font-mono text-[10px] text-[#8C8580]">ritij-srivastava</p>
                  </div>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-[#8C8580] group-hover:text-[#E85D04] transition-colors">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </Link>

                <button
                  onClick={copyEmail}
                  className="w-full flex items-center justify-between p-3 rounded-xl bg-[#F7F2EA] border border-[#D8D2C8] hover:border-[#E85D04] transition-colors group"
                >
                  <div className="text-left">
                    <p className="font-display font-semibold text-sm text-[#0C0B09]">Email</p>
                    <p className="font-mono text-[10px] text-[#8C8580]">{copied ? "Copied ✓" : "ritijsrivastava@icloud.com"}</p>
                  </div>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8C8580" strokeWidth="2.5" className="group-hover:stroke-[#E85D04] transition-colors">
                    <rect x="9" y="9" width="13" height="13" rx="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                </button>

                <Link
                  href="https://wa.me/918299014156"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-[#F7F2EA] border border-[#D8D2C8] hover:border-[#E85D04] transition-colors group"
                >
                  <div>
                    <p className="font-display font-semibold text-sm text-[#0C0B09]">WhatsApp</p>
                    <p className="font-mono text-[10px] text-[#8C8580]">+91 82990 14156</p>
                  </div>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-[#8C8580] group-hover:text-[#E85D04] transition-colors">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
