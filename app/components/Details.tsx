"use client";

import { useState, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ── Accordion data ── */
const panels = [
  {
    icon: "📝",
    title: "Submission Requirements",
    accent: "from-neon-purple to-neon-cyan",
    glowColor: "rgba(139, 92, 246, 0.15)",
    content: [
      "Demo video (under 3 minutes) showcasing your app",
      "Written description covering what, why, and how you built it",
      "Live app link that is accessible to judges for review",
    ],
  },
  {
    icon: "🎯",
    title: "Evaluation Criteria",
    accent: "from-neon-cyan to-emerald-400",
    glowColor: "rgba(6, 182, 212, 0.15)",
    content: [
      "Functionality — 5 points: Does the app work as intended?",
      "Creativity — 5 points: How original and inventive is the concept?",
      "Design — 5 points: Is the UI polished and visually compelling?",
      "Overall Execution — 5 points: How complete and refined is the experience?",
    ],
  },
  {
    icon: "📅",
    title: "Key Dates",
    accent: "from-neon-gold to-neon-pink",
    glowColor: "rgba(245, 158, 11, 0.15)",
    content: [
      "Awards Livestream: August 27",
      "Native Mobile app category judging: August 25–27",
      "Support email: support@bubble.io for any questions",
    ],
  },
];

/* ── Single accordion panel ── */
function AccordionPanel({
  panel,
  index,
  isOpen,
  onHoverStart,
  onHoverEnd,
}: {
  panel: (typeof panels)[number];
  index: number;
  isOpen: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.12,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      }}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      className="group relative rounded-2xl overflow-hidden"
    >
      {/* ── Outer glow when open ── */}
      <motion.div
        animate={{
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ duration: 0.4 }}
        className="absolute -inset-px rounded-2xl opacity-0 pointer-events-none"
        style={{
          background: `linear-gradient(135deg, ${panel.glowColor}, transparent 60%)`,
        }}
      />

      {/* ── Card body ── */}
      <div
        className={`relative rounded-2xl border transition-all duration-500 ${
          isOpen
            ? "border-white/[0.12] bg-white/[0.06]"
            : "border-white/[0.06] bg-white/[0.03] hover:border-white/[0.1] hover:bg-white/[0.05]"
        }`}
        style={{
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          boxShadow: isOpen
            ? `0 8px 40px ${panel.glowColor}, inset 0 1px 0 rgba(255,255,255,0.06)`
            : "inset 0 1px 0 rgba(255,255,255,0.04)",
        }}
      >
        {/* Header button */}
        <button className="flex items-center justify-between w-full text-left p-6 md:p-7 gap-4">
          <div className="flex items-center gap-4 min-w-0">
            {/* Icon with gradient background */}
            <div
              className={`flex-shrink-0 h-12 w-12 rounded-xl bg-gradient-to-br ${panel.accent} flex items-center justify-center text-xl shadow-lg transition-transform duration-300 group-hover:scale-110`}
              style={{
                boxShadow: isOpen ? `0 4px 20px ${panel.glowColor}` : "none",
              }}
            >
              {panel.icon}
            </div>
            <div>
              <span className="text-lg font-semibold text-white font-[family-name:var(--font-space-grotesk)] block leading-tight">
                {panel.title}
              </span>
              <span className="text-xs text-gray-500 mt-0.5 block">
                {panel.content.length} item{panel.content.length !== 1 ? "s" : ""}
              </span>
            </div>
          </div>

          {/* Plus / Minus toggle */}
          <motion.div
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{
              duration: 0.3,
              ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
            }}
            className={`flex-shrink-0 h-9 w-9 rounded-full flex items-center justify-center transition-all duration-300 ${
              isOpen
                ? "bg-white/10 text-white"
                : "border border-white/10 bg-white/5 text-gray-400 group-hover:border-white/20 group-hover:text-white"
            }`}
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
          </motion.div>
        </button>

        {/* Expandable content */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              key="content"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{
                height: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
                opacity: { duration: 0.25, delay: 0.05 },
              }}
              className="overflow-hidden"
            >
              <div className="px-6 md:px-7 pb-6 md:pb-7">
                {/* Gradient divider */}
                <div
                  className={`h-px w-full bg-gradient-to-r ${panel.accent} opacity-20 mb-5`}
                />
                <ul className="space-y-3.5">
                  {panel.content.map((item, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: i * 0.06,
                        duration: 0.3,
                        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                      }}
                      className="flex items-start gap-3 text-sm text-gray-300 leading-relaxed"
                    >
                      <span
                        className={`mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gradient-to-br ${panel.accent}`}
                      />
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

/* ── Scroll-triggered bubble effects for this section ── */
function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const BUBBLE_COLORS = [
  "rgba(139, 92, 246, 0.35)",
  "rgba(139, 92, 246, 0.18)",
  "rgba(6, 182, 212, 0.3)",
  "rgba(6, 182, 212, 0.15)",
  "rgba(245, 158, 11, 0.25)",
  "rgba(255, 255, 255, 0.12)",
];

function SectionBubbles() {
  const leftBubbles = useMemo(() => {
    const rand = seededRandom(111);
    return Array.from({ length: 8 }, (_, i) => ({
      id: `l${i}`,
      size: 12 + rand() * 36,
      y: 10 + rand() * 80,
      targetX: 20 + rand() * 60,
      delay: rand() * 0.5,
      duration: 1.0 + rand() * 0.8,
      color: BUBBLE_COLORS[Math.floor(rand() * BUBBLE_COLORS.length)],
    }));
  }, []);

  const rightBubbles = useMemo(() => {
    const rand = seededRandom(222);
    return Array.from({ length: 8 }, (_, i) => ({
      id: `r${i}`,
      size: 10 + rand() * 32,
      y: 15 + rand() * 75,
      targetX: 20 + rand() * 60,
      delay: rand() * 0.5,
      duration: 1.0 + rand() * 0.8,
      color: BUBBLE_COLORS[Math.floor(rand() * BUBBLE_COLORS.length)],
    }));
  }, []);

  const burstBubbles = useMemo(() => {
    const rand = seededRandom(333);
    return Array.from({ length: 16 }, (_, i) => ({
      id: `b${i}`,
      size: 6 + rand() * 22,
      angle: (i / 16) * Math.PI * 2 + (rand() - 0.5) * 0.4,
      distance: 60 + rand() * 200,
      delay: rand() * 0.3,
      duration: 0.8 + rand() * 0.6,
      color: BUBBLE_COLORS[Math.floor(rand() * BUBBLE_COLORS.length)],
    }));
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {/* ── Left-side bubbles sliding in ── */}
      {leftBubbles.map((b) => (
        <motion.div
          key={b.id}
          initial={{ x: -80, opacity: 0, scale: 0.5 }}
          whileInView={{ x: b.targetX, opacity: 0.7, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{
            delay: b.delay,
            duration: b.duration,
            ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
          }}
          className="absolute rounded-full"
          style={{
            left: 0,
            top: `${b.y}%`,
            width: b.size,
            height: b.size,
            background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.2), ${b.color})`,
            boxShadow: `inset -1px -1px 3px rgba(0,0,0,0.2), 0 0 ${b.size * 0.3}px ${b.color}`,
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        />
      ))}

      {/* ── Right-side bubbles sliding in ── */}
      {rightBubbles.map((b) => (
        <motion.div
          key={b.id}
          initial={{ x: 80, opacity: 0, scale: 0.5 }}
          whileInView={{ x: -b.targetX, opacity: 0.7, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{
            delay: b.delay,
            duration: b.duration,
            ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
          }}
          className="absolute rounded-full"
          style={{
            right: 0,
            top: `${b.y}%`,
            width: b.size,
            height: b.size,
            background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.2), ${b.color})`,
            boxShadow: `inset -1px -1px 3px rgba(0,0,0,0.2), 0 0 ${b.size * 0.3}px ${b.color}`,
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        />
      ))}

      {/* ── Center burst — cinematic bubble explosion ── */}
      {burstBubbles.map((b) => {
        const endX = Math.cos(b.angle) * b.distance;
        const endY = Math.sin(b.angle) * b.distance;
        return (
          <motion.div
            key={b.id}
            initial={{ x: "50%", y: "50%", scale: 0, opacity: 0 }}
            whileInView={{
              x: `calc(50% + ${endX}px)`,
              y: `calc(50% + ${endY}px)`,
              scale: [0, 1.3, 0.9],
              opacity: [0, 0.8, 0],
            }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              delay: 0.2 + b.delay,
              duration: b.duration,
              ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
              opacity: { duration: b.duration * 1.4, ease: "easeOut" },
            }}
            className="absolute rounded-full"
            style={{
              width: b.size,
              height: b.size,
              background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.3), ${b.color})`,
              boxShadow: `inset -1px -1px 4px rgba(0,0,0,0.2), 0 0 ${b.size * 0.4}px ${b.color}`,
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          />
        );
      })}
    </div>
  );
}

/* ── Section ── */
export default function Details() {
  const [openIndex, setOpenIndex] = useState(0);

  const handleHoverStart = useCallback((index: number) => {
    setOpenIndex(index);
  }, []);

  const handleHoverEnd = useCallback(() => {
    // Keep last hovered panel open (don't close on mouse leave)
    // Uncomment the line below if you want it to close on mouse leave:
    // setOpenIndex(-1);
  }, []);

  return (
    <section id="details" className="relative py-24 md:py-32 px-6 md:px-8">
      <SectionBubbles />
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Two-column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-16 items-start">
          {/* ── Left column: Sticky title ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{
              duration: 0.6,
              ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
            }}
            className="lg:sticky lg:top-28"
          >
            <span className="inline-block text-sm font-semibold text-neon-cyan uppercase tracking-widest mb-4">
              The Rules
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white font-[family-name:var(--font-space-grotesk)] leading-tight">
              The Rules of the{" "}
              <span className="gradient-text">Arena</span>
            </h2>
            <p className="mt-4 text-gray-400 text-lg leading-relaxed max-w-md">
              Everything you need to know to participate and win.
            </p>

            {/* Decorative accent */}
            <div className="mt-8 hidden lg:block">
              <div className="h-px w-16 bg-gradient-to-r from-neon-purple to-neon-cyan" />
              <p className="mt-4 text-xs text-gray-600 leading-relaxed max-w-xs">
                Hover over a panel to explore the details. Judges score on a
                20-point scale.
              </p>
            </div>
          </motion.div>

          {/* ── Right column: Accordion panels ── */}
          <div className="flex flex-col gap-3">
            {panels.map((panel, index) => (
              <AccordionPanel
                key={panel.title}
                panel={panel}
                index={index}
                isOpen={openIndex === index}
                onHoverStart={() => handleHoverStart(index)}
                onHoverEnd={handleHoverEnd}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
