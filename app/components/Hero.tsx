"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";
import { useRef } from "react";

/* Lazy-load the heavy 3D scene with a lightweight fallback */
const BubbleScene = dynamic(() => import("./BubbleScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 z-0 bg-[#050508]">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-neon-purple/10 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-1/3 left-1/3 w-[300px] h-[300px] bg-neon-cyan/8 rounded-full blur-[80px] animate-pulse" />
    </div>
  ),
});

/* ── Cinematic word-by-word entrance ── */
function CinematicWords({
  text,
  className,
  startDelay = 0,
  stagger = 0.1,
  wordClassName,
}: {
  text: string;
  className?: string;
  startDelay?: number;
  stagger?: number;
  wordClassName?: string;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.3em]">
          <motion.span
            className={`inline-block ${wordClassName ?? ""}`}
            initial={{ y: "120%", opacity: 0, scale: 1.15, rotateX: -30 }}
            animate={{ y: "0%", opacity: 1, scale: 1, rotateX: 0 }}
            transition={{
              delay: startDelay + i * stagger,
              duration: 0.7,
              ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
              type: "tween",
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* ── Stagger config ── */
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.6 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
};

const tags = [
  { icon: "📅", text: "Awards: Aug 27" },
  { icon: "💰", text: "$10k Prize Pool" },
  { icon: "🌍", text: "Any Industry" },
];

export default function Hero() {
  const contentRef = useRef(null);
  /* ── Scroll-driven cinematic parallax on headline ── */
  const { scrollY } = useScroll();
  const headlineY = useTransform(scrollY, [0, 600], [0, -120]);
  const headlineOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const headlineScale = useTransform(scrollY, [0, 500], [1, 0.88]);
  const subY = useTransform(scrollY, [0, 600], [0, -60]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* ── 3D Background (lazy loaded) ── */}
      <BubbleScene />

      {/* ── Dark gradient overlay ── */}
      <div className="absolute inset-0 z-[2]">
        <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-[#050508]/80 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-[#050508] to-transparent" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-neon-purple/[0.08] rounded-full blur-[140px]" />
      </div>

      {/* ── Content overlay ── */}
      <motion.div
        ref={contentRef}
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-[3] text-center px-6 max-w-4xl mx-auto"
      >
        {/* ── Headline with scroll parallax ── */}
        <motion.h1
          variants={fadeUp}
          style={{
            y: headlineY,
            opacity: headlineOpacity,
            scale: headlineScale,

          }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-[-0.03em] leading-[1.05] font-[family-name:var(--font-space-grotesk)]"
        >
          <span className="text-white block" style={{ textShadow: "0 0 60px rgba(139,92,246,0.25), 0 0 120px rgba(139,92,246,0.1)" }}>
            <CinematicWords
              text="Build the Future."
              startDelay={0.4}
              stagger={0.1}
            />
          </span>
          <span className="gradient-text block mt-3" style={{ filter: "drop-shadow(0 0 40px rgba(139,92,246,0.3))" }}>
            <CinematicWords
              text="Win $10,000."
              startDelay={1.0}
              stagger={0.12}
            />
          </span>
        </motion.h1>

        {/* ── Sub-headline ── */}
        <motion.p
          variants={fadeUp}
          style={{ y: subY }}
          className="mt-8 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed"
        >
          No limits. No categories. Just your best idea. Build a fully
          functional Bubble app from scratch and compete for the grand prize.
        </motion.p>

        {/* ── CTAs ── */}
        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            href="#details"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            className="group inline-flex items-center justify-center rounded-full bg-gradient-to-r from-neon-purple to-neon-cyan px-8 py-4 text-base font-semibold text-white shadow-lg shadow-neon-purple/25 transition-shadow duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]"
          >
            Learn More
            <svg
              className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </motion.a>
          <motion.a
            href="#submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-8 py-4 text-base font-semibold text-gray-300 backdrop-blur-sm transition-colors duration-300 hover:bg-white/10 hover:text-white hover:border-white/25"
          >
            Submit Your App
          </motion.a>
        </motion.div>

        {/* ── Category tags ── */}
        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          {tags.map((tag) => (
            <span
              key={tag.text}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300 backdrop-blur-sm"
            >
              <span>{tag.icon}</span>
              {tag.text}
            </span>
          ))}
        </motion.div>
      </motion.div>

      {/* ── Scroll indicator (bouncing) ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[3]"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs text-gray-500 tracking-widest uppercase">
            Scroll
          </span>
          <svg
            className="h-5 w-5 text-gray-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
