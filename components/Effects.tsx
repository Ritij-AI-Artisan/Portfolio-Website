"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed top-0 inset-x-0 h-[3px] origin-left bg-[#E85D04] z-[150] pointer-events-none"
    />
  );
}

type Burst = { id: number; x: number; y: number };

function ClickBurst() {
  const [bursts, setBursts] = useState<Burst[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      const b = { id: id++, x: e.clientX, y: e.clientY };
      setBursts((prev) => [...prev.slice(-4), b]);
      setTimeout(() => setBursts((prev) => prev.filter((p) => p.id !== b.id)), 650);
    };
    window.addEventListener("pointerdown", onDown, { passive: true });
    return () => window.removeEventListener("pointerdown", onDown);
  }, []);

  return (
    <div aria-hidden className="fixed inset-0 z-[150] pointer-events-none overflow-hidden">
      <AnimatePresence>
        {bursts.map((b) => (
          <motion.span
            key={b.id}
            className="absolute w-10 h-10 -ml-5 -mt-5 rounded-full border-2 border-[#E85D04]"
            style={{ left: b.x, top: b.y }}
            initial={{ scale: 0.2, opacity: 0.9 }}
            animate={{ scale: 1.6, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

export default function Effects() {
  return (
    <>
      <ScrollProgress />
      <ClickBurst />
    </>
  );
}
