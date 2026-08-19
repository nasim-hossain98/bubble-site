"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Footer() {
  const ctaRef = useRef(null);
  const isCtaInView = useInView(ctaRef, { once: true, margin: "-100px" });

  return (
    <>
      {/* ── Final CTA Section ── */}
      <section id="submit" className="py-24 md:py-32 px-6 md:px-8 relative overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/10 via-[#050508] to-neon-cyan/10 animate-gradient" />
        </div>

        {/* Pulsing glow behind container */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.div
            animate={{
              opacity: [0.3, 0.6, 0.3],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-[600px] h-[300px] bg-neon-purple/15 rounded-full blur-[120px]"
          />
        </div>

        <div className="max-w-4xl mx-auto relative">
          <motion.div
            ref={ctaRef}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={
              isCtaInView
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.9 }
            }
            transition={{
              duration: 0.7,
              ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
            }}
            className="text-center rounded-3xl border border-white/[0.08] bg-glass backdrop-blur-md p-12 md:p-16 relative"
          >
            {/* Glow pulse on container */}
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 40px rgba(139, 92, 246, 0.1)",
                  "0 0 80px rgba(139, 92, 246, 0.2)",
                  "0 0 40px rgba(139, 92, 246, 0.1)",
                ],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-0 rounded-3xl pointer-events-none"
            />

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white font-[family-name:var(--font-space-grotesk)] mb-6 leading-tight">
              Ready to make your{" "}
              <span className="gradient-text">mark?</span>
            </h2>

            {/* Subtext */}
            <p className="text-lg text-gray-400 max-w-xl mx-auto mb-10 leading-relaxed">
              Don&apos;t wait. The world is waiting to see what you can build
              with Bubble.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <motion.a
                href="#"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-neon-purple to-neon-cyan px-10 py-4 text-base font-semibold text-white shadow-lg shadow-neon-purple/25"
              >
                Submit Your App 🚀
              </motion.a>
              <motion.a
                href="#details"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-10 py-4 text-base font-semibold text-gray-300 backdrop-blur-sm transition-colors duration-300 hover:bg-white/10 hover:text-white hover:border-white/25"
              >
                Learn More
              </motion.a>
            </div>

            {/* Deadline tag with pulsing border */}
            <motion.div
              animate={{
                borderColor: [
                  "rgba(245, 158, 11, 0.3)",
                  "rgba(245, 158, 11, 0.6)",
                  "rgba(245, 158, 11, 0.3)",
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 bg-neon-gold/5"
            >
              <span className="text-sm">⏳</span>
              <span className="text-sm font-medium text-neon-gold">
                Submissions close August 27
              </span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Footer bar ── */}
      <footer className="border-t border-white/[0.08] py-12 px-6 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold">
                <span className="gradient-text font-[family-name:var(--font-space-grotesk)]">
                  Bubble
                </span>
                <span className="text-white/90 font-[family-name:var(--font-space-grotesk)]">
                  Contra
                </span>
              </span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-6">
              {[
                { name: "Twitter", href: "#" },
                { name: "Discord", href: "#" },
                { name: "Instagram", href: "#" },
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm text-gray-500 hover:text-white transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Copyright */}
            <p className="text-sm text-gray-600">
              © 2025 Bubble Contra. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
