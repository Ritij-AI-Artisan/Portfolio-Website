"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

interface PhysicsCardProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
  as?: "div" | "li";
}

export default function PhysicsCard({
  children,
  className = "",
  intensity = 1,
}: PhysicsCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0.5);
  const rawY = useMotionValue(0.5);

  const cfg = { stiffness: 220, damping: 24, mass: 0.7 };
  const sx = useSpring(rawX, cfg);
  const sy = useSpring(rawY, cfg);

  // Tilt — card surface curves toward cursor
  const rotX = useTransform(sy, [0, 1], [9 * intensity, -9 * intensity]);
  const rotY = useTransform(sx, [0, 1], [-9 * intensity, 9 * intensity]);

  // Compression dent — cursor location becomes the pressed-in point
  const dent = useTransform(
    [sx, sy],
    ([x, y]: number[]) =>
      `radial-gradient(circle 90px at ${x * 100}% ${y * 100}%, rgba(0,0,0,0.26) 0%, rgba(0,0,0,0.07) 52%, transparent 68%)`
  );

  // Rim light — opposing edge brightens as surface curves away from viewer
  const rim = useTransform(
    [sx, sy],
    ([x, y]: number[]) =>
      `radial-gradient(ellipse 110px 70px at ${(1 - x) * 100}% ${(1 - y) * 100}%, rgba(255,255,255,0.045) 0%, transparent 65%)`
  );

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    rawX.set(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)));
    rawY.set(Math.max(0, Math.min(1, (e.clientY - r.top) / r.height)));
  };

  const onLeave = () => {
    rawX.set(0.5);
    rawY.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        rotateX: rotX,
        rotateY: rotY,
        transformStyle: "preserve-3d",
        willChange: "transform",
      }}
      className={`relative ${className}`}
    >
      {children}
      {/* Compression shadow at cursor */}
      <motion.div
        className="absolute inset-0 rounded-[inherit] pointer-events-none z-10"
        style={{ background: dent }}
      />
      {/* Rim highlight on opposing edge */}
      <motion.div
        className="absolute inset-0 rounded-[inherit] pointer-events-none z-10"
        style={{ background: rim }}
      />
    </motion.div>
  );
}
