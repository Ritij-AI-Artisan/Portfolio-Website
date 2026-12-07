"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import PhysicsCard from "./PhysicsCard";

const metrics = [
  {
    value: "₹4 Cr+",
    label: "Standalone deal pool",
    sub: "Own accounts · Mitigata",
    numeric: 4,
    prefix: "₹",
    suffix: " Cr+",
    accent: "#10B981",
  },
  {
    value: "40 SDRs",
    label: "Sales team end-to-end",
    sub: "HubSpot CRM built from zero",
    numeric: 40,
    prefix: "",
    suffix: " SDRs",
    accent: "#A1A1AA",
  },
  {
    value: "50+",
    label: "RFQs in 30 days",
    sub: "ThreatOMeter launch",
    numeric: 50,
    prefix: "",
    suffix: "+",
    accent: "#A1A1AA",
  },
  {
    value: "9",
    label: "GTM plays live",
    sub: "Breach · funding · IPO · Product Hunt",
    numeric: 9,
    prefix: "",
    suffix: "",
    accent: "#10B981",
  },
  {
    value: "2,500+",
    label: "HORECA partners",
    sub: "Hotels, cafes, restaurants · 7 cities",
    numeric: 2500,
    prefix: "",
    suffix: "+",
    accent: "#A1A1AA",
  },
  {
    value: "500+",
    label: "Paid $99 memberships",
    sub: "Full-funnel GTM + post-sales",
    numeric: 500,
    prefix: "",
    suffix: "+",
    accent: "#A1A1AA",
  },
];

function CountUp({ target, duration = 1800 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.floor(eased * target));
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => { if (raf.current) cancelAnimationFrame(raf.current); };
  }, [target, duration]);

  return <>{count.toLocaleString()}</>;
}

function MetricCard({ m, i }: { m: (typeof metrics)[0]; i: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: i * 0.07 }}
    >
      <PhysicsCard
        intensity={0.8}
        className="rounded-xl border border-[#1C1C1E] bg-[#0E0E10] p-6 h-full"
      >
        <div className="relative z-20">
          <div
            className="font-display font-bold text-4xl sm:text-5xl mb-2 leading-none tracking-tight"
            style={{ color: m.accent }}
          >
            {inView ? (
              <>
                {m.prefix}
                <CountUp target={m.numeric} />
                {m.suffix}
              </>
            ) : (
              <span className="opacity-0">{m.value}</span>
            )}
          </div>
          <p className="font-display font-semibold text-sm text-[#FAFAFA] mb-1">
            {m.label}
          </p>
          <p className="font-mono text-xs text-[#52525B]">{m.sub}</p>
        </div>
      </PhysicsCard>
    </motion.div>
  );
}

export default function ImpactMetrics() {
  const headerRef = useRef(null);
  const hInView = useInView(headerRef, { once: true, margin: "-50px" });

  return (
    <section id="impact" className="relative py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={hInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="font-mono text-xs text-[#52525B] tracking-widest uppercase block mb-2">
            Proof of impact
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#FAFAFA] tracking-tight">
            Numbers from production
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          {metrics.map((m, i) => (
            <MetricCard key={m.label} m={m} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
