"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { EASE, introDelay, ArrowCircle } from "./anim";
import { scrollToId } from "./SmoothScroll";

const logos = ["mitigata", "urbanmatch", "prodg", "zarplabs"];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [base] = useState(introDelay);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });

  const onMove = (e: React.MouseEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 14);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 10);
  };

  const up = (d: number) => ({
    initial: { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE, delay: base + d },
  });

  return (
    <section
      ref={ref}
      aria-label="Introduction"
      className="relative bg-[#E85D04] p-2.5 sm:p-3 lg:h-screen lg:min-h-[680px] flex flex-col lg:flex-row gap-3"
    >
      {/* ── LEFT — orange stage ── */}
      <div
        onMouseMove={onMove}
        className="relative flex-1 min-w-0 overflow-hidden rounded-[22px] flex flex-col pt-20 lg:pt-24 px-3 sm:px-6"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_90%,#ff7a1f_0%,transparent_60%)] pointer-events-none" />

        {/* Name lockup */}
        <motion.div style={{ y: nameY }} className="relative z-20">
          <motion.span {...up(0)} className="block font-mono text-[11px] text-white/60 tracking-widest mb-1">
            &lt;h1&gt;
          </motion.span>
          <h1 className="font-display font-bold text-white uppercase tracking-[-0.03em] select-none">
            <span className="block overflow-hidden leading-[0.86]">
              <motion.span
                className="block text-[27vw] lg:text-[14.5vw]"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, ease: EASE, delay: base }}
              >
                Ritij
              </motion.span>
            </span>
            <span className="block overflow-hidden leading-[0.95]">
              <motion.span
                className="block text-[10.6vw] lg:text-[5.6vw] text-white/90"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, ease: EASE, delay: base + 0.1 }}
              >
                Srivastava
              </motion.span>
            </span>
          </h1>
          <motion.span {...up(0.2)} className="block font-mono text-[11px] text-white/60 tracking-widest mt-1">
            &lt;/h1&gt;
          </motion.span>
        </motion.div>

        {/* Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: EASE, delay: base + 0.15 }}
          style={{ y: photoY }}
          className="relative z-10 mt-4 -mx-3 sm:-mx-6 aspect-[4/5] sm:aspect-square lg:aspect-auto lg:m-0 lg:absolute lg:right-0 lg:bottom-0 lg:w-[58%] lg:h-[74%]"
        >
          <motion.div style={{ x: sx, y: sy }} className="absolute -inset-3">
            <Image
              src="/profile.jpg"
              alt="Ritij Srivastava"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-[50%_20%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_18%,black_58%,transparent_92%)] lg:[mask-image:radial-gradient(ellipse_62%_72%_at_58%_62%,black_45%,transparent_88%)]"
            />
          </motion.div>
        </motion.div>

        {/* Bottom-left: role, CTAs, trust */}
        <div className="relative z-20 -mt-24 lg:mt-auto pb-5 lg:pb-7 lg:max-w-[44%]">
          <motion.div {...up(0.3)} className="flex items-center gap-3 mb-5">
            <span className="w-8 h-px bg-white/70" />
            <span className="font-mono text-[11px] text-white uppercase tracking-[0.18em]">
              GTM Engineer &amp; AI Systems Builder
            </span>
          </motion.div>

          <motion.div {...up(0.38)} className="flex flex-wrap items-center gap-x-5 gap-y-3 mb-7">
            <button
              onClick={() => scrollToId("#systems")}
              className="group inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 bg-white text-[#0C0B09] font-display font-semibold text-sm rounded-full hover:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] transition-shadow"
            >
              View my work
              <ArrowCircle />
            </button>
            <button
              onClick={() => scrollToId("#contact")}
              className="relative font-display font-semibold text-sm text-white after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:bg-white after:origin-right after:scale-x-100 hover:after:scale-x-0 after:transition-transform"
            >
              Get in touch
            </button>
          </motion.div>

          <motion.div {...up(0.46)} className="flex items-center gap-3">
            <div className="flex -space-x-2.5">
              {logos.map((l) => (
                <span key={l} className="relative w-9 h-9 rounded-full bg-white border-2 border-[#E85D04] overflow-hidden">
                  <Image src={`/logos/${l}.png`} alt={l} fill sizes="36px" className="object-contain p-1" />
                </span>
              ))}
              <span className="w-9 h-9 rounded-full bg-[#0C0B09] border-2 border-[#E85D04] flex items-center justify-center font-mono text-[10px] text-white">
                +2
              </span>
            </div>
            <p className="font-body text-xs text-white/85 leading-snug max-w-[180px]">
              Trusted by founders &amp; operators across 6 startups
            </p>
          </motion.div>
        </div>
      </div>

      {/* ── RIGHT — cream card ── */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: base + 0.1 }}
        className="relative lg:w-[36%] xl:w-[34%] shrink-0 bg-[#F7F2EA] rounded-[22px] flex flex-col p-6 sm:p-8 lg:pt-24"
      >
        <p className="font-display font-semibold text-[#0C0B09] leading-[1.15] text-[26px] sm:text-[30px] xl:text-[34px] tracking-tight">
          Hi, I&apos;m <span className="text-[#E85D04]">Ritij</span>. I build{" "}
          <span className="text-[#E85D04]">fast, automated</span> GTM systems for founders and startups.
        </p>

        <div className="flex-1 min-h-10" />

        <p className="font-mono text-[10px] text-[#8C8580] uppercase tracking-[0.2em] mb-3">Résumé</p>
        <div className="bg-[#EDE8DF] rounded-2xl p-5 mb-4 border border-[#D8D2C8]/60">
          <p className="font-display font-bold text-[#0C0B09] text-lg leading-tight">Ritij Srivastava</p>
          <p className="font-body text-xs text-[#8C8580] mb-5">GTM Engineer · Founder&apos;s Office · AI Automation</p>
          <Link
            href="/Resume-Ritij.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between w-full pl-5 pr-1.5 py-1.5 bg-[#0C0B09] text-white font-display font-semibold text-sm rounded-full"
          >
            Download CV
            <ArrowCircle />
          </Link>
        </div>
        <p className="font-mono text-[10px] text-[#8C8580] uppercase tracking-[0.18em] mb-4">PDF · 1 page</p>

        <div className="flex items-center gap-2">
          <span className="relative flex w-2 h-2">
            <span className="absolute inline-flex w-full h-full rounded-full bg-[#E85D04] opacity-75 animate-ping" />
            <span className="relative inline-flex w-2 h-2 rounded-full bg-[#E85D04]" />
          </span>
          <span className="font-mono text-[11px] text-[#E85D04] uppercase tracking-[0.18em]">Available for work</span>
        </div>
        <p className="font-body text-sm text-[#8C8580] mt-1">Full-time remote · US &amp; UK hours</p>
      </motion.div>
    </section>
  );
}
