"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

/* ── Profile data ── */
const profiles = [
  {
    name: "Javier",
    role: "Builder",
    description:
      "Innovative problem-solver who turns complex ideas into elegant solutions.",
    initials: "J",
    gradient: "from-violet-400 via-purple-400 to-cyan-400",
    glowColor: "rgba(139, 92, 246, 0.2)",
    borderAccent: "hover:border-violet-400/40",
  },
  {
    name: "Charlota",
    role: "Designer",
    description:
      "Crafts beautiful UX that delights users and simplifies interaction.",
    initials: "C",
    gradient: "from-pink-400 via-rose-400 to-violet-400",
    glowColor: "rgba(236, 72, 153, 0.2)",
    borderAccent: "hover:border-pink-400/40",
  },
  {
    name: "Fernanda",
    role: "Developer",
    description:
      "Writes clean, performant code that scales and inspires.",
    initials: "F",
    gradient: "from-cyan-400 via-teal-300 to-emerald-400",
    glowColor: "rgba(6, 182, 212, 0.2)",
    borderAccent: "hover:border-cyan-400/40",
  },
];

/* ── Sharing tips data ── */
const tips = [
  {
    icon: "🎥",
    title: "30-second walkthrough video",
    note: "Use Loom to record a quick demo of your app in action.",
    gradient: "from-violet-400 to-cyan-400",
  },
  {
    icon: "💬",
    title: "1–2 sentences about your creation",
    note: "Explain what you built, why it matters, and what makes it unique.",
    gradient: "from-pink-400 to-violet-400",
  },
  {
    icon: "🏷️",
    title: "Tag the tool and use #BubbleFreeForAll",
    note: "Spread the word and connect with the community.",
    gradient: "from-cyan-400 to-emerald-400",
  },
];

/* ── Profile card ── */
function ProfileCard({ profile, index }: { profile: (typeof profiles)[number]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.12,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      }}
    >
      <motion.div
        whileHover={{ scale: 1.03, y: -6 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="h-full"
      >
        <div
          className={`group relative h-full rounded-2xl border border-white/[0.06] p-8 text-center transition-all duration-500 overflow-hidden ${profile.borderAccent}`}
          style={{
            background: "rgba(255,255,255,0.02)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)",
          }}
        >
          {/* Top shimmer line */}
          <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

          {/* Corner glow */}
          <div className={`absolute -top-20 -right-20 w-50 h-50 rounded-full bg-gradient-to-br ${profile.gradient} opacity-[0.05] blur-[60px]`} />

          {/* Avatar */}
          <div className="relative mx-auto mb-6">
            {/* Glow behind avatar */}
            <div className={`absolute inset-0 m-auto w-20 h-20 rounded-full bg-gradient-to-br ${profile.gradient} opacity-25 blur-2xl group-hover:opacity-40 transition-opacity duration-500`} />
            <div className={`relative mx-auto h-20 w-20 rounded-full bg-gradient-to-br ${profile.gradient} flex items-center justify-center text-3xl font-bold text-white shadow-lg`}>
              {profile.initials}
            </div>
          </div>

          {/* Name */}
          <h3 className="text-xl font-bold text-white font-[family-name:var(--font-space-grotesk)]">
            {profile.name}
          </h3>

          {/* Role badge */}
          <span className="mt-3 inline-block rounded-full border border-white/10 bg-white/[0.03] px-4 py-1 text-xs font-medium text-gray-400">
            {profile.role}
          </span>

          {/* Divider */}
          <div className="mt-5 mx-auto h-px w-10 bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          {/* Description */}
          <p className="mt-4 text-sm text-gray-400/80 leading-relaxed">
            {profile.description}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── Section ── */
export default function Inspiration() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section id="inspiration" className="py-24 md:py-32 px-6 md:px-8 relative">
      {/* Subtle dot pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      {/* Ambient glows */}
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-violet-500/[0.04] rounded-full blur-[150px]" />
      <div className="absolute bottom-1/3 right-1/4 w-[300px] h-[300px] bg-cyan-500/[0.04] rounded-full blur-[120px]" />

      <div className="max-w-6xl mx-auto relative">
        {/* ── Section Header ── */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="inline-block text-sm font-semibold text-pink-400/80 uppercase tracking-[0.2em] mb-4">
            Social Proof
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white font-[family-name:var(--font-space-grotesk)]">
            Get{" "}
            <span className="bg-gradient-to-r from-pink-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Inspired
            </span>
          </h2>
          <p className="mt-5 text-gray-400/70 max-w-2xl mx-auto text-lg leading-relaxed">
            Meet the creators who are pushing boundaries and building amazing things.
          </p>
          <div className="mt-6 mx-auto h-px w-20 bg-gradient-to-r from-transparent via-pink-400/30 to-transparent" />
        </motion.div>

        {/* ── Profile Cards Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 md:gap-6 mb-12 md:mb-16">
          {profiles.map((profile, index) => (
            <ProfileCard key={profile.name} profile={profile} index={index} />
          ))}
        </div>

        {/* ── Sharing Tips Box ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
        >
          <div
            className="group relative rounded-2xl border border-white/[0.06] p-8 md:p-10 overflow-hidden"
            style={{
              background: "rgba(255,255,255,0.02)",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)",
            }}
          >
            {/* Top shimmer */}
            <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

            {/* Header */}
            <div className="flex items-center gap-3 mb-8">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-pink-400 to-violet-400 flex items-center justify-center text-lg shadow-lg">
                📣
              </div>
              <h3 className="text-xl font-bold text-white font-[family-name:var(--font-space-grotesk)]">
                Share Your Progress
              </h3>
            </div>

            {/* Tips grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {tips.map((tip, i) => (
                <motion.div
                  key={tip.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.1,
                    ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                  }}
                  className="relative rounded-xl border border-white/[0.04] p-5 transition-all duration-300 hover:border-white/[0.1] hover:bg-white/[0.02]"
                >
                  {/* Step number */}
                  <span className="absolute top-4 right-4 text-[10px] font-bold text-gray-600 uppercase tracking-wider">
                    Step {i + 1}
                  </span>

                  <div className="flex items-start gap-4">
                    {/* Icon with gradient background */}
                    <div className={`flex-shrink-0 h-10 w-10 rounded-lg bg-gradient-to-br ${tip.gradient} flex items-center justify-center text-lg opacity-80 group-hover:opacity-100 transition-opacity`}>
                      {tip.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white mb-1.5 leading-snug">
                        {tip.title}
                      </h4>
                      <p className="text-xs text-gray-500 leading-relaxed">
                        {tip.note}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
