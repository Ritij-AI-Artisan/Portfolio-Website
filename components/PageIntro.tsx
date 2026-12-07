"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const INTRO_MS = 1900;

export default function PageIntro() {
  const [visible, setVisible] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (sessionStorage.getItem("intro-seen")) {
      setVisible(false);
      document.documentElement.dataset.intro = "done";
      return;
    }
    document.documentElement.style.overflow = "hidden";
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / (INTRO_MS - 400), 1);
      setCount(Math.round(100 * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const t = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem("intro-seen", "1");
      document.documentElement.style.overflow = "";
      document.documentElement.dataset.intro = "done";
    }, INTRO_MS);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[200] bg-[#111110] text-[#F7F2EA] flex flex-col justify-between p-6 sm:p-10 overflow-hidden"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#8C8580]">
            <span>Ritij Srivastava</span>
            <span>GTM Engineer</span>
          </div>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold uppercase leading-[0.85] tracking-tight"
              style={{ fontSize: "clamp(64px, 17vw, 260px)" }}
            >
              Launch
            </motion.h1>
          </div>

          <div className="flex items-end justify-between">
            <div className="h-[2px] flex-1 mr-6 bg-[#2A2926] relative overflow-hidden rounded-full">
              <div className="absolute inset-y-0 left-0 bg-[#E85D04]" style={{ width: `${count}%` }} />
            </div>
            <span className="font-display font-bold text-5xl sm:text-7xl tabular-nums leading-none">
              {count}
              <span className="text-[#E85D04]">%</span>
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
