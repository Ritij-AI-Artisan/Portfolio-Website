"use client";

import { useRef, useState, type ReactNode, type ElementType } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";

export const EASE = [0.22, 1, 0.36, 1] as const;

export function introDelay() {
  if (typeof window === "undefined") return 1.9;
  return sessionStorage.getItem("intro-seen") ? 0.15 : 1.9;
}

export function SplitReveal({
  text,
  as: Tag = "span",
  className = "",
  delay = 0,
  stagger = 0.045,
  immediate = false,
  accent = [],
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
  accent?: string[];
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const show = immediate || inView;
  const words = text.split(" ");
  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className={`inline-block ${accent.includes(w.replace(/[.,]/g, "")) ? "text-[#E85D04]" : ""}`}
            initial={{ y: "105%" }}
            animate={show ? { y: 0 } : {}}
            transition={{ duration: 0.75, ease: EASE, delay: delay + i * stagger }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function FadeUp({
  children,
  className = "",
  delay = 0,
  y = 24,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

export function ArrowCircle({ dark = false, size = 28 }: { dark?: boolean; size?: number }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-rotate-45 ${
        dark ? "bg-[#0C0B09] text-white" : "bg-[#E85D04] text-white"
      }`}
      style={{ width: size, height: size }}
    >
      <svg width={size * 0.45} height={size * 0.45} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    </span>
  );
}

type Trail = { id: number; x: number; y: number; src: string; r: number };

export function ImageTrail({ images, children, className = "" }: { images: string[]; children: ReactNode; className?: string }) {
  const [items, setItems] = useState<Trail[]>([]);
  const last = useRef({ x: 0, y: 0 });
  const idx = useRef(0);
  const id = useRef(0);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (Math.hypot(x - last.current.x, y - last.current.y) < 110) return;
    last.current = { x, y };
    const item = { id: id.current++, x, y, src: images[idx.current++ % images.length], r: Math.random() * 14 - 7 };
    setItems((prev) => [...prev.slice(-5), item]);
    setTimeout(() => setItems((prev) => prev.filter((p) => p.id !== item.id)), 900);
  };

  return (
    <div className={`relative ${className}`} onMouseMove={onMove}>
      <div className="pointer-events-none absolute inset-0 z-0 overflow-visible">
        {items.map((it) => (
          <motion.div
            key={it.id}
            className="absolute w-40 h-28 sm:w-52 sm:h-36 rounded-xl overflow-hidden shadow-2xl"
            style={{ left: it.x, top: it.y, x: "-50%", y: "-50%" }}
            initial={{ scale: 0.4, opacity: 0, rotate: it.r }}
            animate={{ scale: [0.4, 1, 1, 0.9], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 0.9, times: [0, 0.2, 0.7, 1], ease: "easeOut" }}
          >
            <Image src={it.src} alt="" fill sizes="208px" className="object-cover" />
          </motion.div>
        ))}
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export function Magnetic({ children, strength = 0.3, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

  const onMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    if (window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span style={{ x: sx, y: sy }} onMouseMove={onMove} onMouseLeave={reset} className={`inline-flex ${className}`}>
      {children}
    </motion.span>
  );
}

export const IMG =(id: string, w = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;
