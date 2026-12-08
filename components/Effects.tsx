"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useMotionValue, AnimatePresence } from "framer-motion";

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

const INTERACTIVE = "a, button, [role='button'], summary, label";

function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 420, damping: 32, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 420, damping: 32, mass: 0.5 });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!mq.matches) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const t = e.target as Element | null;
      setHover(!!t?.closest?.(INTERACTIVE));
    };
    const leave = () => setVisible(false);
    const press = () => setDown(true);
    const release = () => setDown(false);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", press, { passive: true });
    window.addEventListener("pointerup", release, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    window.addEventListener("blur", leave);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      document.documentElement.removeEventListener("mouseleave", leave);
      window.removeEventListener("blur", leave);
    };
  }, [x, y]);

  if (!enabled) return null;
  const ring = hover ? 56 : 34;
  return (
    <div aria-hidden className="fixed inset-0 z-[160] pointer-events-none mix-blend-difference">
      <motion.span
        className="absolute left-0 top-0 rounded-full border-[1.5px] border-white"
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: ring,
          height: ring,
          opacity: visible ? 1 : 0,
          scale: down ? 0.75 : 1,
          backgroundColor: hover ? "rgba(255,255,255,1)" : "rgba(255,255,255,0)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
      />
      <motion.span
        className="absolute left-0 top-0 w-1.5 h-1.5 rounded-full bg-white"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: visible && !hover ? 1 : 0 }}
        transition={{ duration: 0.15 }}
      />
    </div>
  );
}

export default function Effects() {
  return (
    <>
      <ScrollProgress />
      <ClickBurst />
      <Cursor />
    </>
  );
}
