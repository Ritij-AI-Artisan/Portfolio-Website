"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import Image from "next/image";
import { FadeUp, EASE } from "./anim";

const statement = "I'm Ritij. I care about the systems nobody notices until they break.";

function Word({ w, range, progress }: { w: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  const accent = w.startsWith("Ritij");
  return (
    <motion.span style={{ opacity }} className={`inline-block mr-[0.22em] ${accent ? "text-[#E85D04]" : ""}`}>
      {w}
    </motion.span>
  );
}

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "start 0.25"] });
  const photo = useRef<HTMLDivElement>(null);
  const { scrollYProgress: pp } = useScroll({ target: photo, offset: ["start end", "end start"] });
  const photoY = useTransform(pp, [0, 1], ["-8%", "8%"]);
  const words = statement.split(" ");

  return (
    <section id="about" className="bg-[#F7F2EA] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[38%_1fr] gap-10 lg:gap-16 items-center">
        <motion.div
          ref={photo}
          initial={{ clipPath: "inset(12% 12% 12% 12% round 26px)" }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0% round 26px)" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.1, ease: EASE }}
          className="relative aspect-[4/5] overflow-hidden rounded-[26px]"
        >
          <motion.div style={{ y: photoY }} className="absolute -inset-y-[10%] inset-x-0">
            <Image src="/profile.jpg" alt="Ritij Srivastava" fill sizes="(max-width: 1024px) 100vw, 38vw" className="object-cover object-[50%_30%]" />
          </motion.div>
          <div className="absolute left-4 bottom-4 inline-flex items-center gap-2 bg-white/90 backdrop-blur-md rounded-full pl-2 pr-3.5 py-1.5">
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex w-full h-full rounded-full bg-[#E85D04] opacity-75 animate-ping" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-[#E85D04]" />
            </span>
            <span className="font-mono text-[11px] text-[#0C0B09]">Bengaluru · working US &amp; UK hours</span>
          </div>
        </motion.div>

        <div ref={ref}>
          <span className="block font-display font-bold text-[#E85D04] text-7xl leading-none h-10 select-none">&ldquo;</span>
          <p className="font-display font-semibold tracking-[-0.035em] text-[#0C0B09] text-[clamp(34px,5vw,68px)] leading-[1.04]">
            {words.map((w, i) => (
              <Word key={i} w={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
            ))}
          </p>
          <FadeUp delay={0.1}>
            <p className="font-body text-[16px] text-[#5E5852] leading-relaxed mt-8 max-w-xl">
              I&apos;ve sat in five Founder&apos;s Offices across cybersecurity, fintech, consumer and D2C — the person
              who owns the CRM, the outbound engine, the automations and the reporting so the founder doesn&apos;t
              have to. A system is only done when it runs without me watching it.
            </p>
            <a
              href="https://www.linkedin.com/in/ritij-srivastava/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-6 font-display font-semibold text-sm text-[#0C0B09] underline underline-offset-4 decoration-[#E85D04] hover:text-[#E85D04]"
            >
              More on LinkedIn
            </a>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
