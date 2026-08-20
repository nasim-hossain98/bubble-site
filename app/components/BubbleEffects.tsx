"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useMemo } from "react";

/* ══════════════════════════════════════════════════════════════════════════════
   UTILITY — Seeded PRNG for deterministic positions
   ══════════════════════════════════════════════════════════════════════════════ */

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/* ══════════════════════════════════════════════════════════════════════════════
   BUBBLE BURST — Cinematic entrance explosion
   Bubbles radiate from center outward in all directions on page load.
   ══════════════════════════════════════════════════════════════════════════════ */

const BURST_COUNT = 45;
const BURST_COLORS = [
  "rgba(139, 92, 246, 0.4)",   // purple
  "rgba(139, 92, 246, 0.25)",
  "rgba(6, 182, 212, 0.35)",   // cyan
  "rgba(6, 182, 212, 0.2)",
  "rgba(245, 158, 11, 0.3)",   // gold
  "rgba(245, 158, 11, 0.15)",
  "rgba(255, 255, 255, 0.15)", // white
  "rgba(255, 255, 255, 0.08)",
];

interface BurstBubble {
  id: number;
  size: number;
  angle: number;       // radians — direction of burst
  distance: number;    // how far it travels
  delay: number;       // stagger delay
  duration: number;    // how long the flight takes
  color: string;
  blur: number;        // glass blur amount
}

function generateBurstData(): BurstBubble[] {
  const rand = seededRandom(777);
  return Array.from({ length: BURST_COUNT }, (_, i) => ({
    id: i,
    size: 6 + rand() * 40,
    angle: (i / BURST_COUNT) * Math.PI * 2 + (rand() - 0.5) * 0.6,
    distance: 120 + rand() * 500,
    delay: rand() * 0.4,
    duration: 1.2 + rand() * 1.0,
    color: BURST_COLORS[Math.floor(rand() * BURST_COLORS.length)],
    blur: rand() > 0.6 ? 1 + rand() * 4 : 0,
  }));
}

function BubbleBurst() {
  const bubbles = useMemo(() => generateBurstData(), []);

  return (
    <div className="fixed inset-0 z-[60] pointer-events-none overflow-hidden">
      {bubbles.map((b) => {
        const endX = Math.cos(b.angle) * b.distance;
        const endY = Math.sin(b.angle) * b.distance;
        return (
          <motion.div
            key={b.id}
            initial={{
              x: "50vw",
              y: "50vh",
              scale: 0,
              opacity: 0,
            }}
            animate={{
              x: `calc(50vw + ${endX}px)`,
              y: `calc(50vh + ${endY}px)`,
              scale: [0, 1.2, 1],
              opacity: [0, 0.9, 0],
            }}
            transition={{
              delay: b.delay,
              duration: b.duration,
              ease: [0.16, 1, 0.3, 1],
              opacity: { duration: b.duration * 1.2, ease: "easeOut" },
            }}
            className="absolute rounded-full"
            style={{
              width: b.size,
              height: b.size,
              background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.3), ${b.color})`,
              boxShadow: `inset -2px -2px 6px rgba(0,0,0,0.3), 0 0 ${b.size * 0.4}px ${b.color}`,
              backdropFilter: b.blur > 0 ? `blur(${b.blur}px)` : undefined,
              border: "1px solid rgba(255,255,255,0.15)",
            }}
          />
        );
      })}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════════
   SCROLL BUBBLES — Persistent rotating background across all sections
   ══════════════════════════════════════════════════════════════════════════════ */

const SCROLL_COUNT = 30;

interface ScrollBubble {
  id: number;
  x: number;        // percent from left
  y: number;        // percent from top (spread across full page height)
  size: number;
  color: string;
  opacity: number;
  floatDuration: number;
  floatDelay: number;
  orbitRadius: number; // circular orbit radius in px
  orbitSpeed: number;  // how fast it orbits (multiplied by scroll)
}

function generateScrollData(): ScrollBubble[] {
  const rand = seededRandom(321);
  const colors = [
    "rgba(139, 92, 246, 0.25)",
    "rgba(139, 92, 246, 0.12)",
    "rgba(6, 182, 212, 0.2)",
    "rgba(6, 182, 212, 0.1)",
    "rgba(245, 158, 11, 0.18)",
    "rgba(245, 158, 11, 0.08)",
    "rgba(255, 255, 255, 0.08)",
  ];
  return Array.from({ length: SCROLL_COUNT }, (_, i) => ({
    id: i,
    x: rand() * 100,
    y: rand() * 100,           // spread across full viewport height percentages
    size: 8 + rand() * 50,
    color: colors[Math.floor(rand() * colors.length)],
    opacity: 0.3 + rand() * 0.5,
    floatDuration: 4 + rand() * 6,
    floatDelay: rand() * 3,
    orbitRadius: 15 + rand() * 40,
    orbitSpeed: 0.2 + rand() * 0.6,
  }));
}

function ScrollBubbles() {
  const bubbles = useMemo(() => generateScrollData(), []);
  const { scrollYProgress } = useScroll();

  // Slow continuous rotation driven by scroll progress (full 360° over entire page)
  const rotation = useTransform(scrollYProgress, [0, 1], [0, 360]);

  return (
    <motion.div
      className="fixed inset-0 z-[1] pointer-events-none overflow-hidden"
      style={{ rotate: rotation }}
    >
      {bubbles.map((b) => (
        <motion.div
          key={b.id}
          className="absolute rounded-full"
          style={{
            left: `${b.x}%`,
            top: `${b.y}%`,
            width: b.size,
            height: b.size,
            opacity: b.opacity,
            background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.2), ${b.color})`,
            boxShadow: `inset -1px -1px 4px rgba(0,0,0,0.2), 0 0 ${b.size * 0.3}px ${b.color}`,
            border: "1px solid rgba(255,255,255,0.08)",
          }}
          animate={{
            y: [0, -b.orbitRadius, 0, b.orbitRadius * 0.6, 0],
            x: [0, b.orbitRadius * 0.4, 0, -b.orbitRadius * 0.3, 0],
            scale: [1, 1.1, 0.95, 1.05, 1],
          }}
          transition={{
            duration: b.floatDuration,
            delay: b.floatDelay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Larger decorative rings that rotate with scroll */}
      <motion.div
        className="absolute rounded-full border border-neon-purple/10"
        style={{
          width: 300,
          height: 300,
          left: "10%",
          top: "20%",
          rotate: useTransform(scrollYProgress, [0, 1], [0, -180]),
        }}
      />
      <motion.div
        className="absolute rounded-full border border-neon-cyan/10"
        style={{
          width: 200,
          height: 200,
          right: "15%",
          top: "50%",
          rotate: useTransform(scrollYProgress, [0, 1], [0, 240]),
        }}
      />
      <motion.div
        className="absolute rounded-full border border-neon-gold/8"
        style={{
          width: 160,
          height: 160,
          left: "60%",
          top: "75%",
          rotate: useTransform(scrollYProgress, [0, 1], [0, -300]),
        }}
      />
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════════
   EXPORTS
   ══════════════════════════════════════════════════════════════════════════════ */

export { BubbleBurst, ScrollBubbles };
