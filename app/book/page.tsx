import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CalEmbed from "@/components/CalEmbed";
import { SplitReveal, FadeUp } from "@/components/anim";

const EMAIL = "ritij.sri@ritij.in";
const LINKEDIN = "https://www.linkedin.com/in/ritij-srivastava/";
const SUBHEAD = "I build GTM engines from zero: CRM, outbound, and AI automations that do the grunt work.";

export const metadata: Metadata = {
  title: "Let's talk GTM — Book a call with Ritij Srivastava",
  description: SUBHEAD,
  alternates: { canonical: "/book" },
  openGraph: {
    title: "Let's talk GTM — Ritij Srivastava",
    description: SUBHEAD,
    url: "/book",
    siteName: "Ritij Srivastava",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Let's talk GTM — Ritij Srivastava",
    description: SUBHEAD,
  },
};

const topics = [
  {
    n: "01",
    title: "Hiring me full-time",
    body: "GTM Engineer, Growth or Founder's Office — embedded in your team and owning revenue ops end to end.",
  },
  {
    n: "02",
    title: "Fractional or project GTM",
    body: "A scoped build: CRM setup, an outbound engine, or AI automations that take work off your team's plate.",
  },
  {
    n: "03",
    title: "A quick GTM teardown",
    body: "Bring your current setup. I'll tell you what's leaking and what I'd fix first — no strings attached.",
  },
];

export default function BookPage() {
  return (
    <main className="min-h-screen bg-[#F7F2EA] text-[#0C0B09]">
      {/* Header */}
      <header className="max-w-5xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="relative w-8 h-8 rounded-full overflow-hidden ring-2 ring-[#E85D04]/40">
            <Image src="/profile.jpg" alt="" fill sizes="32px" className="object-cover object-[50%_25%]" priority />
          </span>
          <span className="font-display font-bold text-[17px]">Ritij</span>
        </Link>
        <Link href="/" className="font-body text-sm text-[#5E5852] hover:text-[#E85D04] transition-colors">
          ← Back to site
        </Link>
      </header>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 pt-8 sm:pt-14 pb-10 sm:pb-14">
        <div className="inline-flex items-center gap-2 bg-white border border-[#E4DED4] rounded-full pl-2.5 pr-3.5 py-1.5 mb-6">
          <span className="relative flex w-2 h-2">
            <span className="absolute inline-flex w-full h-full rounded-full bg-[#E85D04] opacity-75 animate-ping" />
            <span className="relative inline-flex w-2 h-2 rounded-full bg-[#E85D04]" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0C0B09]">Free 30-min call</span>
        </div>

        <h1 className="font-display font-semibold tracking-[-0.045em] leading-[0.95] text-[clamp(52px,11vw,128px)]">
          <SplitReveal text="Let's talk GTM" accent={["GTM"]} immediate />
        </h1>
        <FadeUp delay={0.25}>
          <p className="font-body text-[17px] sm:text-xl text-[#5E5852] leading-relaxed mt-5 max-w-2xl">{SUBHEAD}</p>
          <a
            href="#calendar"
            className="group inline-flex items-center gap-3 mt-8 pl-5 pr-1.5 py-1.5 bg-[#0C0B09] text-white font-display font-semibold text-sm rounded-full"
          >
            Pick a time
            <span className="w-7 h-7 rounded-full bg-[#E85D04] flex items-center justify-center transition-transform duration-300 group-hover:translate-y-0.5">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
            </span>
          </a>
        </FadeUp>
      </section>

      {/* Who I am */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 pb-12 sm:pb-16">
        <FadeUp className="grid grid-cols-[64px_1fr] sm:grid-cols-[88px_1fr] gap-4 sm:gap-6 items-start border-t border-[#0C0B09] pt-8">
          <span className="relative w-16 h-16 sm:w-[88px] sm:h-[88px] rounded-2xl overflow-hidden">
            <Image src="/profile.jpg" alt="Ritij Srivastava" fill sizes="88px" className="object-cover object-[50%_25%]" />
          </span>
          <div>
            <p className="font-mono text-[11px] text-[#8C8580] uppercase tracking-[0.18em] mb-3">Who I am</p>
            <p className="font-body text-[16px] sm:text-[18px] leading-relaxed text-[#0C0B09] max-w-3xl">
              Founder&apos;s Office and GTM Engineer. I built the CRM and sales engine for a 40-person sales team,
              launched a product that brought in 50+ leads in its first month, and have spent 3 years running an
              AI automation agency for clients across India, the US and Europe.
            </p>
          </div>
        </FadeUp>
      </section>

      {/* What we can talk about */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 pb-14 sm:pb-20">
        <FadeUp>
          <h2 className="font-display font-semibold tracking-[-0.03em] text-[32px] sm:text-[44px] leading-none mb-6 sm:mb-8">
            What we can talk about
          </h2>
        </FadeUp>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          {topics.map((t, i) => (
            <FadeUp key={t.n} delay={i * 0.08}>
              <div className="h-full bg-white rounded-[22px] border border-[#E4DED4] p-6 hover:border-[#E85D04] hover:-translate-y-1 transition-all duration-300">
                <span className="font-mono text-xs text-[#E85D04]">{t.n}</span>
                <h3 className="font-display font-semibold text-xl mt-6 mb-2">{t.title}</h3>
                <p className="font-body text-[15px] text-[#5E5852] leading-relaxed">{t.body}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* Calendar */}
      <section id="calendar" className="scroll-mt-6 max-w-5xl mx-auto px-3 sm:px-8 pb-12">
        <div className="px-2 sm:px-0 mb-5 sm:mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <h2 className="font-display font-semibold tracking-[-0.03em] text-[32px] sm:text-[44px] leading-none">Pick a time</h2>
          <p className="font-mono text-xs text-[#8C8580]">Times shown in your timezone</p>
        </div>
        <div className="bg-white rounded-[22px] border border-[#E4DED4] p-1.5 sm:p-3 overflow-hidden">
          <CalEmbed />
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-5xl mx-auto px-5 sm:px-8 pb-12 pt-2 flex flex-col sm:flex-row gap-2 sm:gap-6 font-body text-sm text-[#5E5852]">
        <p>
          Prefer email?{" "}
          <a href={`mailto:${EMAIL}`} className="text-[#0C0B09] font-medium underline underline-offset-4 decoration-[#E85D04] hover:text-[#E85D04]">
            {EMAIL}
          </a>
        </p>
        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="text-[#0C0B09] font-medium underline underline-offset-4 decoration-[#E85D04] hover:text-[#E85D04]">
          LinkedIn
        </a>
      </footer>
    </main>
  );
}
