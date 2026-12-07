"use client";

import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform, type MotionValue } from "framer-motion";
import Image from "next/image";
import { projects, type Project } from "@/lib/data";
import { SplitReveal, FadeUp, ArrowCircle, EASE } from "./anim";
import { scrollToId } from "./SmoothScroll";

function Card({
  p,
  i,
  total,
  progress,
  onOpen,
}: {
  p: Project;
  i: number;
  total: number;
  progress: MotionValue<number>;
  onOpen: (p: Project) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);
  const scale = useTransform(progress, [i / total, 1], [1, 1 - (total - i) * 0.025]);
  const [isLg, setIsLg] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    setIsLg(mq.matches);
    const on = () => setIsLg(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const tone = p.dark
    ? { bg: "bg-[#111110]", ink: "text-[#F7F2EA]", muted: "text-[#8C8580]", tag: "border-[#2A2926] text-[#D8D2C8]", rule: "border-[#2A2926]" }
    : { bg: "bg-white", ink: "text-[#0C0B09]", muted: "text-[#8C8580]", tag: "border-[#D8D2C8] text-[#0C0B09]", rule: "border-[#E4DED4]" };

  return (
    <div ref={ref} className="h-auto lg:h-[calc(100vh-40px)] lg:sticky lg:top-[88px] mb-5 lg:mb-0">
      <motion.article
        style={isLg ? { scale, top: `${i * 14}px` } : undefined}
        className={`relative lg:h-[calc(100vh-120px)] lg:max-h-[720px] origin-top rounded-[26px] overflow-hidden grid grid-cols-1 lg:grid-cols-[minmax(340px,38%)_1fr] p-2.5 gap-2.5 ${tone.bg} shadow-[0_-20px_50px_-30px_rgba(0,0,0,0.25)]`}
      >
        {/* Copy */}
        <div className="flex flex-col p-5 sm:p-7 order-2 lg:order-1">
          <div className={`flex items-center justify-between font-mono text-xs ${tone.muted}`}>
            <span>
              {p.number} / {String(total).padStart(2, "0")}
            </span>
            <span>{p.type}</span>
          </div>

          <h3 className={`font-display font-semibold tracking-[-0.03em] text-[44px] sm:text-[56px] leading-none mt-8 ${tone.ink}`}>{p.title}</h3>
          <p className={`font-mono text-xs mt-3 ${tone.muted}`}>{p.subtitle}</p>
          <p className={`font-body text-[15px] leading-relaxed mt-6 ${p.dark ? "text-[#BDB6AD]" : "text-[#5E5852]"}`}>{p.summary}</p>

          <div className="flex flex-wrap gap-2 mt-5">
            {p.tags.map((t) => (
              <span key={t} className={`font-body text-xs px-3 py-1.5 rounded-full border ${tone.tag}`}>
                {t}
              </span>
            ))}
          </div>

          <div className="flex-1 min-h-6" />

          <div className={`border-t pt-5 mt-6 ${tone.rule}`}>
            <p className="font-display font-semibold text-[#E85D04] text-5xl leading-none tracking-tight">{p.stat}</p>
            <p className={`font-mono text-xs mt-2 ${tone.muted}`}>{p.statLabel}</p>
          </div>

          <button
            onClick={() => onOpen(p)}
            className={`group self-start mt-6 inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full font-display font-semibold text-sm ${
              p.dark ? "bg-[#F7F2EA] text-[#0C0B09]" : "bg-[#0C0B09] text-white"
            }`}
          >
            View case study
            <span className={`w-7 h-7 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:-rotate-45 ${p.dark ? "bg-[#0C0B09] text-white" : "bg-white text-[#0C0B09]"}`}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </button>
        </div>

        {/* Image */}
        <button
          onClick={() => onOpen(p)}
          className="group relative order-1 lg:order-2 rounded-[20px] overflow-hidden aspect-[4/3] lg:aspect-auto"
          aria-label={`Open ${p.title} case study`}
        >
          <motion.div style={{ scale: imgScale }} className="absolute inset-0">
            <Image
              src={p.image}
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-black/10" />
          <div className="absolute left-5 bottom-5 right-5 flex flex-wrap gap-2">
            {p.nodeFlow.slice(0, 3).map((n) => (
              <span key={n} className="font-mono text-[10px] uppercase tracking-wider text-white bg-white/15 backdrop-blur-md border border-white/20 px-2.5 py-1 rounded-full">
                {n}
              </span>
            ))}
          </div>
          <span className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/90 text-[#0C0B09] flex items-center justify-center scale-0 group-hover:scale-100 transition-transform duration-300">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="-rotate-45">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </span>
        </button>
      </motion.article>
    </div>
  );
}

function Modal({ p, onClose }: { p: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center sm:p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-[#0C0B09]/60 backdrop-blur-sm" />
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ duration: 0.55, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
        className="relative z-10 bg-[#F7F2EA] w-full sm:max-w-3xl max-h-[92vh] overflow-y-auto rounded-t-[26px] sm:rounded-[26px]"
      >
        <div className="relative h-56 sm:h-72">
          <Image src={p.image} alt="" fill sizes="768px" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C0B09]/80 to-transparent" />
          <div className="absolute left-6 bottom-5">
            <p className="font-mono text-[11px] text-white/70 uppercase tracking-widest">
              {p.number} · {p.type}
            </p>
            <h2 className="font-display font-semibold text-white text-4xl tracking-tight">{p.title}</h2>
          </div>
          <button onClick={onClose} aria-label="Close" className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center text-[#0C0B09] hover:bg-white">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-7">
          <div>
            <p className="font-mono text-[10px] text-[#8C8580] uppercase tracking-widest mb-2">The situation</p>
            <p className="font-body text-[#0C0B09] leading-relaxed">{p.summary}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] text-[#8C8580] uppercase tracking-widest mb-3">System pipeline</p>
            <div className="flex flex-wrap items-center gap-2">
              {p.nodeFlow.map((n, i) => (
                <motion.span
                  key={n}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  className="flex items-center gap-2"
                >
                  <span className="font-mono text-xs text-[#0C0B09] bg-white border border-[#D8D2C8] px-3 py-1.5 rounded-lg">{n}</span>
                  {i < p.nodeFlow.length - 1 && <span className="text-[#E85D04]">→</span>}
                </motion.span>
              ))}
            </div>
          </div>
          <div className="grid sm:grid-cols-[auto_1fr] gap-6 items-center bg-white rounded-2xl p-5 border border-[#E4DED4]">
            <p className="font-display font-semibold text-[#E85D04] text-5xl leading-none">{p.stat}</p>
            <div>
              <p className="font-mono text-[10px] text-[#8C8580] uppercase tracking-widest mb-1">Outcomes</p>
              <p className="font-body text-sm text-[#0C0B09] leading-relaxed">{p.outcomes}</p>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-[#D8D2C8] pt-5">
            <p className="font-body text-sm text-[#8C8580]">Want this built for your team?</p>
            <button
              onClick={() => {
                onClose();
                setTimeout(() => scrollToId("#contact"), 350);
              }}
              className="group inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 bg-[#0C0B09] text-white font-display font-semibold text-sm rounded-full"
            >
              Work with me <ArrowCircle />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function SystemsDeck() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: container, offset: ["start start", "end end"] });
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <section id="systems" className="bg-[#F1ECE4] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="px-2 sm:px-2 mb-12 sm:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h2 className="font-display font-semibold tracking-[-0.04em] text-[#0C0B09] text-[clamp(48px,8vw,112px)] leading-[0.95]">
            <SplitReveal text="Selected work" />
            <sup className="font-mono text-base sm:text-xl text-[#8C8580] font-normal tracking-normal align-super ml-1">(07)</sup>
          </h2>
          <FadeUp className="md:max-w-xs md:text-right">
            <p className="font-body text-[15px] text-[#5E5852] leading-relaxed">
              Seven systems across five Founder&apos;s Offices — each built from a blank page and still running.
            </p>
            <a href="#experience" className="inline-block mt-3 font-display font-semibold text-sm text-[#0C0B09] underline underline-offset-4 decoration-[#E85D04]">
              Full experience
            </a>
          </FadeUp>
        </div>

        <div ref={container} className="relative">
          {projects.map((p, i) => (
            <Card key={p.number} p={p} i={i} total={projects.length} progress={scrollYProgress} onOpen={setOpen} />
          ))}
        </div>
      </div>

      <AnimatePresence>{open && <Modal p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
