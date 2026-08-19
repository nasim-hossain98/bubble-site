"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

/* ── Prize data ── */
const prizes = [
  {
    place: "1st Place",
    title: "Grand Champion",
    prize: "$4,000",
    icon: "🥇",
    gradient: "from-amber-300 via-yellow-200 to-amber-400",
    glowColor: "rgba(251, 191, 36, 0.2)",
    borderAccent: "hover:border-amber-400/40",
    description: "The ultimate bubble creation that pushes all boundaries.",
  },
  {
    place: "2nd Place",
    title: "Runner Up",
    prize: "$2,500",
    icon: "🥈",
    gradient: "from-slate-200 via-gray-100 to-slate-300",
    glowColor: "rgba(203, 213, 225, 0.15)",
    borderAccent: "hover:border-slate-300/40",
    description: "Outstanding execution and creative vision.",
  },
  {
    place: "3rd Place",
    title: "Rising Star",
    prize: "$1,500",
    icon: "🥉",
    gradient: "from-amber-500 via-orange-300 to-amber-600",
    glowColor: "rgba(245, 158, 11, 0.15)",
    borderAccent: "hover:border-amber-500/40",
    description: "A fresh take that impressed the judges.",
  },
  {
    place: "Best Native Mobile",
    title: "Mobile Excellence",
    prize: "$1,000",
    icon: "📱",
    gradient: "from-cyan-300 via-teal-200 to-cyan-400",
    glowColor: "rgba(34, 211, 238, 0.15)",
    borderAccent: "hover:border-cyan-400/40",
    description: "The best fully functional Bubble mobile app.",
  },
  {
    place: "Community Fave",
    title: "People's Choice",
    prize: "$1,000",
    icon: "⭐️",
    gradient: "from-fuchsia-300 via-pink-200 to-violet-400",
    glowColor: "rgba(217, 70, 239, 0.15)",
    borderAccent: "hover:border-fuchsia-400/40",
    description: "Voted on by the community — the crowd favorite.",
  },
];

/* ── Single prize card ── */
function PrizeCard({
  prize,
  index,
  variant = "inline",
}: {
  prize: (typeof prizes)[number];
  index: number;
  variant?: "inline" | "centered";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const centered = variant === "centered";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      }}
      className="h-full"
    >
      <motion.div
        whileHover={{ scale: 1.02, y: -4 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="h-full"
      >
        <div
          className={`group relative h-full rounded-2xl border border-white/[0.06] p-7 md:p-8 transition-all duration-500 overflow-hidden ${prize.borderAccent} ${
            centered ? "flex flex-col items-center justify-center text-center" : ""
          }`}
          style={{
            boxShadow: isInView
              ? `0 4px 40px ${prize.glowColor}, inset 0 1px 0 rgba(255,255,255,0.05)`
              : "inset 0 1px 0 rgba(255,255,255,0.04)",
          }}
        >
          {/* Top shimmer */}
          <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />



          {/* Featured badge */}
          {index === 0 && (
            <div className="mb-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-400 to-yellow-200 px-4 py-1.5 text-xs font-bold text-amber-900 shadow-lg shadow-amber-400/20">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-600 animate-pulse" />
                Featured Prize
              </span>
            </div>
          )}

          {/* Icon */}
          <div className={`relative mb-4 ${centered ? "mx-auto" : ""}`}>
            <div className="relative text-4xl h-14 w-14 flex items-center justify-center">
              {prize.icon}
            </div>
          </div>

          {/* Place */}
          <div className="text-[11px] font-semibold text-gray-500 uppercase tracking-[0.15em] mb-1">
            {prize.place}
          </div>

          {/* Title */}
          <h3 className="text-lg font-bold text-white mb-1 font-[family-name:var(--font-space-grotesk)]">
            {prize.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-gray-400/80 mb-4 leading-relaxed">
            {prize.description}
          </p>

          {/* Divider */}
          <div className={`h-px w-10 bg-gradient-to-r ${prize.gradient} opacity-40 mb-3 ${centered ? "mx-auto" : ""}`} />

          {/* Prize amount */}
          <div className={`text-2xl md:text-3xl font-bold bg-gradient-to-r ${prize.gradient} bg-clip-text text-transparent font-[family-name:var(--font-space-grotesk)] tracking-tight`}>
            {prize.prize}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── Section ── */
export default function Prizes() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section id="prizes" className="py-24 md:py-32 px-6 md:px-8 relative">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#050508] via-[#0a0a14] to-[#050508]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-amber-500/[0.04] rounded-full blur-[180px]" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-neon-purple/[0.03] rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[300px] h-[300px] bg-neon-cyan/[0.03] rounded-full blur-[100px]" />
      </div>

      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="inline-block text-sm font-semibold text-amber-400/80 uppercase tracking-[0.2em] mb-4">
            Prizes & Awards
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white font-[family-name:var(--font-space-grotesk)]">
            The <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 bg-clip-text text-transparent">Prizes</span>
          </h2>
          <p className="mt-5 text-gray-400/70 max-w-2xl mx-auto text-lg leading-relaxed">
            Over $10,000 in total prizes. Every category is a chance to shine.
          </p>
          <div className="mt-6 mx-auto h-px w-20 bg-gradient-to-r from-transparent via-amber-400/30 to-transparent" />
        </motion.div>

        {/* ── Desktop Bento Grid ── */}
        {/*
          Layout (3 cols, 3 rows):
          ┌──────────────────────────────────┐
          │      1st Place (hero, 3 cols)    │  Row 1
          ├───────────┬──────────┬───────────┤
          │ 2nd Place │ 3rd Place│  Mobile   │  Row 2
          │  (tall,   │          │           │
          │  2 rows)  ├──────────┴──────────┤  Row 3
          │           │   Community Fave    │
          └───────────┴─────────────────────┘
        */}
        <div
          className="hidden md:grid gap-4 md:gap-5"
          style={{
            gridTemplateColumns: "1fr 1fr 1fr",
            gridTemplateRows: "auto 1fr 1fr",
          }}
        >
          {/* Row 1: Hero — 1st Place spans all 3 columns */}
          <div style={{ gridColumn: "1 / -1" }}>
            <PrizeCard prize={prizes[0]} index={0} />
          </div>

          {/* Rows 2-3 left: 2nd Place spans 2 rows */}
          <div style={{ gridRow: "span 2" }}>
            <PrizeCard prize={prizes[1]} index={1} variant="centered" />
          </div>

          {/* Row 2 middle: 3rd Place */}
          <div>
            <PrizeCard prize={prizes[2]} index={2} />
          </div>

          {/* Row 2 right: Best Mobile */}
          <div>
            <PrizeCard prize={prizes[3]} index={3} />
          </div>

          {/* Row 3 middle+right: Community Fave spans 2 columns */}
          <div style={{ gridColumn: "span 2" }}>
            <PrizeCard prize={prizes[4]} index={4} variant="centered" />
          </div>
        </div>

        {/* ── Mobile: stacked ── */}
        <div className="flex md:hidden flex-col gap-4">
          {prizes.map((prize, i) => (
            <PrizeCard key={prize.place} prize={prize} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
